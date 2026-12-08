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
        <Link href="/" className="font-serif text-2xl font-bold text-burgundy md:text-3xl" aria-label="Study Plus home">
          Study <span className="text-charcoal">Plus</span>
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8 text-[15px] font-medium">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="py-2 hover:text-burgundy">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <a href={business.phoneHref} className="btn-primary min-h-11 gap-2 px-4 py-2 text-sm sm:text-base">
          <Icon name="phone" className="h-5 w-5" />
          <span className="hidden sm:inline">Call</span> {business.phone}
        </a>
      </div>
      <nav aria-label="Mobile" className="border-t border-black/5 md:hidden">
        <ul className="container-x flex justify-between text-sm font-medium">
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="block py-3 hover:text-burgundy">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
