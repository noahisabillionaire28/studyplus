"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Transparent over the home video at the top of the page; solid blue once
// scrolled (or on other pages) with white text.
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
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        solid
          ? "bg-carolina/95 text-white shadow-sm backdrop-blur"
          : "bg-transparent text-white"
      }`}
    >
      {children}
    </header>
  );
}
