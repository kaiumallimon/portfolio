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
  "w-full rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3.5 py-2.5 text-sm text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 outline-none transition-colors focus:border-zinc-950 dark:focus:border-zinc-50 focus-visible:ring-2 focus-visible:ring-zinc-950/20 dark:focus-visible:ring-zinc-50/20 disabled:opacity-60";
const labelClass =
  "block font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5";
const errorClass = "mt-1.5 text-xs text-red-600 dark:text-red-400";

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
          className="rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-5 py-8 text-center space-y-3"
        >
          <CheckCircle2 className="mx-auto size-8 text-zinc-950 dark:text-zinc-50" aria-hidden="true" />
          <p className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
            Message sent.
          </p>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Thanks for reaching out. I will reply to your email address.
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-zinc-300 dark:border-zinc-700 font-mono text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950/30 dark:focus-visible:ring-zinc-50/30"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="space-y-5">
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
              className="rounded-md border border-red-300 dark:border-red-900 bg-red-50 dark:bg-red-950/40 px-4 py-3 text-sm text-red-700 dark:text-red-300 space-y-2"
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

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950 font-mono text-xs font-semibold hover:opacity-90 active:scale-95 transition-all shadow-sm disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950/40 dark:focus-visible:ring-zinc-50/40"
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
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-zinc-300 dark:border-zinc-700 font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950/30 dark:focus-visible:ring-zinc-50/30"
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
