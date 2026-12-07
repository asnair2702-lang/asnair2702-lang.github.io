"use client";

import { useState } from "react";
import { ArrowRight, Check, TriangleAlert } from "lucide-react";
import { contactFormKey, email } from "@/content/social-links";

type Errors = Partial<Record<"name" | "email" | "message", string>>;
type Status = { kind: "idle" | "sending" | "sent" | "error" | "mailto"; text?: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", message: "", botcheck: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const hasBackend = contactFormKey.length > 0;

  const validate = (v = values): Errors => {
    const e: Errors = {};
    if (v.name.trim().length < 2) e.name = "Please enter your name.";
    if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address.";
    if (v.message.trim().length < 10) e.message = "Please write at least a sentence (10+ characters).";
    return e;
  };

  const onChange = (k: keyof typeof values) => (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [k]: ev.target.value };
    setValues(next);
    if (errors[k as keyof Errors]) setErrors(validate(next));
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }
    if (values.botcheck) return; // honeypot

    if (!hasBackend) {
      const subject = encodeURIComponent(`Website enquiry from ${values.name.trim()}`);
      const body = encodeURIComponent(`${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`);
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      setStatus({ kind: "mailto", text: `Your email app should now open with this message ready to send. If nothing opened, write to ${email} directly.` });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: contactFormKey,
          subject: `Website enquiry from ${values.name.trim()}`,
          from_name: "Portfolio contact form",
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setStatus({ kind: "sent", text: "Message sent. Thank you, I'll reply by email." });
        setValues({ name: "", email: "", message: "", botcheck: "" });
      } else {
        setStatus({ kind: "error", text: `The message could not be sent (${data.message ?? res.status}). Please email ${email} instead.` });
      }
    } catch {
      setStatus({ kind: "error", text: `Network error: the message was not sent. Please email ${email} instead.` });
    }
  };

  const field = "mt-2 w-full border-0 border-b bg-transparent px-0 py-3 text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-accent focus-visible:outline-none";

  return (
    <form noValidate onSubmit={onSubmit} aria-describedby="cf-status" className="space-y-8">
      <div>
        <label htmlFor="cf-name" className="annot">Name</label>
        <input id="cf-name" name="name" autoComplete="name" value={values.name} onChange={onChange("name")}
          aria-invalid={!!errors.name} aria-describedby={errors.name ? "cf-name-err" : undefined}
          className={`${field} ${errors.name ? "border-[#e5484d]" : "border-line-strong"}`} placeholder="Your name" />
        {errors.name && <p id="cf-name-err" className="mt-2 text-sm text-[#e5484d]">{errors.name}</p>}
      </div>
      <div>
        <label htmlFor="cf-email" className="annot">Email</label>
        <input id="cf-email" name="email" type="email" autoComplete="email" inputMode="email" value={values.email} onChange={onChange("email")}
          aria-invalid={!!errors.email} aria-describedby={errors.email ? "cf-email-err" : undefined}
          className={`${field} ${errors.email ? "border-[#e5484d]" : "border-line-strong"}`} placeholder="you@company.com" />
        {errors.email && <p id="cf-email-err" className="mt-2 text-sm text-[#e5484d]">{errors.email}</p>}
      </div>
      <div>
        <label htmlFor="cf-message" className="annot">Message</label>
        <textarea id="cf-message" name="message" rows={5} value={values.message} onChange={onChange("message")}
          aria-invalid={!!errors.message} aria-describedby={errors.message ? "cf-message-err" : undefined}
          className={`${field} resize-y ${errors.message ? "border-[#e5484d]" : "border-line-strong"}`} placeholder="What would you like to talk about?" />
        {errors.message && <p id="cf-message-err" className="mt-2 text-sm text-[#e5484d]">{errors.message}</p>}
      </div>
      {/* honeypot */}
      <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" value={values.botcheck} onChange={onChange("botcheck")} className="hidden" aria-hidden="true" />

      <div className="flex flex-wrap items-center gap-5">
        <button
          type="submit"
          disabled={status.kind === "sending"}
          data-cursor="send"
          className="group inline-flex items-center gap-2 bg-accent px-6 py-3.5 text-sm font-medium text-accent-ink transition-transform hover:-translate-y-0.5 disabled:opacity-60"
        >
          {status.kind === "sending" ? "Sending…" : hasBackend ? "Send message" : "Open in email app"}
          <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
        </button>
        {!hasBackend && <span className="text-xs text-muted">Opens your email app with this message filled in.</span>}
      </div>

      <div id="cf-status" role="status" aria-live="polite" className="min-h-[1.5rem]">
        {status.text && (
          <p className={`flex items-start gap-2 text-sm ${status.kind === "error" ? "text-[#e5484d]" : "text-ink-2"}`}>
            {status.kind === "sent" && <Check size={16} className="mt-0.5 shrink-0 text-accent" />}
            {status.kind === "error" && <TriangleAlert size={16} className="mt-0.5 shrink-0" />}
            {status.text}
          </p>
        )}
      </div>
    </form>
  );
}
