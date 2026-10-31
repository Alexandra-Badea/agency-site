"use client";

import { useEffect, useRef, useState } from "react";

import { checkEnquiry, limits, type Enquiry, type EnquiryErrors } from "@/lib/contact";

type Status =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "sent"; name: string }
  | { state: "error"; message: string };

const empty: Enquiry = { name: "", email: "", company: "", budget: "", message: "" };

const fieldClass =
  "block w-full min-w-0 border-2 border-ink bg-sheet px-4 py-3 text-[1.05rem] text-ink placeholder:text-ink-soft/70 transition-shadow focus:outline-none focus-visible:shadow-[5px_5px_0_var(--color-yellow)] aria-[invalid=true]:border-pink-deep";

const labelClass = "mb-2 block text-[0.8rem] font-bold uppercase tracking-[0.08em] [font-stretch:115%]";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 inline-block bg-ink px-2 py-0.5 text-[0.9rem] font-semibold text-paper">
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
      <div ref={done} tabIndex={-1} className="self-start border-2 border-ink bg-sheet p-6 outline-none sm:p-10" role="status">
        <p className="kicker">Message sent</p>
        <p className="font-display mt-4 text-[clamp(2.75rem,7vw,5rem)]">Thanks, {status.name}</p>
        <p className="mt-5 max-w-[46ch] text-[1.1rem] leading-relaxed">
          Nova Studio is made up, but your message is real and it has reached Alexa, who designed and built this site.
          She&apos;ll write back to the address you gave.
        </p>
        <button type="button" className="btn btn-outline mt-8" onClick={() => setStatus({ state: "idle" })}>
          Send another
        </button>
      </div>
    );
  }

  const describedBy = (key: keyof Enquiry, hint?: string) =>
    [hint, errors[key] ? `${key}-error` : ""].filter(Boolean).join(" ") || undefined;

  return (
    <form ref={form} onSubmit={onSubmit} noValidate className="grid min-w-0 gap-6 self-start border-2 border-ink bg-paper p-5 sm:p-8">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="min-w-0">
          <label htmlFor="name" className={labelClass}>
            Your name
          </label>
          <input id="name" name="name" autoComplete="name" value={values.name} onChange={set("name")} maxLength={limits.name} aria-invalid={!!errors.name} aria-describedby={describedBy("name")} className={fieldClass} />
          <FieldError id="name-error" message={errors.name} />
        </div>
        <div className="min-w-0">
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input id="email" name="email" type="email" inputMode="email" autoComplete="email" value={values.email} onChange={set("email")} maxLength={limits.email} aria-invalid={!!errors.email} aria-describedby={describedBy("email")} className={fieldClass} />
          <FieldError id="email-error" message={errors.email} />
        </div>
      </div>

      <div className="min-w-0">
        <label htmlFor="company" className={labelClass}>
          Company <span className="font-semibold normal-case tracking-normal text-ink-soft [font-stretch:100%]">(if there is one)</span>
        </label>
        <input id="company" name="company" autoComplete="organization" value={values.company} onChange={set("company")} maxLength={limits.company} aria-invalid={!!errors.company} aria-describedby={describedBy("company")} className={fieldClass} />
        <FieldError id="company-error" message={errors.company} />
      </div>

      <fieldset className="min-w-0">
        <legend className={labelClass}>
          Rough budget <span className="font-semibold normal-case tracking-normal text-ink-soft [font-stretch:100%]">(optional)</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {budgets.map((b) => (
            <label key={b} className="relative cursor-pointer">
              <input type="radio" name="budget" value={b} checked={values.budget === b} onChange={set("budget")} className="peer absolute inset-0 cursor-pointer opacity-0" />
              <span className="block border-2 border-ink bg-sheet px-3.5 py-2 text-[0.95rem] font-semibold transition-colors peer-checked:bg-ink peer-checked:text-paper peer-hover:bg-yellow peer-checked:peer-hover:bg-ink peer-focus-visible:shadow-[0_0_0_3px_var(--color-paper),0_0_0_6px_var(--color-ink)]">
                {b}
              </span>
            </label>
          ))}
        </div>
        <FieldError id="budget-error" message={errors.budget} />
      </fieldset>

      <div className="min-w-0">
        <label htmlFor="message" className={labelClass}>
          About the project
        </label>
        <textarea id="message" name="message" rows={6} value={values.message} onChange={set("message")} maxLength={limits.message} aria-invalid={!!errors.message} aria-describedby={describedBy("message", "message-hint")} placeholder="What you're making, who it's for, and when you'd like it out in the world." className={`${fieldClass} resize-y`} />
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
        <button type="submit" className="btn" disabled={status.state === "sending"}>
          {status.state === "sending" ? "Sending…" : "Send it"}
        </button>
        <p aria-live="polite" className="min-w-0 flex-1 text-[0.95rem] font-semibold">
          {status.state === "error" && <span className="inline-block bg-ink px-2 py-1 text-paper">{status.message}</span>}
        </p>
      </div>
    </form>
  );
}
