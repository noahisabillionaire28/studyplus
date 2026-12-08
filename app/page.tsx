import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import CtaBand from "@/components/CtaBand";
import ContactForm from "@/components/ContactForm";
import JsonLd from "@/components/JsonLd";
import { faqSchema, organizationSchema } from "./schema";
import {
  areas, business, day, faq, hero, programs, seo, steps, teachers, testimonials, trust,
} from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: seo.home.title },
  description: seo.home.description,
  alternates: { canonical: "/" },
  openGraph: { title: seo.home.title, description: seo.home.description, url: "/" },
  twitter: { title: seo.home.title, description: seo.home.description },
};

// Logo tile colors, in logo order: blue, yellow, pink, light blue
const tiles = ["bg-brand-light", "bg-sun", "bg-rose", "bg-sky"];

function SectionHead({ eyebrow, title, id, center }: { eyebrow: string; title: string; id: string; center?: boolean }) {
  return (
    <div className={center ? "text-center" : ""}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="mt-2 text-3xl font-bold md:text-4xl">{title}</h2>
      <div className={`sun-rule ${center ? "mx-auto" : ""}`} />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <JsonLd data={organizationSchema()} />
      <JsonLd data={faqSchema()} />

      {/* Hero */}
      <section className="container-x grid items-center gap-10 py-12 md:grid-cols-2 md:py-20">
        <div>
          <p className="eyebrow">Grades K–12 · Cypress, CA</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight md:text-5xl lg:text-[3.4rem]">{hero.h1}</h1>
          <div className="sun-rule" />
          <p className="mt-5 text-lg md:text-xl">{hero.sub}</p>
          <p className="mt-3 text-base text-ink/80">{hero.lead}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="btn-primary">{hero.primaryCta}</a>
            <a href={business.phoneHref} className="btn-outline gap-2">
              <Icon name="phone" className="h-5 w-5" /> {hero.secondaryCta}: {business.phone}
            </a>
          </div>
        </div>
        <Image
          src="/images/classroom-placeholder.svg"
          alt={hero.imageAlt}
          width={1200}
          height={900}
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="h-auto w-full rounded-2xl shadow-sm"
        />
      </section>

      {/* Trust bar */}
      <section aria-label="Why parents choose Study Plus" className="border-y border-black/5">
        <ul className="container-x grid grid-cols-2 gap-4 py-6 text-center text-sm font-semibold md:grid-cols-4 md:text-base">
          {trust.map((t) => (
            <li key={t} className="flex items-center justify-center gap-2">
              <Icon name="check" className="h-5 w-5 shrink-0 text-brand-light" />
              {t}
            </li>
          ))}
        </ul>
      </section>

      {/* Programs */}
      <section id="programs" aria-labelledby="programs-title" className="container-x py-16 md:py-24">
        <SectionHead eyebrow="Programs" title="K–12 Programs at Study Plus in Cypress" id="programs-title" />
        <p className="mt-5 max-w-3xl text-lg">
          Study Plus offers six programs for K–12 students in Cypress, CA: an After-School Program, English, Math, PSAT Prep, SAT Prep, and Book Club. Every program is taught by real teachers.
        </p>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((p, i) => (
            <li key={p.id} className="flex flex-col rounded-xl border border-black/10 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
              <span className={`flex h-12 w-12 items-center justify-center rounded-lg text-navy ${tiles[i % 4]}`}>
                <Icon name={p.icon} />
              </span>
              <h3 className="mt-4 text-xl font-bold">{p.title}</h3>
              <p className="mt-2 flex-1 text-ink/80">{p.short}</p>
              <a href={`#${p.id}`} className="mt-4 inline-flex min-h-11 items-center font-semibold text-brand hover:underline">
                Learn more<span className="sr-only"> about {p.title}</span> →
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-10 md:grid-cols-2">
          {programs.map((p) => (
            <article key={p.id} id={p.id} aria-labelledby={`${p.id}-title`} className="border-l-4 border-sun pl-5">
              <h3 id={`${p.id}-title`} className="text-2xl font-bold">{p.title} in Cypress, CA</h3>
              <p className="mt-1 text-sm font-semibold text-brand">{p.grades}</p>
              <p className="mt-3">{p.detail}</p>
            </article>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section aria-labelledby="how-title" className="bg-tint">
        <div className="container-x py-16 md:py-24">
          <SectionHead eyebrow="Getting started" title="How It Works" id="how-title" center />
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-xl bg-white p-7 text-center shadow-sm">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand font-serif text-xl font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-ink/80">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* A day at Study Plus */}
      <section aria-labelledby="day-title" className="container-x py-16 md:py-24">
        <SectionHead eyebrow="Daily routine" title="A Day at Study Plus" id="day-title" />
        <p className="mt-5 max-w-3xl text-lg">
          A typical after-school day at Study Plus moves from arrival and snack to homework help, subject lessons, and enrichment, with pickup by 6:00 PM.
        </p>
        <ol className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {day.map((d, i) => (
            <li key={d.title} className="flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-sun font-semibold text-brand">
                {i + 1}
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-ink/75">{d.time}</p>
                <h3 className="text-lg font-bold">{d.title}</h3>
                <p className="text-ink/80">{d.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Teachers preview */}
      <section aria-labelledby="teachers-title" className="border-t border-black/5">
        <div className="container-x py-16 md:py-24">
          <SectionHead eyebrow="Our teachers" title="Taught by Real Teachers" id="teachers-title" />
          <p className="mt-5 max-w-3xl text-lg">
            Every Study Plus instructor is a real teacher with classroom experience, not a college tutor or an app.
          </p>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {teachers.slice(0, 3).map((t, i) => (
              <li key={t.name} className="rounded-xl border border-black/10 p-6 shadow-sm">
                <span aria-hidden="true" className={`flex h-16 w-16 items-center justify-center rounded-full font-serif text-xl font-bold text-navy ${tiles[i % 4]}`}>
                  {t.initials}
                </span>
                <h3 className="mt-4 text-xl font-bold">{t.name}</h3>
                <p className="text-sm font-semibold text-brand">{t.role}</p>
                <p className="mt-2 text-ink/80">{t.bio}</p>
              </li>
            ))}
          </ul>
          <Link href="/teachers" className="btn-outline mt-10">Meet all our teachers</Link>
        </div>
      </section>

      {/* Testimonials */}
      <section aria-labelledby="reviews-title" className="border-t border-black/5">
        <div className="container-x py-16 md:py-24">
          <SectionHead eyebrow="Parents" title="What Parents Say" id="reviews-title" center />
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((r) => (
              <li key={r.name} className="flex flex-col rounded-xl border border-black/10 bg-white p-7 shadow-sm">
                <p className="mb-3 inline-block self-start rounded bg-sun/40 px-2 py-0.5 text-xs font-semibold text-ink">
                  Sample — replace with real reviews
                </p>
                <blockquote className="flex-1 text-lg">“{r.quote}”</blockquote>
                <p className="mt-4 text-sm font-semibold text-brand">— {r.name}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Areas */}
      <section aria-labelledby="areas-title" className="container-x border-t border-black/5 py-16 md:py-24">
        <SectionHead eyebrow="Areas we serve" title="Serving Cypress and Nearby Cities" id="areas-title" />
        <div className="mt-6 max-w-3xl space-y-4 text-lg">
          {areas.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" aria-labelledby="faq-title" className="border-t border-black/5">
        <div className="container-x py-16 md:py-24">
          <SectionHead eyebrow="FAQ" title="Frequently Asked Questions" id="faq-title" />
          <div className="mt-10 max-w-3xl divide-y divide-black/10 border-y border-black/10">
            {faq.map((f, i) => (
              <details key={f.q} className="group" open={i === 0}>
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold">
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
        <div className="container-x grid gap-10 py-16 md:py-24 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="Contact" title="Visit Study Plus in Cypress" id="contact-title" />
            <ul className="mt-8 space-y-5 text-lg">
              <li className="flex gap-3">
                <Icon name="pin" className="mt-1 h-6 w-6 shrink-0 text-brand" />
                <a href={business.mapLink} className="hover:text-brand" target="_blank" rel="noopener noreferrer">{business.fullAddress}</a>
              </li>
              <li className="flex gap-3">
                <Icon name="phone" className="mt-1 h-6 w-6 shrink-0 text-brand" />
                <a href={business.phoneHref} className="font-semibold text-brand hover:underline">{business.phone}</a>
              </li>
              <li className="flex gap-3">
                <Icon name="clock" className="mt-1 h-6 w-6 shrink-0 text-brand" />
                <span>{business.hours}</span>
              </li>
            </ul>
            <iframe
              title="Map of Study Plus at 5177 Lincoln Ave #2, Cypress, CA 90630"
              src={business.mapEmbedSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="mt-8 h-72 w-full rounded-xl border-0 shadow-sm"
            />
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-sm md:p-8">
            <h3 className="text-2xl font-bold">Schedule a free tour</h3>
            <p className="mt-2 text-ink/80">Send us a message and we will call you back within one business day.</p>
            <div className="mt-6"><ContactForm /></div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
