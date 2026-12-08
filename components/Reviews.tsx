import { business, reviews } from "@/content/site";

const tiles = ["bg-brand-light", "bg-sun", "bg-rose", "bg-sky"];

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5 text-[#f5b301]" role="img" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: n }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z" />
        </svg>
      ))}
    </div>
  );
}

// Short quotes get bigger serif type so every card looks full at equal height.
const quoteSize = (t: string) =>
  t.length < 40 ? "font-serif text-2xl leading-snug text-ink" :
  t.length < 100 ? "font-serif text-xl leading-snug text-ink" :
  "text-[0.95rem] leading-relaxed text-ink/85";

function Card({ r, i }: { r: (typeof reviews)[number]; i: number }) {
  return (
    <figure className="flex h-full w-[18rem] flex-col rounded-2xl bg-white p-6 text-ink shadow-lg sm:w-[22rem]">
      <div className="flex items-center justify-between">
        <Stars n={r.stars} />
        <span className="rounded-full bg-tint px-2.5 py-1 text-xs font-semibold text-brand">{r.source}</span>
      </div>
      <blockquote className={`mt-4 flex-1 ${quoteSize(r.text)}`}>
        <p>“{r.text}”</p>
        {r.more && (
          <a href={business.yelp} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold text-brand hover:underline">
            Read the full review on Yelp →
          </a>
        )}
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3 border-t border-black/5 pt-4">
        <span aria-hidden="true" className={`flex h-10 w-10 items-center justify-center rounded-full font-bold text-navy ${tiles[i % 4]}`}>
          {r.name.charAt(0)}
        </span>
        <span className="font-semibold">{r.name}</span>
      </figcaption>
    </figure>
  );
}

// Infinite marquee: the list is rendered twice and slid left by exactly one copy.
// The second copy is hidden from screen readers. Hover or focus pauses it.
export default function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="overflow-hidden bg-navy py-14 text-white md:py-20">
      <div className="container-x text-center">
        <h2 id="reviews-title" className="text-3xl font-bold text-white md:text-4xl">What Families Say</h2>
        <div className="sun-rule mx-auto" />
        <p className="mx-auto mt-5 max-w-xl text-lg text-white/85">Real reviews from Study Plus families on Google and Yelp.</p>
      </div>
      <div className="marquee mt-10 md:mt-12">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex items-stretch" aria-hidden={copy === 1 || undefined}>
              {reviews.map((r, i) => (
                <li key={r.name} className="pr-5 md:pr-6">
                  <Card r={r} i={i} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
