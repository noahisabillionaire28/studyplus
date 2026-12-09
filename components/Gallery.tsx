"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { gallery } from "@/content/site";

const items = gallery.items;

function GridIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <rect x="1" y="1" width="6" height="6" rx="1.2" /><rect x="9" y="1" width="6" height="6" rx="1.2" />
      <rect x="1" y="9" width="6" height="6" rx="1.2" /><rect x="9" y="9" width="6" height="6" rx="1.2" />
    </svg>
  );
}

function Arrow({ dir }: { dir: -1 | 1 }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={dir < 0 ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
    </svg>
  );
}

export default function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const thumbs = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const [index, setIndex] = useState(0);

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  };
  const close = () => dialog.current?.close();
  const go = useCallback((step: number) => setIndex((i) => (i + step + items.length) % items.length), []);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const onClose = () => (document.documentElement.style.overflow = "");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    d.addEventListener("close", onClose);
    d.addEventListener("keydown", onKey);
    return () => {
      d.removeEventListener("close", onClose);
      d.removeEventListener("keydown", onKey);
    };
  }, [go]);

  // Keep the active thumbnail in view.
  useEffect(() => {
    thumbs.current?.children[index]?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [index]);

  const item = items[index];

  return (
    <section id="gallery" aria-labelledby="gallery-title">
      <div className="container-x py-16 md:py-24">
        <h2 id="gallery-title" className="text-center text-3xl font-bold md:text-4xl">{gallery.title}</h2>

        {/* Desktop: one large photo + four small, one rounded block */}
        <div className="relative mt-10 hidden md:mt-12 md:block">
          <ul className="grid h-[30rem] grid-cols-4 grid-rows-2 gap-2 overflow-hidden rounded-3xl lg:h-[34rem]">
            {items.slice(0, 5).map((it, i) => (
              <li key={it.src} className={i === 0 ? "col-span-2 row-span-2" : ""}>
                <button
                  type="button"
                  onClick={() => open(i)}
                  aria-label={`View photo: ${it.caption}`}
                  className="group relative block h-full w-full overflow-hidden bg-tint focus-visible:outline-offset-[-4px] focus-visible:outline-white"
                >
                  <Image
                    src={it.src}
                    alt={it.alt}
                    fill
                    sizes={i === 0 ? "(min-width: 1280px) 560px, 50vw" : "(min-width: 1280px) 280px, 25vw"}
                    className="object-cover transition duration-700 ease-out group-hover:scale-[1.03] group-hover:brightness-[0.85]"
                  />
                  <span className="pointer-events-none absolute bottom-4 left-4 translate-y-1 text-sm font-medium text-white opacity-0 transition duration-300 [text-shadow:0_1px_8px_rgb(0_0_0/0.5)] group-hover:translate-y-0 group-hover:opacity-100">
                    {it.caption}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => open(0)}
            className="absolute bottom-5 right-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-navy shadow-lg shadow-black/10 ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            <GridIcon /> Show all {items.length} photos
          </button>
        </div>

        {/* Phones: swipe cards with a counter */}
        <ul className="-mx-5 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 [scrollbar-width:none] md:hidden [&::-webkit-scrollbar]:hidden">
          {items.map((it, i) => (
            <li key={it.src} className="w-[84%] shrink-0 snap-center">
              <button
                type="button"
                onClick={() => open(i)}
                aria-label={`View photo: ${it.caption}`}
                className="relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-tint"
              >
                <Image src={it.src} alt={it.alt} fill sizes="84vw" className="object-cover" />
                <span className="absolute bottom-3 right-3 rounded-full bg-black/45 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
                  {i + 1} / {items.length}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Lightbox */}
      <dialog
        ref={dialog}
        aria-label="Photo gallery"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
        className="m-0 h-full max-h-none w-full max-w-none bg-[#0b1218] p-0 text-white backdrop:bg-black/80"
      >
        <div className="flex h-full flex-col">
          {/* Top bar */}
          <div className="flex items-center justify-between px-5 py-4 md:px-8">
            <span className="text-sm tabular-nums text-white/70">{index + 1} / {items.length}</span>
            <button type="button" onClick={close} aria-label="Close" className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full transition hover:bg-white/10">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </div>

          {/* Photo */}
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24" onClick={(e) => e.target === e.currentTarget && close()}>
            <figure className="flex max-h-full flex-col items-center">
              <Image
                key={item.src}
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading="eager"
                sizes="(min-width: 1024px) 1024px, 100vw"
                className="sp-fade-in max-h-[calc(100svh-15rem)] w-auto rounded-lg object-contain"
              />
              <figcaption className="mt-4 text-center text-[15px] text-white/85">{item.caption}</figcaption>
            </figure>
            {([-1, 1] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => go(dir)}
                aria-label={dir < 0 ? "Previous photo" : "Next photo"}
                className={`absolute top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full ring-1 ring-white/20 transition hover:bg-white/10 md:flex ${dir < 0 ? "left-6" : "right-6"}`}
              >
                <Arrow dir={dir} />
              </button>
            ))}
          </div>

          {/* Thumbnails */}
          <div ref={thumbs} className="flex justify-start gap-2 overflow-x-auto px-5 py-5 [scrollbar-width:none] sm:justify-center [&::-webkit-scrollbar]:hidden">
            {items.map((it, i) => (
              <button
                key={it.src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show photo ${i + 1}: ${it.caption}`}
                aria-current={i === index}
                className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-md transition md:h-16 md:w-16 ${i === index ? "opacity-100 ring-2 ring-white ring-offset-2 ring-offset-[#0b1218]" : "opacity-45 hover:opacity-80"}`}
              >
                <Image src={it.src} alt="" fill sizes="64px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      </dialog>
    </section>
  );
}
