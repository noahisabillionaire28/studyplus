"use client";

import { useState } from "react";
import { faq } from "@/content/site";

const SHOWN = 3;

function Item({ f }: { f: (typeof faq)[number] }) {
  return (
    <details className="group border-b border-black/10">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4">
        <h3 className="font-sans text-lg font-semibold">{f.q}</h3>
        <span aria-hidden="true" className="faq-icon text-2xl text-brand transition-transform">+</span>
      </summary>
      <p className="pb-5 pr-8 text-ink/85">{f.a}</p>
    </details>
  );
}

// All questions stay in the HTML (for search engines and AI answers); the extra ones
// are just folded away until the parent taps "View all questions".
export default function FaqList() {
  const [open, setOpen] = useState(false);
  const rest = faq.slice(SHOWN);

  return (
    <div className="mx-auto mt-10 max-w-3xl md:mt-12">
      <div className="border-t border-black/10">
        {faq.slice(0, SHOWN).map((f) => <Item key={f.q} f={f} />)}
        <div
          id="faq-more"
          inert={!open}
          className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
        >
          <div className="overflow-hidden">
            {rest.map((f) => <Item key={f.q} f={f} />)}
          </div>
        </div>
      </div>

      {rest.length > 0 && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            aria-expanded={open}
            aria-controls="faq-more"
            onClick={() => setOpen((v) => !v)}
            className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-brand/25 bg-white px-6 py-2.5 text-sm font-semibold text-brand shadow-sm transition hover:border-brand/40 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            {open ? "Show fewer questions" : `View all ${faq.length} questions`}
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}>
              <path d="M5 7.5l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
