"use client";

import { useEffect, useRef, useState } from "react";

import { checkEnquiry, limits, type Enquiry, type EnquiryErrors } from "@/lib/contact";

import { Arrow } from "./Icons";

type Status =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "sent"; name: string }
  | { state: "error"; message: string };

const empty: Enquiry = { name: "", email: "", company: "", budget: "", message: "" };

const fieldClass =
  "block w-full min-w-0 border-0 border-b border-bone/25 bg-transparent px-0 py-3 text-[1.1rem] text-bone placeholder:text-bone/40 transition-colors focus:border-lime focus:outline-none focus-visible:outline-none aria-[invalid=true]:border-[#ff7a6b]";

const labelClass = "label block text-bone/70";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-[0.9rem] font-medium text-[#ff7a6b]">
      {message}
    </p>
  );
}

export function ContactForm({ budgets }: { budgets: string[] }) {
  const [values, setValues] = useState<Enquiry>(empty);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const startedAt = useRef<number>(0);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);

  // When the form appeared: anything sent within a few seconds of this is a bot
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const set = (key: keyof Enquiry) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.state === "sending") return;
    const found = checkEnquiry(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus({ state: "sending" });
    const website = (form.current?.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website, startedAt: startedAt.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setStatus({ state: "sent", name: values.name.trim().split(/\s+/)[0] });
        setValues(empty);
        requestAnimationFrame(() => done.current?.focus());
        return;
      }
      if (data.errors) setErrors(data.errors);
      setStatus({
        state: "error",
        message:
          data.error === "not_configured"
            ? "This copy of the site isn't connected to an inbox yet, so nothing was sent."
            : data.error || "Something went wrong. Please try again.",
      });
    } catch {
      setStatus({ state: "error", message: "The message couldn't be sent. Please check your connection and try again." });
    }
  }

  if (status.state === "sent") {
    return (
      <div ref={done} tabIndex={-1} className="border border-lime/30 p-8 outline-none sm:p-12" role="status">
        <p className="eyebrow">Message sent</p>
        <p className="display mt-6 text-[clamp(2.5rem,6vw,4.5rem)]">
          Thanks, <span className="text-lime">{status.name}.</span>
        </p>
        <p className="mt-6 max-w-[46ch] text-[1.05rem] leading-relaxed text-mute">
          Nova Studio is made up, but your message is real and it has reached Alexa, who designed and built this site.
          She&apos;ll write back to the address you gave.
        </p>
        <button type="button" className="btn btn-line mt-10" onClick={() => setStatus({ state: "idle" })}>
          Send another
        </button>
      </div>
    );
  }

  const describedBy = (key: keyof Enquiry, hint?: string) =>
    [hint, errors[key] ? `${key}-error` : ""].filter(Boolean).join(" ") || undefined;

  return (
    <form ref={form} onSubmit={onSubmit} noValidate className="grid min-w-0 gap-9">
      <div className="grid gap-9 sm:grid-cols-2 sm:gap-8">
        <div className="min-w-0">
          <label htmlFor="name" className={labelClass}>
            Full name
          </label>
          <input id="name" name="name" autoComplete="name" placeholder="Your name" value={values.name} onChange={set("name")} maxLength={limits.name} aria-invalid={!!errors.name} aria-describedby={describedBy("name")} className={fieldClass} />
          <FieldError id="name-error" message={errors.name} />
        </div>
        <div className="min-w-0">
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input id="email" name="email" type="email" inputMode="email" autoComplete="email" placeholder="you@company.com" value={values.email} onChange={set("email")} maxLength={limits.email} aria-invalid={!!errors.email} aria-describedby={describedBy("email")} className={fieldClass} />
          <FieldError id="email-error" message={errors.email} />
        </div>
      </div>

      <div className="min-w-0">
        <label htmlFor="company" className={labelClass}>
          Company / brand <span className="normal-case tracking-normal text-mute">(optional)</span>
        </label>
        <input id="company" name="company" autoComplete="organization" placeholder="Where do you work?" value={values.company} onChange={set("company")} maxLength={limits.company} aria-invalid={!!errors.company} aria-describedby={describedBy("company")} className={fieldClass} />
        <FieldError id="company-error" message={errors.company} />
      </div>

      <fieldset className="min-w-0">
        <legend className={labelClass}>
          Budget range <span className="normal-case tracking-normal text-mute">(optional)</span>
        </legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {budgets.map((b) => (
            <label key={b} className="relative cursor-pointer">
              <input type="radio" name="budget" value={b} checked={values.budget === b} onChange={set("budget")} className="peer absolute inset-0 cursor-pointer opacity-0" />
              <span className="block rounded-full border border-bone/20 px-4 py-2 text-[0.9rem] text-bone/80 transition-colors peer-hover:border-lime peer-hover:text-bone peer-checked:border-lime peer-checked:bg-lime peer-checked:text-night peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-lime">
                {b}
              </span>
            </label>
          ))}
        </div>
        <FieldError id="budget-error" message={errors.budget} />
      </fieldset>

      <div className="min-w-0">
        <label htmlFor="message" className={labelClass}>
          Tell us about your project
        </label>
        <textarea id="message" name="message" rows={5} value={values.message} onChange={set("message")} maxLength={limits.message} aria-invalid={!!errors.message} aria-describedby={describedBy("message", "message-hint")} placeholder="What are you trying to achieve? What's the timeline?" className={`${fieldClass} resize-y`} />
        <p id="message-hint" className="sr-only">
          At least {limits.messageMin} characters.
        </p>
        <FieldError id="message-error" message={errors.message} />
      </div>

      {/* Hidden from people; bots fill it in */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <button type="submit" className="btn btn-lime" disabled={status.state === "sending"}>
          {status.state === "sending" ? "Sending…" : "Send brief"}
          <Arrow />
        </button>
        <p aria-live="polite" className="min-w-0 flex-1 text-[0.95rem]">
          {status.state === "error" && <span className="text-[#ff7a6b]">{status.message}</span>}
        </p>
      </div>
    </form>
  );
}
