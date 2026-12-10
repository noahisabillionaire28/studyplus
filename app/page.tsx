import type { Metadata } from "next";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import HeroVideo from "@/components/HeroVideo";
import ContactSection from "@/components/ContactSection";
import JsonLd from "@/components/JsonLd";
import Divider from "@/components/Divider";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import FaqList from "@/components/FaqList";
import Extras from "@/components/Extras";
import { faqSchema, organizationSchema } from "./schema";
import { hero, seo, services, teachersTeaser } from "@/content/site";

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
  src: "/video/hero-poster.jpg", alt: "", width: 2000, height: 1094, sizes: "100vw", quality: 85,
});
const { props: posterMobile } = getImageProps({
  src: "/video/hero-poster-mobile.jpg", alt: "", width: 608, height: 1094, sizes: "100vw", quality: 85,
});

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
          <h1 className="text-sm font-semibold uppercase tracking-[0.18em] text-white/90 md:text-base"><span className="sr-only">{hero.h1Hidden}</span>{hero.h1}</h1>
          <p className="hero-title mx-auto mt-4 max-w-4xl font-bold leading-[1.08] text-balance text-white">{hero.tagline}</p>
          <Link href="/contact" className="btn-primary mt-8 px-8 shadow-lg shadow-navy/20 [text-shadow:none] focus-visible:outline-white md:mt-10">
            {hero.cta}
          </Link>
        </div>
      </section>

      <Gallery />
      <Divider />

      {/* Services */}
      <section id="services" aria-labelledby="services-title">
        <div className="container-x py-16 md:py-24">
          <h2 id="services-title" className="text-center text-3xl font-bold md:text-4xl">Our Services</h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 md:mt-12 lg:grid-cols-4 lg:gap-6">
            {services.map((s, i) => (
              <li key={s.id} id={s.id} className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/10">
                <Image
                  src={s.image.src}
                  alt={s.image.alt}
                  width={s.image.width}
                  height={s.image.height}
                  sizes="120px"
                  className={`h-14 w-auto ${s.image.src.endsWith(".jpg") ? "rounded-lg" : ""}`}
                />
                <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-ink/80">{s.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-center text-ink/80 md:mt-12">
            {teachersTeaser}{" "}
            <Link href="/teachers" className="whitespace-nowrap font-semibold text-brand hover:underline">Meet our teachers →</Link>
          </p>
        </div>
      </section>

      <Divider />
      <Reviews />
      <Divider />
      <Extras />
      <Divider />

      {/* FAQ */}
      <section id="faq" aria-labelledby="faq-title">
        <div className="container-x py-16 md:py-24">
          <h2 id="faq-title" className="text-center text-3xl font-bold md:text-4xl">Questions Parents Ask</h2>
          <FaqList />
        </div>
      </section>

      <Divider />

      {/* Contact */}
      <section id="contact" aria-labelledby="contact-title">
        <ContactSection title="Visit Us" />
      </section>

    </>
  );
}
