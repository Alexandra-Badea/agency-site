import { checkEnquiry, type Enquiry } from "@/lib/contact";

/*
 * Sends the contact form to an inbox through Resend (resend.com).
 * Needs RESEND_API_KEY and CONTACT_TO. CONTACT_FROM is optional: without a verified domain,
 * Resend's onboarding@resend.dev can only send to the email address the Resend account belongs to.
 */

const json = (body: unknown, status = 200) => Response.json(body, { status });

// A light brake on repeated sending from one address. Serverless instances don't share it, which is fine for a brake.
const recent = new Map<string, number[]>();
const WINDOW = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function tooMany(ip: string) {
  const now = Date.now();
  const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW);
  times.push(now);
  recent.set(ip, times);
  if (recent.size > 500) recent.delete(recent.keys().next().value!);
  return times.length > MAX_PER_WINDOW;
}

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function emailHtml(e: Enquiry) {
  const row = (label: string, value: string) =>
    value
      ? `<tr><td style="padding:10px 0;border-bottom:1px solid #d9d8d2;color:#57514f;font-size:13px;letter-spacing:.06em;text-transform:uppercase;width:120px;vertical-align:top">${label}</td><td style="padding:10px 0;border-bottom:1px solid #d9d8d2;font-size:16px">${escape(value)}</td></tr>`
      : "";
  return `<!doctype html><html><body style="margin:0;background:#eeeeea;font-family:Arial,Helvetica,sans-serif;color:#231f20">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eeeeea;padding:32px 16px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#f8f7f3;border:2px solid #231f20">
<tr><td style="background:#ff48b0;padding:20px 28px;border-bottom:2px solid #231f20">
<div style="font-size:12px;font-weight:bold;letter-spacing:.1em;text-transform:uppercase">Nova Studio · contact form</div>
<div style="font-size:28px;font-weight:900;line-height:1.1;margin-top:6px;text-transform:uppercase">New project from ${escape(e.name)}</div>
</td></tr>
<tr><td style="padding:12px 28px 4px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${row("Name", e.name)}${row("Email", e.email)}${row("Company", e.company)}${row("Budget", e.budget)}
</table></td></tr>
<tr><td style="padding:16px 28px 28px">
<div style="color:#57514f;font-size:13px;letter-spacing:.06em;text-transform:uppercase;margin-bottom:8px">Message</div>
<div style="font-size:16px;line-height:1.6;white-space:pre-wrap">${escape(e.message)}</div>
</td></tr>
<tr><td style="padding:16px 28px;border-top:2px solid #231f20;font-size:13px;color:#57514f">Reply to this email to answer ${escape(e.name)} directly.</td></tr>
</table></td></tr></table></body></html>`;
}

function emailText(e: Enquiry) {
  const lines = ["New project enquiry from the Nova Studio site", "", `Name: ${e.name}`, `Email: ${e.email}`];
  if (e.company) lines.push(`Company: ${e.company}`);
  if (e.budget) lines.push(`Budget: ${e.budget}`);
  lines.push("", e.message);
  return lines.join("\n");
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ error: "The form couldn't be read. Please try again." }, 400);
  }

  const text = (key: string) => (typeof body[key] === "string" ? (body[key] as string) : "");
  const enquiry: Enquiry = {
    name: text("name").trim(),
    email: text("email").trim(),
    company: text("company").trim(),
    budget: text("budget"),
    message: text("message").trim(),
  };

  // Bots fill in the hidden field, or send the form faster than anyone can type. They get a polite yes and nothing is sent.
  const startedAt = typeof body.startedAt === "number" ? body.startedAt : 0;
  if (text("website") || Date.now() - startedAt < 3000) return json({ ok: true });

  const errors = checkEnquiry(enquiry);
  if (Object.keys(errors).length) return json({ error: "Some fields need another look.", errors }, 422);

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  if (!key || !to) return json({ error: "not_configured" }, 503);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (tooMany(ip)) return json({ error: "That's a lot of messages in a short time. Please try again in a few minutes." }, 429);

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || "Nova Studio <onboarding@resend.dev>",
      to: to.split(",").map((t) => t.trim()),
      reply_to: enquiry.email,
      subject: `New project from ${enquiry.name}${enquiry.company ? `, ${enquiry.company}` : ""}`,
      html: emailHtml(enquiry),
      text: emailText(enquiry),
    }),
  }).catch(() => null);

  if (!response?.ok) {
    if (response) console.error("Resend refused the message", response.status, await response.text().catch(() => ""));
    else console.error("Couldn't reach Resend");
    return json({ error: "The message couldn't be sent just now. Please try again in a minute." }, 502);
  }
  return json({ ok: true });
}
