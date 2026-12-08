import { cta } from "@/content/site";

export default function CtaBand() {
  return (
    <section className="bg-brand text-white" aria-labelledby="cta-title">
      <div className="container-x py-16 text-center md:py-24">
        <h2 id="cta-title" className="text-3xl font-bold text-white md:text-4xl">{cta.title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white">{cta.text}</p>
        <div className="mt-8">
          <a href="/contact" className="btn-white">Schedule a Free Tour</a>
        </div>
      </div>
    </section>
  );
}
