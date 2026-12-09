import { cta } from "@/content/site";
import Divider from "./Divider";

export default function CtaBand() {
  return (
    <section aria-labelledby="cta-title">
      <Divider />
      <div className="container-x py-16 text-center md:py-24">
        <h2 id="cta-title" className="text-3xl font-bold md:text-4xl">{cta.title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-ink/75">{cta.text}</p>
        <div className="mt-8">
          <a href="/contact" className="btn-primary">Schedule a Free Tour</a>
        </div>
      </div>
    </section>
  );
}
