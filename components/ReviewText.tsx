"use client";

import { useEffect, useRef, useState } from "react";

// Review text clamped to 4 lines, with "Read more" only when it's actually cut off.
export default function ReviewText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [open, setOpen] = useState(false);
  const [long, setLong] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (el) setLong(el.scrollHeight > el.clientHeight + 1);
  }, []);

  return (
    <div className="mt-4">
      <p ref={ref} className={`text-base leading-relaxed text-ink/85 ${open ? "" : "line-clamp-4"}`}>{text}</p>
      {(long || open) && (
        <button type="button" onClick={() => setOpen(!open)} className="mt-2 text-base font-semibold text-brand hover:underline">
          {open ? "Show less" : "Read more"}
        </button>
      )}
    </div>
  );
}
