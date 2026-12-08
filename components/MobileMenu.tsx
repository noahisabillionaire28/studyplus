"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { business, nav } from "@/content/site";

const links = [...nav, { label: "Contact", href: "/contact" }];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="-mr-2 flex h-12 w-12 items-center justify-center md:hidden"
      >
        <span aria-hidden="true" className="flex w-6 flex-col gap-1.5">
          <span className="h-0.5 w-full rounded bg-white" />
          <span className="h-0.5 w-full rounded bg-white" />
          <span className="h-0.5 w-4 self-end rounded bg-white" />
        </span>
      </button>

      {mounted &&
        createPortal(
          <div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className={`fixed inset-0 z-[60] flex flex-col bg-navy text-white transition-[opacity,visibility] duration-300 md:hidden ${
              open ? "visible opacity-100" : "invisible opacity-0"
            }`}
          >
            <div className="container-x flex h-16 items-center justify-between border-b border-white/10">
              <Link href="/" onClick={close} className="flex items-center gap-2.5" aria-label="Study Plus home">
                <Image src="/images/logo-mark.png" alt="Study Plus logo" width={121} height={121} className="h-10 w-10" />
                <span className="font-serif text-xl font-semibold">Study Plus</span>
              </Link>
              <button
                type="button"
                onClick={close}
                aria-label="Close menu"
                className="-mr-2 flex h-12 w-12 items-center justify-center"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <nav aria-label="Mobile" className="container-x flex-1 pt-6">
              <ul>
                {links.map((item, i) => (
                  <li
                    key={item.href}
                    style={{ transitionDelay: open ? `${80 + i * 60}ms` : "0ms" }}
                    className={`border-b border-white/10 transition-all duration-500 ${
                      open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                    }`}
                  >
                    <Link
                      href={item.href}
                      onClick={close}
                      className="flex items-center justify-between py-5 font-serif text-3xl font-semibold"
                    >
                      {item.label}
                      <span aria-hidden="true" className="text-xl text-sun">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div
              style={{ transitionDelay: open ? "380ms" : "0ms" }}
              className={`container-x pb-10 transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
            >
              <Link href="/contact" onClick={close} className="btn-white w-full">
                Contact Us
              </Link>
              <a href={business.phoneHref} className="mt-4 block text-center text-white/85">
                or call <span className="font-semibold text-white">{business.phone}</span>
              </a>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
