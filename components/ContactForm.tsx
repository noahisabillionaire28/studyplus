"use client";

import { useState } from "react";
import { form, services } from "@/content/site";

const input =
  "mt-1 block w-full min-h-12 rounded-md border border-black/20 bg-white px-3 py-2 text-base focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30";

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
      <div role="status" ref={(el) => el?.scrollIntoView({ behavior: "smooth", block: "center" })} className="sp-success flex flex-col items-center py-10 text-center">
        <span className="sp-circle flex h-20 w-20 items-center justify-center rounded-full bg-brand text-white shadow-lg shadow-brand/25">
          <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path className="sp-check" d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <p className="sp-rise mt-6 font-serif text-2xl font-bold">Message sent!</p>
        <p className="sp-rise-2 mt-2 max-w-sm text-ink/80">{form.success}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} action="/api/contact" method="post" className="grid gap-4 sm:grid-cols-2">
      {/* Spam trap: hidden from people, bots fill it in */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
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
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
      </label>
      <label className="text-sm font-medium sm:col-span-2">
        Service interest
        <select name="program" className={input} defaultValue="">
          <option value="" disabled>Select a service</option>
          {services.map((p) => (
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
          {status === "sending" ? (
            <>
              <span aria-hidden="true" className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              Sending…
            </>
          ) : (
            "Schedule a Free Tour"
          )}
        </button>
        <p className="mt-3 text-xs text-ink/60">
          We only use your info to contact you about Study Plus. <a href="/privacy" className="underline underline-offset-2 hover:text-brand">Privacy Policy</a>
        </p>
        {status === "error" && (
          <p role="alert" className="mt-3 text-sm text-brand">{form.error}</p>
        )}
      </div>
    </form>
  );
}
