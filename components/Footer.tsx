import Image from "next/image";
import Link from "next/link";
import SocialIcons from "./SocialIcons";
import { business, nav } from "@/content/site";

const links = [{ label: "Home", href: "/" }, ...nav, { label: "Contact", href: "/contact" }];
const label = "font-sans text-xs font-semibold uppercase tracking-[0.16em] text-white/70";

export default function Footer() {
  return (
    <footer className="bg-carolina text-white">
      <div className="container-x grid gap-10 py-14 text-center md:grid-cols-[1.5fr_1fr_1fr] md:gap-12 md:py-16 md:text-left">
        {/* Brand */}
        <div className="flex flex-col items-center md:items-start">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Study Plus home">
            <Image src="/images/logo-mark.png" alt="Study Plus logo" width={121} height={121} className="h-10 w-10" />
            <span className="font-serif text-2xl font-semibold">Study Plus</span>
          </Link>
          <p className="mt-3 max-w-xs text-balance text-sm leading-6 text-white/85">K–12 academic center and tutoring in Cypress, CA.</p>
          <SocialIcons className="mt-5 flex gap-3" />
        </div>

        {/* Visit */}
        <div>
          <h2 className={label}>Visit</h2>
          <address className="mt-4 space-y-2 text-sm not-italic leading-6">
            <p>
              <a href={business.mapLink} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">
                {business.fullAddress}
              </a>
            </p>
            <p>
              <a href={business.phoneHref} className="font-semibold hover:underline underline-offset-4">{business.phone}</a>
            </p>
            <p className="text-white/85">
              {business.hours.split(", ").map((h, i) => (
                <span key={i} className="block">{h}{i === 0 ? "," : ""}</span>
              ))}
            </p>
          </address>
        </div>

        {/* Explore */}
        <nav aria-label="Footer">
          <h2 className={label}>Explore</h2>
          <ul className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm md:flex-col md:items-start md:gap-y-2">
            {links.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-block py-0.5 hover:underline underline-offset-4">{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/20">
        <p className="container-x py-5 text-center text-xs text-white/80">
          © {new Date().getFullYear()} {business.name}. All rights reserved. ·{" "}
          <Link href="/privacy" className="underline-offset-4 hover:underline">Privacy Policy</Link>
        </p>
      </div>
    </footer>
  );
}
