import { NextResponse } from "next/server";

// Placeholder: logs inquiries. Connect to email/CRM (e.g. Resend, HubSpot, n8n webhook) later.
export async function POST(req: Request) {
  const isJson = req.headers.get("content-type")?.includes("application/json");
  let data: Record<string, unknown> = {};
  try {
    data = isJson ? await req.json() : Object.fromEntries(await req.formData());
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  const clean = (v: unknown) => String(v ?? "").trim().slice(0, 2000);
  const lead = {
    parentName: clean(data.parentName),
    phone: clean(data.phone),
    email: clean(data.email),
    grade: clean(data.grade),
    program: clean(data.program),
    message: clean(data.message),
    receivedAt: new Date().toISOString(),
  };

  if (!lead.parentName || !lead.phone || !lead.email) {
    return NextResponse.json({ ok: false, error: "Name, phone, and email are required" }, { status: 400 });
  }

  console.log("[contact] new inquiry", lead);

  if (!isJson) return NextResponse.redirect(new URL("/?sent=1#contact", req.url), 303);
  return NextResponse.json({ ok: true });
}
