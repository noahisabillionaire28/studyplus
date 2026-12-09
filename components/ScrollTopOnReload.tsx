"use client";

import { useEffect } from "react";

// On a page reload, always start at the top (drop any #section and the
// browser's remembered scroll position). Normal links to /#section still work.
export default function ScrollTopOnReload() {
  useEffect(() => {
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    if (nav?.type !== "reload") return;
    history.scrollRestoration = "manual";
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);
  return null;
}
