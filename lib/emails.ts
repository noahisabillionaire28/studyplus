import { business, siteUrl } from "@/content/site";

// Branded HTML emails. Email apps only support simple tables and inline styles, so keep it that way.
export type Lead = Record<"parentName" | "phone" | "email" | "grade" | "program" | "message" | "receivedAt", string>;

const C = { blue: "#4b9cd3", brand: "#0e6e99", navy: "#0c2f4a", tint: "#eef7fd", line: "#e3eef6", muted: "#5b7488" };
const font = "font-family:Inter,Segoe UI,Helvetica,Arial,sans-serif;";
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const tel = (s: string) => `tel:${s.replace(/[^\d+]/g, "")}`;

function button(href: string, label: string, solid = true) {
  const style = solid
    ? `background:${C.brand};color:#ffffff;border:1px solid ${C.brand};`
    : `background:#ffffff;color:${C.brand};border:1px solid ${C.blue};`;
  return `<a href="${href}" style="${font}${style}display:inline-block;padding:12px 22px;border-radius:999px;font-size:15px;font-weight:600;text-decoration:none;margin:0 8px 8px 0">${label}</a>`;
}

function layout(preheader: string, body: string, footer: string) {
  return `<!doctype html><html><body style="margin:0;padding:0;background:${C.tint}">
<span style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(preheader)}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.tint};padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 2px 8px rgba(12,47,74,.08)">
  <tr><td style="background:${C.blue};padding:20px 28px">
    <table role="presentation" cellpadding="0" cellspacing="0"><tr>
      <td style="vertical-align:middle"><img src="${siteUrl}/images/logo-mark.png" width="40" height="40" alt="" style="display:block;border:0"></td>
      <td style="vertical-align:middle;padding-left:12px;${font}font-size:22px;font-weight:700;color:#ffffff;font-family:Georgia,'Times New Roman',serif">${business.name}</td>
    </tr></table>
  </td></tr>
  <tr><td style="padding:28px">${body}</td></tr>
  <tr><td style="padding:18px 28px;border-top:1px solid ${C.line};${font}font-size:12px;line-height:1.6;color:${C.muted}">${footer}</td></tr>
</table></td></tr></table></body></html>`;
}

export function ownerEmail(l: Lead) {
  const when = new Date(l.receivedAt).toLocaleString("en-US", { timeZone: "America/Los_Angeles", dateStyle: "medium", timeStyle: "short" });
  const rows: [string, string, string?][] = [
    ["Parent", l.parentName],
    ["Phone", l.phone, tel(l.phone)],
    ["Email", l.email, `mailto:${l.email}`],
    ["Grade", l.grade ? (l.grade === "K" ? "Kindergarten" : `Grade ${l.grade}`) : "Not given"],
    ["Service", l.program || "Not given"],
  ];
  const table = rows
    .map(([k, v, href], i) => `<tr><td style="${font}padding:12px 16px;font-size:13px;font-weight:600;color:${C.muted};width:90px;${i ? `border-top:1px solid ${C.line};` : ""}">${k}</td>
<td style="${font}padding:12px 16px;font-size:15px;color:${C.navy};${i ? `border-top:1px solid ${C.line};` : ""}">${href ? `<a href="${esc(href)}" style="color:${C.brand};text-decoration:none;font-weight:600">${esc(v)}</a>` : esc(v)}</td></tr>`)
    .join("");
  const message = l.message
    ? `<p style="${font}margin:22px 0 8px;font-size:13px;font-weight:600;color:${C.muted}">Message</p>
<div style="${font}background:${C.tint};border-left:4px solid ${C.blue};border-radius:8px;padding:14px 16px;font-size:15px;line-height:1.6;color:${C.navy}">${esc(l.message).replace(/\n/g, "<br>")}</div>`
    : "";
  const body = `<p style="${font}margin:0;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${C.blue}">New lead</p>
<h1 style="margin:6px 0 4px;font-family:Georgia,'Times New Roman',serif;font-size:26px;color:${C.navy}">Tour request from ${esc(l.parentName)}</h1>
<p style="${font}margin:0 0 22px;font-size:14px;color:${C.muted}">${when} · from the website contact form</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ${C.line};border-radius:12px">${table}</table>
${message}
<div style="margin-top:26px">${button(tel(l.phone), `Call ${esc(l.parentName.split(" ")[0])}`)}${button(`mailto:${esc(l.email)}`, "Send an email", false)}</div>`;
  return layout(`${l.parentName} wants a tour${l.program ? ` (${l.program})` : ""}. Call ${l.phone}.`, body,
    `Tip: the faster you call back, the more likely the family enrolls.<br>Reply to this email to answer ${esc(l.parentName)} directly.`);
}

export function parentEmail(l: Lead) {
  const first = esc(l.parentName.split(" ")[0]);
  const body = `<h1 style="margin:0 0 12px;font-family:Georgia,'Times New Roman',serif;font-size:26px;color:${C.navy}">Thanks, ${first}! We got your request.</h1>
<p style="${font}margin:0 0 14px;font-size:16px;line-height:1.65;color:${C.navy}">Thank you for reaching out to ${business.name}. A member of our team will call you within one business day to set up your free tour.</p>
<p style="${font}margin:0 0 22px;font-size:16px;line-height:1.65;color:${C.navy}">On your visit, you'll see the center, meet our teachers, and get answers to any questions about your child.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.tint};border-radius:12px"><tr><td style="${font}padding:16px 18px;font-size:14px;line-height:1.8;color:${C.navy}">
<strong>${business.name}</strong><br>${business.fullAddress}<br>${business.hours}<br>
<a href="${business.phoneHref}" style="color:${C.brand};font-weight:600;text-decoration:none">${business.phone}</a></td></tr></table>
<div style="margin-top:24px">${button(business.phoneHref, "Call us")}${button(business.mapLink, "Get directions", false)}</div>`;
  return layout(`We'll call you within one business day to set up your free tour.`, body,
    `You're receiving this because you asked ${business.name} for a tour at ${siteUrl.replace(/^https?:\/\//, "")}.<br>Questions? Just reply to this email.`);
}
