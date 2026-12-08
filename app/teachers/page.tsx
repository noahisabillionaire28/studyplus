import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { teachersSchema } from "../schema";
import { seo, teachers, teachersPage } from "@/content/site";

const tiles = ["bg-brand-light", "bg-sun", "bg-rose", "bg-sky"];

export const metadata: Metadata = {
  title: { absolute: seo.teachers.title },
  description: seo.teachers.description,
  alternates: { canonical: "/teachers" },
  openGraph: { title: seo.teachers.title, description: seo.teachers.description, url: "/teachers" },
  twitter: { title: seo.teachers.title, description: seo.teachers.description },
};

export default function TeachersPage() {
  return (
    <>
      {teachersSchema().map((s, i) => <JsonLd key={i} data={s} />)}
      <div className="container-x py-12 md:py-20">
        <nav aria-label="Breadcrumb" className="text-sm text-ink/70">
          <ol className="flex gap-2">
            <li><Link href="/" className="hover:text-brand">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">Our Teachers</li>
          </ol>
        </nav>
        <h1 className="mt-6 text-4xl font-bold leading-tight md:text-5xl">{teachersPage.h1}</h1>
        <div className="sun-rule" />
        <p className="mt-5 max-w-3xl text-lg">{teachersPage.intro}</p>

        <h2 className="sr-only">Our teaching team</h2>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {teachers.map((t, i) => (
            <li key={t.name} className="flex flex-col rounded-xl border border-black/10 bg-white p-6 shadow-sm">
              <span aria-hidden="true" className={`flex h-20 w-20 items-center justify-center rounded-full font-serif text-2xl font-bold text-navy ${tiles[i % 4]}`}>
                {t.initials}
              </span>
              <h3 className="mt-4 text-xl font-bold">{t.name}</h3>
              <p className="text-sm font-semibold text-brand">{t.role}</p>
              <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                <dt className="font-semibold">Subjects</dt><dd>{t.subjects}</dd>
                <dt className="font-semibold">Grades</dt><dd>{t.grades}</dd>
                <dt className="font-semibold">Teaching</dt><dd>{t.years} years</dd>
              </dl>
              <p className="mt-3 text-ink/80">{t.bio}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10">
          <Link href="/#programs" className="font-semibold text-brand hover:underline">See our programs</Link>
          {" · "}
          <Link href="/#faq" className="font-semibold text-brand hover:underline">Read the FAQ</Link>
        </p>
      </div>
      <CtaBand />
    </>
  );
}
