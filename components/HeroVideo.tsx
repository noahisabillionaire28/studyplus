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
      // MP4 (H.264) only: it loops reliably on iPhone, where WebM can stall.
      v.src = `/video/hero2${size}.mp4`;
      v.addEventListener("canplay", () => v.classList.remove("opacity-0"), { once: true });
      play();
    };
    if (document.readyState === "complete") load();
    else window.addEventListener("load", load, { once: true });

    // Loop by hand just before the end, instead of trusting the browser's loop,
    // which some phones stop after a couple of plays. The clip loops seamlessly.
    const onTime = () => {
      if (v.duration && v.duration - v.currentTime < 0.25) v.currentTime = 0;
    };
    const restart = () => {
      v.currentTime = 0;
      play();
    };
    // Safety net: once a second, restart the video if anything paused or froze it.
    let last = -1;
    const watchdog = window.setInterval(() => {
      if (document.hidden || !v.src || v.readyState < 2) return;
      if (v.paused || v.ended) restart();
      else if (v.currentTime === last) v.currentTime = Math.max(0, v.currentTime - 0.1);
      last = v.currentTime;
    }, 1000);

    const onPause = () => setTimeout(play, 150);
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("pause", onPause);
    v.addEventListener("stalled", play);
    v.addEventListener("ended", restart);
    document.addEventListener("visibilitychange", play);
    window.addEventListener("pageshow", play);
    window.addEventListener("focus", play);
    // Low Power Mode on iPhone blocks autoplay until the first touch.
    window.addEventListener("touchstart", play, { once: true, passive: true });

    return () => {
      v.removeEventListener("pause", onPause);
      v.removeEventListener("stalled", play);
      v.removeEventListener("ended", restart);
      v.removeEventListener("timeupdate", onTime);
      window.clearInterval(watchdog);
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
      className="absolute inset-0 h-full w-full object-cover object-[78%_center] opacity-0 md:object-center transition-opacity duration-700"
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
