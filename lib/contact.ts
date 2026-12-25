/**
 * Contact form validation, rate limiting and delivery.
 *
 * Delivery succeeds only when the MongoDB save OR the email send succeeds.
 * Rate limiting uses Upstash Redis (REST) when UPSTASH_REDIS_REST_URL and
 * UPSTASH_REDIS_REST_TOKEN are configured, which persists across serverless
 * instances. Without them it falls back to a best-effort in-memory counter
 * that does NOT persist across instances or cold starts.
 */

export interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string; // honeypot
}

export interface ContactValidation {
  ok: boolean;
  errors: Partial<Record<"name" | "email" | "subject" | "message" | "website", string>>;
  value?: Required<Omit<ContactInput, "website">>;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const CONTACT_LIMITS = {
  name: 100,
  email: 254,
  subject: 150,
  message: 5000,
  messageMin: 10,
} as const;

export function validateContactInput(raw: unknown): ContactValidation {
  const errors: ContactValidation["errors"] = {};
  if (!raw || typeof raw !== "object") {
    return { ok: false, errors: { message: "Invalid submission." } };
  }
  const input = raw as Record<string, unknown>;
  const str = (key: string) => (typeof input[key] === "string" ? (input[key] as string) : "");

  const name = str("name").trim();
  const email = str("email").trim();
  const subject = str("subject").trim();
  const message = str("message").trim();
  const website = str("website").trim();

  if (website) errors.website = "Invalid submission.";
  if (name.length < 2) errors.name = "Please enter your name.";
  else if (name.length > CONTACT_LIMITS.name)
    errors.name = `Name must be ${CONTACT_LIMITS.name} characters or fewer.`;
  if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
  else if (email.length > CONTACT_LIMITS.email)
    errors.email = `Email must be ${CONTACT_LIMITS.email} characters or fewer.`;
  if (subject.length > CONTACT_LIMITS.subject)
    errors.subject = `Subject must be ${CONTACT_LIMITS.subject} characters or fewer.`;
  if (message.length < CONTACT_LIMITS.messageMin)
    errors.message = `Please write at least ${CONTACT_LIMITS.messageMin} characters.`;
  else if (message.length > CONTACT_LIMITS.message)
    errors.message = `Message must be ${CONTACT_LIMITS.message} characters or fewer.`;

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, errors, value: { name, email, subject, message } };
}

/** Strip CR/LF and quotes so a name can never break out of the From header. */
export function sanitizeHeaderName(name: string): string {
  return name.replace(/[\r\n"]/g, " ").replace(/\s+/g, " ").trim().slice(0, 100) || "Portfolio visitor";
}

export function sanitizeSubject(subject: string): string {
  return subject.replace(/[\r\n]+/g, " ").trim().slice(0, CONTACT_LIMITS.subject);
}

// --- Rate limiting -------------------------------------------------------

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_SECONDS = 60 * 60;

const memoryBuckets = new Map<string, { count: number; resetAt: number }>();

function memoryRateLimit(key: string): boolean {
  const now = Date.now();
  const bucket = memoryBuckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    memoryBuckets.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_SECONDS * 1000 });
    return true;
  }
  bucket.count += 1;
  return bucket.count <= RATE_LIMIT_MAX;
}

async function upstashRateLimit(key: string): Promise<boolean | null> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", key],
        ["EXPIRE", key, RATE_LIMIT_WINDOW_SECONDS, "NX"],
      ]),
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`Upstash responded ${res.status}`);
    const data = (await res.json()) as Array<{ result?: number }>;
    const count = data[0]?.result ?? 0;
    return count <= RATE_LIMIT_MAX;
  } catch (err) {
    console.error("[Contact] Upstash rate limit failed, falling back to memory:", err);
    return null;
  }
}

/** Returns true when the request is allowed. */
export async function checkContactRateLimit(identifier: string): Promise<boolean> {
  const key = `contact:rate:${identifier}`;
  const shared = await upstashRateLimit(key);
  if (shared !== null) return shared;
  if (!process.env.UPSTASH_REDIS_REST_URL) {
    console.warn(
      "[Contact] UPSTASH_REDIS_REST_URL not set; using in-memory rate limit (not shared across serverless instances)."
    );
  }
  return memoryRateLimit(key);
}

// --- Delivery ------------------------------------------------------------

export interface ContactDeliveryDeps {
  save: (value: Required<Omit<ContactInput, "website">>) => Promise<void>;
  sendEmail: (value: Required<Omit<ContactInput, "website">>) => Promise<void>;
}

export interface ContactDeliveryResult {
  success: boolean;
  saved: boolean;
  emailed: boolean;
}

export async function deliverContactMessage(
  value: Required<Omit<ContactInput, "website">>,
  deps: ContactDeliveryDeps
): Promise<ContactDeliveryResult> {
  let saved = false;
  let emailed = false;

  try {
    await deps.save(value);
    saved = true;
  } catch (err) {
    console.error("[Contact] MongoDB save failed:", err);
  }

  try {
    await deps.sendEmail(value);
    emailed = true;
  } catch (err) {
    console.error("[Contact] Email send failed:", err);
  }

  return { success: saved || emailed, saved, emailed };
}
