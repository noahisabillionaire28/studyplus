import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import ContactSection from "@/components/ContactSection";
import JsonLd from "@/components/JsonLd";
import { faqSchema, organizationSchema } from "./schema";
import { faq, hero, seo, services, teachersTeaser } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: seo.home.title },
  description: seo.home.description,
  alternates: { canonical: "/" },
  openGraph: { title: seo.home.title, description: seo.home.description, url: "/" },
  twitter: { title: seo.home.title, description: seo.home.description },
};

// Logo tile colors, in logo order: blue, yellow, pink, light blue
const tiles = ["bg-brand-light", "bg-sun", "bg-rose", "bg-sky"];

export default function Home() {
  return (
    <>
      <JsonLd data={organizationSchema()} />
      <JsonLd data={faqSchema()} />

      {/* Hero */}
      <section className="container-x grid items-center gap-10 py-12 md:grid-cols-2 md:py-20">
        <div>
          <h1 className="text-4xl font-bold leading-tight md:text-5xl">{hero.h1}</h1>
          <div className="sun-rule" />
          <p className="mt-5 text-lg md:text-xl">{hero.sub}</p>
          <Link href="/contact" className="btn-primary mt-8">{hero.cta}</Link>
        </div>
        <Image
          src="/images/classroom-placeholder.svg"
          alt={hero.imageAlt}
          width={1200}
          height={900}
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="h-auto w-full rounded-2xl"
        />
      </section>

      {/* Services */}
      <section id="services" aria-labelledby="services-title" className="bg-tint">
        <div className="container-x py-14 md:py-20">
          <h2 id="services-title" className="text-center text-3xl font-bold md:text-4xl">Our Services</h2>
          <div className="sun-rule mx-auto" />
          <p className="mx-auto mt-5 max-w-2xl text-center text-lg">Study Plus is a K–12 academic center in Cypress, CA, taught by real teachers.</p>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <li key={s.id} id={s.id} className="rounded-xl bg-white p-6 shadow-sm">
                <span className={`flex h-12 w-12 items-center justify-center rounded-lg text-navy ${tiles[i % 4]}`}>
                  <Icon name={s.icon} />
                </span>
                <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-ink/80">{s.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-center">
            {teachersTeaser}{" "}
            <Link href="/teachers" className="font-semibold text-brand hover:underline">Meet our teachers →</Link>
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" aria-labelledby="faq-title">
        <div className="container-x py-14 md:py-20">
          <h2 id="faq-title" className="text-center text-3xl font-bold md:text-4xl">Questions Parents Ask</h2>
          <div className="sun-rule mx-auto" />
          <div className="mx-auto mt-10 max-w-3xl divide-y divide-black/10 border-y border-black/10">
            {faq.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4">
                  <h3 className="font-sans text-lg font-semibold">{f.q}</h3>
                  <span aria-hidden="true" className="faq-icon text-2xl text-brand transition-transform">+</span>
                </summary>
                <p className="pb-5 pr-8 text-ink/85">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" aria-labelledby="contact-title" className="bg-tint">
        <ContactSection title="Visit Study Plus in Cypress" />
      </section>

    </>
  );
}
