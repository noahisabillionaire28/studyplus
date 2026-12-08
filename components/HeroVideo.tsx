"use client";

import { useEffect, useRef } from "react";

// Muted, inline, looping background video that keeps playing.
// Phones only autoplay video that is muted + playsInline. If a browser pauses it
// (tab switch, app switch, power saving), we resume it as soon as possible.
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      return;
    }

    const play = () => {
      if (document.hidden || !v.src) return;
      v.play().catch(() => {});
    };

    // Load the video only after the page has painted, so the headline and still
    // frame appear instantly. Phones get a smaller file.
    const load = () => {
      const size = window.innerWidth < 768 ? "-720" : "";
      const type = v.canPlayType('video/webm; codecs="vp9"') ? "webm" : "mp4";
      v.src = `/video/hero2${size}.${type}`;
      v.addEventListener("canplay", () => v.classList.remove("opacity-0"), { once: true });
      play();
    };
    if (document.readyState === "complete") load();
    else window.addEventListener("load", load, { once: true });

    const onPause = () => setTimeout(play, 150);
    v.addEventListener("pause", onPause);
    v.addEventListener("stalled", play);
    v.addEventListener("ended", play);
    document.addEventListener("visibilitychange", play);
    window.addEventListener("pageshow", play);
    window.addEventListener("focus", play);
    // Low Power Mode on iPhone blocks autoplay until the first touch.
    window.addEventListener("touchstart", play, { once: true, passive: true });

    return () => {
      v.removeEventListener("pause", onPause);
      v.removeEventListener("stalled", play);
      v.removeEventListener("ended", play);
      document.removeEventListener("visibilitychange", play);
      window.removeEventListener("pageshow", play);
      window.removeEventListener("focus", play);
      window.removeEventListener("touchstart", play);
      window.removeEventListener("load", load);
    };
  }, []);

  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700"
      autoPlay
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      disableRemotePlayback
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
