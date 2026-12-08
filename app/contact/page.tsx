import type { Metadata } from "next";
import Link from "next/link";
import ContactSection from "@/components/ContactSection";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "../schema";
import { seo } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: seo.contact.title },
  description: seo.contact.description,
  alternates: { canonical: "/contact" },
  openGraph: { title: seo.contact.title, description: seo.contact.description, url: "/contact" },
  twitter: { title: seo.contact.title, description: seo.contact.description },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema("Contact", "/contact")} />
      <div className="container-x pt-8">
        <Link
          href="/"
          className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-black/10 py-2 pl-3 pr-5 text-sm font-semibold transition-colors hover:border-brand hover:text-brand"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M19 12H5m6-6-6 6 6 6" />
          </svg>
          Back to home
        </Link>
      </div>
      <ContactSection heading="h1" title="Contact Study Plus in Cypress, CA" className="pt-8 md:pt-10" />
    </>
  );
}
