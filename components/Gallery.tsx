"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { gallery, type GalleryItem } from "@/content/site";

const items = gallery.items;
const SHOWN = 5; // desktop grid: 1 large + 4 small

// Photo, or a labeled placeholder until the real photo is added.
function Photo({ item, sizes, large = false }: { item: GalleryItem; sizes: string; large?: boolean }) {
  if (item.src) {
    return (
      <Image
        src={item.src}
        alt={item.alt}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
    );
  }
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-tint via-sky-soft/70 to-sky-soft text-brand transition-transform duration-700 ease-out group-hover:scale-[1.04]">
      <span className={`flex items-center justify-center rounded-full bg-white/80 shadow-sm ring-1 ring-black/5 ${large ? "h-16 w-16" : "h-12 w-12"}`}>
        <Icon name="camera" className={large ? "h-7 w-7" : "h-5 w-5"} />
      </span>
      <span className="px-4 text-center">
        <span className={`block font-semibold text-navy ${large ? "text-lg" : "text-[15px]"}`}>{item.caption}</span>
        <span className="mt-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand/60">Photo coming soon</span>
      </span>
    </div>
  );
}

function Caption({ item }: { item: GalleryItem }) {
  if (!item.src) return null; // placeholders show their caption inside
  const text = item.caption;
  return (
    <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/75 via-navy/25 to-transparent px-5 pb-4 pt-12 text-left text-[15px] font-semibold text-white">
      {text}
    </span>
  );
}

export default function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);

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

  const item = items[index];

  return (
    <section id="gallery" aria-labelledby="gallery-title">
      <div className="container-x py-16 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="gallery-title" className="text-3xl font-bold md:text-4xl">{gallery.title}</h2>
          <p className="mt-3 text-ink/75 md:text-lg">{gallery.intro}</p>
        </div>

        {/* Desktop: one large photo + four small (bento) */}
        <ul className="mt-10 hidden h-[34rem] grid-cols-4 grid-rows-2 gap-3 md:mt-12 md:grid lg:gap-4">
          {items.slice(0, SHOWN).map((it, i) => (
            <li key={it.caption} className={i === 0 ? "col-span-2 row-span-2" : ""}>
              <button
                type="button"
                onClick={() => open(i)}
                aria-label={`Open photo: ${it.caption}`}
                className="group relative block h-full w-full overflow-hidden rounded-2xl ring-1 ring-black/10 focus-visible:outline-offset-4"
              >
                <Photo item={it} large={i === 0} sizes={i === 0 ? "(min-width: 1280px) 600px, 50vw" : "(min-width: 1280px) 300px, 25vw"} />
                <Caption item={it} />
                {i === SHOWN - 1 && items.length > SHOWN && (
                  <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-sm font-semibold text-navy shadow-sm">
                    +{items.length - SHOWN} more
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>

        {/* Phones: swipeable row with a peek of the next photo */}
        <ul className="-mx-5 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:hidden [&::-webkit-scrollbar]:hidden">
          {items.map((it, i) => (
            <li key={it.caption} className="w-[82%] shrink-0 snap-center">
              <button
                type="button"
                onClick={() => open(i)}
                aria-label={`Open photo: ${it.caption}`}
                className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl ring-1 ring-black/10"
              >
                <Photo item={it} large sizes="82vw" />
                <Caption item={it} />
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-6 md:mt-10">
          <button type="button" onClick={() => open(0)} className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[15px] font-semibold text-navy ring-1 ring-black/15 transition hover:bg-tint">
            View all {items.length} photos
          </button>
          <Link href="/contact" className="text-[15px] font-semibold text-brand hover:underline">
            Rather see it in person? Schedule a free tour →
          </Link>
        </div>
      </div>

      {/* Lightbox */}
      <dialog
        ref={dialog}
        aria-label="Photo gallery"
        onClick={(e) => e.target === e.currentTarget && close()}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
        className="m-auto h-full max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-navy/90 backdrop:backdrop-blur-sm"
      >
        <div className="flex h-full flex-col items-center justify-center gap-4 px-4 py-16 md:px-20" onClick={(e) => e.target === e.currentTarget && close()}>
          {item.src ? (
            <Image
              key={item.src}
              loading="eager"
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="sp-fade-in max-h-[calc(100svh-10rem)] w-auto rounded-2xl object-contain shadow-2xl"
            />
          ) : (
            <div className="relative aspect-[3/2] w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-2xl">
              <Photo item={item} large sizes="(min-width: 1024px) 1024px, 100vw" />
            </div>
          )}
          <p className="text-center text-white">
            <span className="font-semibold">{item.caption}</span>
            <span className="ml-3 text-white/60">{index + 1} / {items.length}</span>
          </p>
        </div>
        <button type="button" onClick={close} aria-label="Close gallery" className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>
        {[-1, 1].map((step) => (
          <button
            key={step}
            type="button"
            onClick={() => go(step)}
            aria-label={step < 0 ? "Previous photo" : "Next photo"}
            className={`absolute top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 md:flex ${step < 0 ? "left-5" : "right-5"}`}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={step < 0 ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
            </svg>
          </button>
        ))}
      </dialog>
    </section>
  );
}
