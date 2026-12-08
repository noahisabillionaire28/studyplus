import Link from "next/link";
import { business, nav } from "@/content/site";

export default function Footer() {
  return (
    <footer className="bg-burgundy-dark text-white">
      <div className="container-x grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl font-bold">{business.name}</p>
          <div className="mt-3 h-1 w-12 rounded bg-gold" />
          <p className="mt-4 text-sm text-white/85">After-school program and tutoring in Cypress, CA for grades {business.grades}.</p>
        </div>
        <address className="not-italic text-sm leading-7 text-white/90">
          <p className="font-semibold text-white">{business.name}</p>
          <p>{business.fullAddress}</p>
          <p>
            <a href={business.phoneHref} className="underline-offset-4 hover:underline">{business.phone}</a>
          </p>
          <p>{business.hours}</p>
        </address>
        <nav aria-label="Footer">
          <ul className="grid gap-1 text-sm">
            <li><Link href="/" className="inline-block py-1.5 hover:underline">Home</Link></li>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-block py-1.5 hover:underline">{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/15">
        <p className="container-x py-5 text-xs text-white/75">© {new Date().getFullYear()} {business.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
