"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { business, type Announcement, type Lang } from "@/content/site";

const ui = {
  en: { ask: "Ask About Piano", call: "Call", enlarge: "View larger" },
  ko: { ask: "피아노 문의하기", call: "전화", enlarge: "크게 보기" },
} as const;

// One announcement: flyers (tap to enlarge) and text with an English / 한국어 switch.
export default function AnnouncementCard({ post }: { post: Announcement }) {
  const [lang, setLang] = useState<Lang>("en");
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const n = post.images.length;

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const go = useCallback((step: number) => setIndex((i) => (i + step + n) % n), [n]);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    d.addEventListener("keydown", onKey);
    return () => d.removeEventListener("keydown", onKey);
  }, [go]);

  const img = post.images[index];
  const t = ui[lang];

  return (
    <article id={post.id} aria-labelledby={`${post.id}-title`} className="scroll-mt-24 overflow-hidden rounded-3xl bg-white ring-1 ring-black/10 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_12px_32px_-12px_rgb(12_47_74/0.18)]">
      <div className="grid lg:grid-cols-[1.2fr_1fr]">
        {/* Flyers */}
        <div className="flex items-center bg-[#f4f6f8] p-4 sm:p-6 lg:p-8">
          <ul className="grid w-full grid-cols-2 gap-3 sm:gap-4">
            {post.images.map((im, i) => (
              <li key={im.src}>
                <button
                  type="button"
                  onClick={() => open(i)}
                  className="group relative block w-full overflow-hidden rounded-2xl bg-black ring-1 ring-black/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  aria-label={`${t.enlarge}: ${im.alt}`}
                >
                  <Image
                    src={im.src}
                    alt={im.alt}
                    width={im.width}
                    height={im.height}
                    sizes="(min-width: 1024px) 26vw, 46vw"
                    className="aspect-square w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="pointer-events-none absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-navy opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                    </svg>
                  </span>
                </button>
                <p className="mt-2 text-center text-xs font-semibold uppercase tracking-[0.14em] text-ink/55">{im.caption}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Text */}
        <div className="flex flex-col p-6 sm:p-8 lg:p-10">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-tint px-3 py-1 text-xs font-semibold text-brand">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
              {post.label[lang]}
            </span>
            <div role="group" aria-label="Language" className="inline-flex rounded-full bg-[#f1f3f5] p-1 text-xs font-semibold">
              {(["en", "ko"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  lang={l}
                  aria-pressed={lang === l}
                  onClick={() => setLang(l)}
                  className={`min-h-8 rounded-full px-3.5 transition-all duration-200 ${
                    lang === l ? "bg-white text-navy shadow-[0_1px_3px_rgb(0_0_0/0.12)]" : "text-ink/55 hover:text-navy"
                  }`}
                >
                  {l === "en" ? "English" : "한국어"}
                </button>
              ))}
            </div>
          </div>

          <div key={lang} lang={lang} className={`sp-fade-in flex flex-1 flex-col ${lang === "ko" ? "[word-break:keep-all]" : ""}`}>
            <h2 id={`${post.id}-title`} className="mt-5 text-3xl font-bold leading-tight text-navy md:text-4xl">{post.title[lang]}</h2>
            <p className="mt-3 text-lg leading-relaxed text-ink/80">{post.summary[lang]}</p>

            <dl className="mt-6 divide-y divide-black/10 border-y border-black/10">
              {post.facts.map((f) => (
                <div key={f.label.en} className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <dt className="text-sm text-ink/60">{f.label[lang]}</dt>
                  <dd className="font-semibold text-navy sm:text-right">{f.value[lang]}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-4 text-sm text-ink/60">{post.note[lang]}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-auto lg:pt-8">
              <Link href="/contact" className="btn-primary flex-1">{t.ask}</Link>
              <a href={business.phoneHref} className="btn flex-1 border border-black/15 text-navy hover:border-brand hover:text-brand">
                {t.call} {business.phone}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <dialog
        ref={dialog}
        aria-label={post.title.en}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-auto h-svh max-h-none w-screen max-w-none bg-[#0b1218]/95 p-0 text-white backdrop:bg-black/60"
      >
        <div className="flex h-full flex-col items-center justify-center gap-4 p-4" onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
            aria-label="Close"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
          <Image
            key={img.src}
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            loading="eager"
            sizes="90vw"
            className="sp-fade-in h-auto max-h-[calc(100svh-9rem)] w-auto max-w-full rounded-xl object-contain"
          />
          <div className="flex items-center gap-3">
            {n > 1 && (
              <button type="button" onClick={() => go(-1)} className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Previous">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg>
              </button>
            )}
            <span className="min-w-20 text-center text-sm font-semibold tracking-wide text-white/80">{img.caption}</span>
            {n > 1 && (
              <button type="button" onClick={() => go(1)} className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Next">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
              </button>
            )}
          </div>
        </div>
      </dialog>
    </article>
  );
}
