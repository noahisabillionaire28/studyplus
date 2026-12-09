import Image from "next/image";
import Link from "next/link";
import { nav } from "@/content/site";
import HeaderShell from "./HeaderShell";
import MobileMenu from "./MobileMenu";

export default function Header() {
  return (
    <HeaderShell>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-white focus:p-2 focus:text-navy">
        Skip to content
      </a>
      <div className="container-x flex h-16 items-center justify-between gap-4 md:h-20">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Study Plus home">
          <Image
            src="/images/logo-mark.png"
            alt="Study Plus logo"
            width={121}
            height={121}
            priority
            className="h-10 w-10 md:h-12 md:w-12"
          />
          <span className="font-serif text-xl font-semibold md:text-2xl">Study Plus</span>
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8 text-[15px] font-medium">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="py-2 transition-opacity hover:opacity-70">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/contact" className="btn hidden min-h-11 bg-white px-5 py-2 text-brand hover:bg-tint md:inline-flex group-data-[solid=true]:bg-carolina group-data-[solid=true]:text-white group-data-[solid=true]:hover:bg-[#3f8fc7]">
          Contact Us
        </Link>
        <MobileMenu />
      </div>
    </HeaderShell>
  );
}
