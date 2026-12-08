"use client";

import { useState } from "react";
import { form, programs } from "@/content/site";

const input =
  "mt-1 block w-full min-h-12 rounded-md border border-black/20 bg-white px-3 py-2 text-base focus:border-burgundy focus:outline-none focus:ring-2 focus:ring-burgundy/30";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    setStatus("sending");
    const data = Object.fromEntries(new FormData(formEl));
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus("ok");
      formEl.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "ok") {
    return (
      <p role="status" className="rounded-lg border border-gold bg-cream p-6 text-lg">
        {form.success}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} action="/api/contact" method="post" className="grid gap-4 sm:grid-cols-2">
      <label className="text-sm font-medium">
        Parent name *
        <input name="parentName" required autoComplete="name" className={input} />
      </label>
      <label className="text-sm font-medium">
        Phone *
        <input name="phone" type="tel" required autoComplete="tel" className={input} />
      </label>
      <label className="text-sm font-medium">
        Email *
        <input name="email" type="email" required autoComplete="email" className={input} />
      </label>
      <label className="text-sm font-medium">
        Child&apos;s grade
        <select name="grade" className={input} defaultValue="">
          <option value="" disabled>Select grade</option>
          {form.gradeOptions.map((g) => (
            <option key={g} value={g}>{g === "K" ? "Kindergarten" : `Grade ${g}`}</option>
          ))}
        </select>
      </label>
      <label className="text-sm font-medium sm:col-span-2">
        Program interest
        <select name="program" className={input} defaultValue="">
          <option value="" disabled>Select a program</option>
          {programs.map((p) => (
            <option key={p.id} value={p.title}>{p.title}</option>
          ))}
          <option value="Not sure">Not sure yet</option>
        </select>
      </label>
      <label className="text-sm font-medium sm:col-span-2">
        Message
        <textarea name="message" rows={4} className={`${input} min-h-28`} placeholder="Tell us about your child or ask to schedule a tour." />
      </label>
      <div className="sm:col-span-2">
        <button type="submit" disabled={status === "sending"} className="btn-primary w-full sm:w-auto">
          {status === "sending" ? "Sending…" : "Schedule a Free Tour"}
        </button>
        {status === "error" && (
          <p role="alert" className="mt-3 text-sm text-burgundy">{form.error}</p>
        )}
      </div>
    </form>
  );
}
