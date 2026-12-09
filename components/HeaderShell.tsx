"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Transparent with white text over the home video; solid white with dark text once
// scrolled (and on other pages). Children style themselves with group-data-[solid=true]:.
export default function HeaderShell({ children }: { children: React.ReactNode }) {
  const isHome = usePathname() === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = !isHome || scrolled;
  return (
    <header
      data-solid={solid}
      className={`group sticky top-0 z-50 transition-colors duration-300 ${
        solid
          ? "bg-white/95 text-navy shadow-[0_1px_0_rgb(0_0_0/0.08),0_4px_12px_rgb(0_0_0/0.04)] backdrop-blur"
          : "bg-transparent text-white"
      }`}
    >
      {children}
    </header>
  );
}
