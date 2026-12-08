import { NextResponse } from "next/server";
import { business } from "@/content/site";

// New inquiry → (1) email to the owner, (2) confirmation email to the parent, (3) row in the Google Sheet.
// Each step runs only if its settings exist in Vercel → Settings → Environment Variables:
//   RESEND_API_KEY        Resend API key (resend.com)
//   LEAD_TO_EMAIL         where new leads are sent, e.g. owner@studyplus.com (comma-separate for more)
//   LEAD_FROM_EMAIL       sender on a domain verified in Resend, e.g. "Study Plus <hello@studyplus.com>"
//                         (until a domain is verified, leave it unset: leads go out from onboarding@resend.dev,
//                          which only delivers to the Resend account's own email, and no parent confirmation is sent)
//   SHEET_WEBHOOK_URL     Google Apps Script web app URL (see scripts/google-sheet-webhook.gs)
//   SHEET_WEBHOOK_SECRET  the same password set in that script

type Lead = Record<"parentName" | "phone" | "email" | "grade" | "program" | "message" | "receivedAt", string>;

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
// Stop spreadsheet formula injection (cells starting with = + - @)
const cell = (s: string) => (/^[=+\-@]/.test(s) ? `'${s}` : s);

async function sendEmail(body: Record<string, unknown>) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

function ownerEmail(l: Lead) {
  const rows: [string, string][] = [
    ["Parent", l.parentName], ["Phone", l.phone], ["Email", l.email],
    ["Grade", l.grade || "—"], ["Service", l.program || "—"], ["Message", l.message || "—"],
  ];
  return `<div style="font-family:Arial,sans-serif;color:#0c2f4a">
  <h2 style="margin:0 0 12px">New tour request</h2>
  <table cellpadding="6" style="border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="font-weight:bold;vertical-align:top">${k}</td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table>
  <p style="margin-top:16px"><a href="tel:${esc(l.phone)}">Call ${esc(l.parentName)}</a> · Reply to this email to answer them directly.</p></div>`;
}

function parentEmail(l: Lead) {
  return `<div style="font-family:Arial,sans-serif;color:#0c2f4a;line-height:1.6">
  <p>Hi ${esc(l.parentName)},</p>
  <p>Thank you for reaching out to ${business.name}! We received your request and will call you within one business day to set up your free tour.</p>
  <p>Questions before then? Call us at <a href="${business.phoneHref}">${business.phone}</a>.</p>
  <p>— The ${business.name} team<br>${business.fullAddress}</p></div>`;
}

export async function POST(req: Request) {
  const isJson = req.headers.get("content-type")?.includes("application/json");
  let data: Record<string, unknown> = {};
  try {
    data = isJson ? await req.json() : Object.fromEntries(await req.formData());
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  const done = () => (isJson ? NextResponse.json({ ok: true }) : NextResponse.redirect(new URL("/?sent=1#contact", req.url), 303));

  // Honeypot: real people never fill the hidden "website" field. Pretend success for bots.
  if (String(data.website ?? "").trim()) return done();

  const clean = (v: unknown) => String(v ?? "").trim().slice(0, 2000);
  const lead: Lead = {
    parentName: clean(data.parentName),
    phone: clean(data.phone),
    email: clean(data.email),
    grade: clean(data.grade),
    program: clean(data.program),
    message: clean(data.message),
    receivedAt: new Date().toISOString(),
  };

  if (!lead.parentName || !lead.phone || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
    return NextResponse.json({ ok: false, error: "Name, phone, and a valid email are required" }, { status: 400 });
  }

  const { RESEND_API_KEY, LEAD_TO_EMAIL, LEAD_FROM_EMAIL, SHEET_WEBHOOK_URL, SHEET_WEBHOOK_SECRET } = process.env;
  const from = LEAD_FROM_EMAIL || `${business.name} <onboarding@resend.dev>`;
  const ownerTo = (LEAD_TO_EMAIL ?? "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
  const jobs: Promise<unknown>[] = [];

  if (RESEND_API_KEY && ownerTo.length) {
    jobs.push(sendEmail({
      from, to: ownerTo, reply_to: lead.email,
      subject: `New tour request: ${lead.parentName}${lead.program ? ` (${lead.program})` : ""}`,
      html: ownerEmail(lead),
    }));
  }
  let confirm: Promise<unknown> = Promise.resolve();
  if (RESEND_API_KEY && LEAD_FROM_EMAIL) {
    confirm = sendEmail({
      from, to: [lead.email], reply_to: ownerTo[0] || undefined,
      subject: `We got your request — ${business.name}`, html: parentEmail(lead),
    }).catch((e) => console.error("[contact] parent confirmation failed", e)); // never blocks the lead
  }
  if (SHEET_WEBHOOK_URL && SHEET_WEBHOOK_SECRET) {
    const row = Object.fromEntries(Object.entries(lead).map(([k, v]) => [k, cell(v)]));
    jobs.push(fetch(SHEET_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...row, secret: SHEET_WEBHOOK_SECRET }),
    }).then(async (r) => { if (!r.ok || (await r.text()).trim() !== "ok") throw new Error(`Sheet ${r.status}`); }));
  }

  console.log("[contact] new inquiry", lead);
  if (jobs.length === 0) return done(); // nothing configured yet (local dev)

  const [results] = await Promise.all([Promise.allSettled(jobs), confirm]);
  results.forEach((r) => r.status === "rejected" && console.error("[contact] delivery failed", r.reason));
  // Success if the lead reached the owner at least one way; otherwise show the error (with the phone number).
  if (results.some((r) => r.status === "fulfilled")) return done();
  return NextResponse.json({ ok: false, error: "Could not send. Please call us." }, { status: 502 });
}
