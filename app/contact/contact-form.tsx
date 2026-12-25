"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2, Mail } from "lucide-react";
import { EASE_OUT, DURATION_NORMAL } from "@/lib/motion";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

type FieldErrors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: FormState): FieldErrors {
  const errors: FieldErrors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name.";
  if (values.name.trim().length > 100) errors.name = "Name must be 100 characters or fewer.";
  if (!EMAIL_RE.test(values.email.trim())) errors.email = "Please enter a valid email address.";
  if (values.email.trim().length > 254) errors.email = "Email must be 254 characters or fewer.";
  if (values.subject.trim().length > 150) errors.subject = "Subject must be 150 characters or fewer.";
  if (values.message.trim().length < 10) errors.message = "Please write at least 10 characters.";
  if (values.message.trim().length > 5000) errors.message = "Message must be 5000 characters or fewer.";
  return errors;
}

const inputClass =
  "w-full rounded-2xl border-2 border-white/10 bg-black/30 px-4 py-3.5 text-sm text-white placeholder:text-white/35 outline-none transition focus:outline-none focus-visible:outline-none focus:border-[#f97316]/40 disabled:opacity-60";
const labelClass = "mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-white/55";
const errorClass = "mt-1.5 text-xs text-red-400";

export function ContactForm({ email }: { email: string }) {
  const shouldReduceMotion = useReducedMotion();
  const [values, setValues] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const set = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (field !== "website") {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === "error") setStatus("idle");
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const fieldErrors = validate(values);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) {
      const first = document.querySelector<HTMLElement>("[aria-invalid='true']");
      first?.focus();
      return;
    }
    setStatus("sending");
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          website: values.website,
        }),
      });
      const data = (await res.json().catch(() => null)) as
        | { success?: boolean; error?: string }
        | null;
      if (!res.ok || !data?.success) {
        throw new Error(data?.error || "Your message could not be sent. Please try again.");
      }
      setStatus("success");
      setValues({ name: "", email: "", subject: "", message: "", website: "" });
    } catch (err) {
      // Keep typed text so nothing is lost on failure.
      setStatus("error");
      setServerError(
        err instanceof Error
          ? err.message
          : "Your message could not be sent. Please try again."
      );
    }
  }

  const mailto = `mailto:${email}?subject=${encodeURIComponent(
    values.subject.trim() || "Portfolio contact"
  )}&body=${encodeURIComponent(values.message)}`;

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: DURATION_NORMAL, ease: EASE_OUT }}
    >
      {status === "success" ? (
        <div
          role="status"
          className="rounded-3xl border border-[#f97316]/35 bg-[#f97316]/10 px-5 py-10 text-center space-y-3"
        >
          <CheckCircle2 className="mx-auto size-8 text-white" aria-hidden="true" />
          <p className="text-base font-semibold text-white">
            Message sent.
          </p>
          <p className="text-sm text-white/60">
            Thanks for reaching out. I will reply to your email address.
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 text-sm font-medium text-white hover:border-[#f97316]/70 transition-colors cursor-pointer focus-visible:outline-none"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="space-y-5 sm:space-y-6">
          <div>
            <p className={labelClass}>I am reaching out about</p>
            <div className="flex flex-wrap gap-2">
              {["A software role", "A product to build", "Collaboration", "Something else"].map((intent) => (
                <button key={intent} type="button" onClick={() => setValues((v) => ({ ...v, subject: intent }))} aria-pressed={values.subject === intent} className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition ${values.subject === intent ? "border-[#f97316] bg-[#f97316] font-semibold text-zinc-950" : "border-white/15 bg-white/[0.04] text-white/70 hover:border-[#f97316]/60 hover:text-white"}`}>
                  {intent}
                </button>
              ))}
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className={labelClass}>
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                maxLength={100}
                value={values.name}
                onChange={set("name")}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "contact-name-error" : undefined}
                disabled={status === "sending"}
                className={inputClass}
                placeholder="Your name"
              />
              {errors.name && (
                <p id="contact-name-error" className={errorClass}>
                  {errors.name}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="contact-email" className={labelClass}>
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                value={values.email}
                onChange={set("email")}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "contact-email-error" : undefined}
                disabled={status === "sending"}
                className={inputClass}
                placeholder="you@example.com"
              />
              {errors.email && (
                <p id="contact-email-error" className={errorClass}>
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className={labelClass}>
              Subject <span className="text-zinc-400 dark:text-zinc-500">(optional)</span>
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              maxLength={150}
              value={values.subject}
              onChange={set("subject")}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? "contact-subject-error" : undefined}
              disabled={status === "sending"}
              className={inputClass}
              placeholder="What is this about?"
            />
            {errors.subject && (
              <p id="contact-subject-error" className={errorClass}>
                {errors.subject}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-message" className={labelClass}>
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={7}
              maxLength={5000}
              value={values.message}
              onChange={set("message")}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "contact-message-error" : undefined}
              disabled={status === "sending"}
              className={`${inputClass} resize-y`}
              placeholder="Tell me about your project, role, or question."
            />
            <p className="mt-1.5 text-right font-mono text-[11px] tabular-nums text-white/35">{values.message.length} / 5000</p>
            {errors.message && (
              <p id="contact-message-error" className={errorClass}>
                {errors.message}
              </p>
            )}
          </div>

          {/* Honeypot: hidden from people, tempting to bots */}
          <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={values.website}
              onChange={set("website")}
            />
          </div>

          {status === "error" && serverError && (
            <div
              role="alert"
              className="rounded-2xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-300 space-y-2"
            >
              <p>{serverError}</p>
              <p>
                Your text is still here. You can retry, or email me directly:{" "}
                <a href={mailto} className="font-medium underline underline-offset-4">
                  {email}
                </a>
              </p>
            </div>
          )}

          <div className="flex flex-col items-stretch gap-3 min-[420px]:flex-row min-[420px]:flex-wrap min-[420px]:items-center">
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#f97316] text-zinc-950 text-sm font-semibold shadow-[0_14px_40px_rgba(249,115,22,0.3)] hover:bg-[#fb923c] active:scale-95 transition-all shadow-sm disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none"
            >
              {status === "sending" ? (
                <>
                  <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <span>Send message</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </>
              )}
            </button>
            <a
              href={mailto}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-white/15 bg-white/[0.04] text-sm font-medium text-white/80 hover:border-[#f97316]/60 hover:text-white transition-colors cursor-pointer focus-visible:outline-none"
            >
              <Mail className="size-3.5" aria-hidden="true" />
              <span>Email directly</span>
            </a>
          </div>
        </form>
      )}
    </motion.div>
  );
}
