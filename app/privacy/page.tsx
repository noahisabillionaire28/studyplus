import type { Metadata } from "next";
import BackHome from "@/components/BackHome";
import { business } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: `Privacy Policy | ${business.name}` },
  description: `How ${business.name} collects and uses information sent through this website.`,
  alternates: { canonical: "/privacy" },
};

const updated = "December 8, 2026";

export default function PrivacyPage() {
  return (
    <div className="container-x max-w-3xl pb-16 pt-8 md:pb-24">
      <BackHome />
      <h1 className="mt-6 text-4xl font-bold leading-tight md:text-5xl">Privacy Policy</h1>
      <p className="mt-3 text-sm text-ink/70">Last updated {updated}</p>

      <div className="mt-8 space-y-8 leading-relaxed text-ink/85 [&_h2]:font-sans [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-ink [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6">
        <section>
          <p>
            {business.name} (&quot;we,&quot; &quot;us&quot;) runs this website for our after-school program and tutoring center at{" "}
            {business.fullAddress}. This page explains what information we collect through the website and how we use it.
          </p>
        </section>

        <section>
          <h2>Information you send us</h2>
          <p className="mt-2">When you fill out our contact form, we collect:</p>
          <ul>
            <li>Your name, phone number, and email address</li>
            <li>Your child&apos;s grade and the service you&apos;re interested in (optional)</li>
            <li>Anything you write in the message box</li>
          </ul>
          <p className="mt-2">Please don&apos;t include sensitive details about your child (such as medical or school records) in the form. We can talk about those in person.</p>
        </section>

        <section>
          <h2>How we use it</h2>
          <ul>
            <li>To call or email you back about a visit or our programs</li>
            <li>To send you a confirmation that we received your request</li>
            <li>To keep a record of inquiries so no family is missed</li>
          </ul>
          <p className="mt-2">We do not sell or rent your information, and we don&apos;t use it for advertising.</p>
        </section>

        <section>
          <h2>Who handles it</h2>
          <p className="mt-2">
            We use a few trusted services to run this website and deliver your message to us: Vercel (website hosting),
            Resend (email delivery), and Google (our inquiry spreadsheet and the embedded map). They process your
            information only to provide these services.
          </p>
        </section>

        <section>
          <h2>Website analytics</h2>
          <p className="mt-2">
            We use privacy-friendly analytics to count page visits. It does not use cookies or identify you personally.
          </p>
        </section>

        <section>
          <h2>Children</h2>
          <p className="mt-2">
            The contact form is meant for parents and guardians. We don&apos;t knowingly collect information directly from
            children under 13 through this website.
          </p>
        </section>

        <section>
          <h2>Your choices</h2>
          <p className="mt-2">
            You can ask us to see, correct, or delete the information you sent us at any time. California residents have
            these rights under the California Consumer Privacy Act (CCPA).
          </p>
        </section>

        <section>
          <h2>Contact us</h2>
          <p className="mt-2">
            Questions about this policy? Call{" "}
            <a href={business.phoneHref} className="font-semibold text-brand hover:underline">{business.phone}</a> or visit us at{" "}
            {business.fullAddress}.
          </p>
        </section>
      </div>
    </div>
  );
}
