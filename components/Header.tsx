import Image from "next/image";
import Link from "next/link";
import { business, nav } from "@/content/site";
import Icon from "./Icon";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/95 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-white focus:p-2">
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
          <span className="font-serif text-xl font-semibold text-navy md:text-2xl">Study Plus</span>
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8 text-[15px] font-medium">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="py-2 hover:text-brand">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <a href={business.phoneHref} className="btn-primary min-h-11 gap-2 px-4 py-2 text-sm sm:text-base">
          <Icon name="phone" className="h-5 w-5" />
          <span className="hidden lg:inline">Call</span> {business.phone}
        </a>
      </div>
      <nav aria-label="Mobile" className="border-t border-black/5 md:hidden">
        <ul className="container-x flex justify-between text-sm font-medium">
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="block py-3 hover:text-brand">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
