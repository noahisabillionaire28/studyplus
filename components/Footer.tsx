import Image from "next/image";
import Link from "next/link";
import SocialIcons from "./SocialIcons";
import { business, nav } from "@/content/site";

export default function Footer() {
  return (
    <footer className="bg-carolina text-white">
      <div className="container-x grid gap-10 py-14 md:grid-cols-3 md:py-16">
        <div>
          <span className="inline-block rounded-xl bg-white p-3">
            <Image src="/images/study-plus-logo.png" alt="Study Plus logo" width={139} height={175} className="h-24 w-auto" />
          </span>
          <p className="mt-4 text-sm text-white">K–12 academic center and tutoring in Cypress, CA.</p>
          <p className="mt-5 text-sm font-semibold">Follow us</p>
          <div className="mt-2"><SocialIcons className="flex gap-3 [&_a]:shadow-sm" /></div>
        </div>
        <address className="not-italic text-sm leading-7 text-white">
          <p className="font-semibold text-white">{business.name}</p>
          <p>{business.fullAddress}</p>
          <p>
            <a href={business.phoneHref} className="underline-offset-4 hover:underline">{business.phone}</a>
          </p>
          <p>{business.hours.split(", ").map((h, i) => <span key={i} className="block">{h}{i === 0 ? "," : ""}</span>)}</p>
        </address>
        <nav aria-label="Footer">
          <ul className="grid gap-1 text-sm">
            <li><Link href="/" className="inline-block py-1.5 hover:underline">Home</Link></li>
            {[...nav, { label: "Contact", href: "/contact" }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-block py-1.5 hover:underline">{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/25">
        <p className="container-x py-5 text-xs text-white/90">© {new Date().getFullYear()} {business.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
