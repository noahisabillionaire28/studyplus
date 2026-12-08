import Link from "next/link";

// Rounded "← Back to home" pill used at the top of inner pages.
export default function BackHome() {
  return (
    <Link
      href="/"
      className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-black/10 py-2 pl-3 pr-5 text-sm font-semibold transition-colors hover:border-brand hover:text-brand"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M19 12H5m6-6-6 6 6 6" />
      </svg>
      Back to home
    </Link>
  );
}
