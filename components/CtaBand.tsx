import { business, cta } from "@/content/site";

export default function CtaBand() {
  return (
    <section className="bg-burgundy text-white" aria-labelledby="cta-title">
      <div className="container-x py-16 text-center md:py-20">
        <h2 id="cta-title" className="text-3xl font-bold text-white md:text-4xl">{cta.title}</h2>
        <div className="mx-auto mt-4 h-1 w-14 rounded bg-gold" />
        <p className="mx-auto mt-5 max-w-xl text-lg text-white/90">{cta.text}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a href="/#contact" className="btn-white">Schedule a Free Tour</a>
          <a href={business.phoneHref} className="btn-white-outline">Call {business.phone}</a>
        </div>
      </div>
    </section>
  );
}
