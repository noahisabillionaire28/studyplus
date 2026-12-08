import { areas, business } from "@/content/site";
import ContactForm from "./ContactForm";
import Icon from "./Icon";

export default function ContactSection({ heading: Heading = "h2", title, className = "" }: { heading?: "h1" | "h2"; title: string; className?: string }) {
  return (
    <div className={`container-x grid gap-10 py-14 md:py-20 lg:grid-cols-2 ${className}`}>
      <div>
        <Heading id="contact-title" className="text-3xl font-bold md:text-4xl">{title}</Heading>
        <div className="sun-rule" />
        <ul className="mt-8 space-y-4 text-lg">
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
          className="mt-8 h-64 w-full rounded-xl border-0 shadow-sm"
        />
        <p className="mt-4 text-sm text-ink/75">{areas.line}</p>
      </div>
      <div className="rounded-2xl bg-white p-6 shadow-sm md:p-8">
        <h2 className="text-2xl font-bold">Schedule a free tour</h2>
        <p className="mt-2 text-ink/80">We&apos;ll call you back within one business day.</p>
        <div className="mt-6"><ContactForm /></div>
      </div>
    </div>
  );
}
