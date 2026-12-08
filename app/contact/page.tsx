import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";
import BackHome from "@/components/BackHome";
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
        <BackHome />
      </div>
      <ContactSection heading="h1" title="Contact Study Plus in Cypress, CA" className="pt-8 md:pt-10" />
    </>
  );
}
