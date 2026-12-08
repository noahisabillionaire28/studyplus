import { business, reviews } from "@/content/site";
import { icons } from "./SocialIcons";

const yelp = icons.find((i) => i.name === "Yelp")!;

// Real brand marks: Google "G" (four colors) and the Yelp burst (Yelp red).
function SourceLogo({ source }: { source: "Google" | "Yelp" }) {
  return source === "Google" ? (
    <svg viewBox="0 0 48 48" className="h-6 w-6" role="img" aria-label="Google review">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill={yelp.color} role="img" aria-label="Yelp review">
      <path d={yelp.d} />
    </svg>
  );
}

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

function Card({ r, i }: { r: (typeof reviews)[number]; i: number }) {
  return (
    <figure className="flex h-full w-[18rem] flex-col rounded-2xl bg-white p-6 text-ink shadow-lg shadow-navy/15 sm:w-[22rem]">
      <div className="flex items-center justify-between">
        <Stars n={r.stars} />
        <SourceLogo source={r.source} />
      </div>
      <blockquote className="mt-4 flex-1 text-base leading-relaxed text-ink/85">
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
    <section id="reviews" aria-labelledby="reviews-title" className="overflow-hidden bg-carolina py-14 text-white md:py-20">
      <div className="container-x text-center">
        <h2 id="reviews-title" className="text-3xl font-bold text-white md:text-4xl">What Families Say</h2>
        <div className="sun-rule mx-auto" />
        <p className="mx-auto mt-5 max-w-xl text-lg text-white">Real reviews from Study Plus families on Google and Yelp.</p>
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
