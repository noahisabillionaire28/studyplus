import Image from "next/image";
import Icon from "./Icon";
import { extras } from "@/content/site";

// "More than homework": real Study Plus activities (field trips, science, celebrations).
export default function Extras() {
  return (
    <section id="activities" aria-labelledby="activities-title">
      <div className="container-x py-16 md:py-24">
        <h2 id="activities-title" className="text-center text-3xl font-bold md:text-4xl">More Than Homework</h2>
        <ul className="mt-10 grid gap-5 md:mt-12 md:grid-cols-3 lg:gap-6">
          {extras.map((e) => (
            <li key={e.title} className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/10 md:p-7">
              {e.image ? (
                <Image src={e.image.src} alt={e.image.alt} width={e.image.width} height={e.image.height} sizes="120px" className="h-14 w-auto" />
              ) : (
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sky-soft text-brand">
                  <Icon name={e.icon} className="h-7 w-7" />
                </span>
              )}
              <h3 className="mt-4 text-lg font-bold">{e.title}</h3>
              <p className="mt-2 text-ink/80">{e.text}</p>
              <ul className="mt-4 space-y-2 text-sm text-ink/85">
                {e.items.map((it) => (
                  <li key={it} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-carolina" />
                    {it}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
