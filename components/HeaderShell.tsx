"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Transparent over the home video at the top of the page; solid blue once
// scrolled (or on other pages) so the white nav text always stays readable.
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
      className={`sticky top-0 z-50 text-white transition-colors duration-300 ${
        solid ? "border-b border-white/10 bg-brand/95 shadow-sm backdrop-blur" : "border-b border-white/15 bg-transparent"
      }`}
    >
      {children}
    </header>
  );
}
