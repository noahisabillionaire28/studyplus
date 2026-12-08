import type { Metadata } from "next";
import { getImageProps } from "next/image";
import Link from "next/link";
import HeroVideo from "@/components/HeroVideo";
import Icon from "@/components/Icon";
import ContactSection from "@/components/ContactSection";
import JsonLd from "@/components/JsonLd";
import Reviews from "@/components/Reviews";
import { faqSchema, organizationSchema } from "./schema";
import { faq, hero, seo, services, teachersTeaser } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: seo.home.title },
  description: seo.home.description,
  alternates: { canonical: "/" },
  openGraph: { title: seo.home.title, description: seo.home.description, url: "/" },
  twitter: { title: seo.home.title, description: seo.home.description },
};

// Hero still frames (shown instantly, before the video loads): a tall crop for
// phones and a wide frame for larger screens, both matching their video file.
const { props: { srcSet: posterDesktop } } = getImageProps({
  src: "/video/hero3-poster.jpg", alt: "", width: 2560, height: 1400, sizes: "100vw", quality: 85,
});
const { props: posterMobile } = getImageProps({
  src: "/video/hero3-poster-mobile.jpg", alt: "", width: 864, height: 1556, sizes: "100vw", quality: 85,
});

// Logo tile colors, in logo order: blue, yellow, pink, light blue
const tiles = ["bg-brand-light", "bg-sun", "bg-rose", "bg-sky"];

export default function Home() {
  return (
    <>
      <JsonLd data={organizationSchema()} />
      <JsonLd data={faqSchema()} />

      {/* Hero: full-screen looping video behind the headline */}
      <section className="hero-screen relative isolate flex items-center overflow-hidden bg-brand">
        {/* Still frame: shows instantly and stays as the fallback if a phone blocks autoplay */}
        <picture>
          <source media="(min-width: 768px)" srcSet={posterDesktop} sizes="100vw" />
          <img {...posterMobile} alt="" fetchPriority="high" loading="eager" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        </picture>
        <div className="absolute inset-0 -z-10">
          <HeroVideo />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-[#1b5a87]/55 via-[#2f7fb8]/25 to-[#1b5a87]/65" />
        <div className="container-x py-12 text-center text-white [text-shadow:0_2px_12px_rgb(12_47_74/0.55)]">
          <h1 className="hero-title mx-auto font-bold leading-[1.1] text-balance text-white">{hero.h1}</h1>
          <div className="sun-rule mx-auto" />
          <p className="mx-auto mt-6 max-w-xl text-lg text-balance text-white md:text-xl">{hero.sub}</p>
          <Link href="/contact" className="btn-white mt-9 px-8 [text-shadow:none]">{hero.cta}</Link>
        </div>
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

      <Reviews />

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
