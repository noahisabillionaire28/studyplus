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
      <nav aria-label="Breadcrumb" className="container-x pt-8 text-sm text-ink/75">
        <ol className="flex gap-2">
          <li><Link href="/" className="hover:text-brand">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">Contact</li>
        </ol>
      </nav>
      <ContactSection heading="h1" title="Contact Study Plus in Cypress, CA" />
    </>
  );
}
