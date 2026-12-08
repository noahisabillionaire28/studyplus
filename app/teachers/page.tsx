import type { Metadata } from "next";
import Image from "next/image";
import BackHome from "@/components/BackHome";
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
      <div className="container-x pb-16 pt-8 md:pb-24">
        <BackHome />
        <h1 className="mt-6 text-4xl font-bold leading-tight md:text-5xl">{teachersPage.h1}</h1>
        <p className="mt-4 max-w-2xl text-lg text-ink/80">{teachersPage.intro}</p>

        <h2 className="sr-only">Our teaching team</h2>
        <ul className="mt-10 grid gap-6 md:mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {teachers.map((t, i) => (
            <li key={t.name} className="flex flex-col rounded-xl border border-black/10 bg-white p-6 shadow-sm">
              {t.photo ? (
                <Image src={t.photo} alt={`${t.name}, ${t.role} of Study Plus`} width={160} height={160} className="h-20 w-20 rounded-full object-cover ring-4 ring-tint" />
              ) : (
                <span aria-hidden="true" className={`flex h-20 w-20 items-center justify-center rounded-full font-serif text-2xl font-bold text-navy ${tiles[i % 4]}`}>
                  {t.initials}
                </span>
              )}
              <h3 className="mt-4 text-xl font-bold">{t.name}</h3>
              <p className="text-sm font-semibold text-brand">{t.role}</p>
              {(t.education || t.subjects || t.grades || t.years) && (
                <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                  {t.education && <><dt className="font-semibold">Education</dt><dd>{t.education}</dd></>}
                  {t.subjects && <><dt className="font-semibold">Subjects</dt><dd>{t.subjects}</dd></>}
                  {t.grades && <><dt className="font-semibold">Grades</dt><dd>{t.grades}</dd></>}
                  {t.years && <><dt className="font-semibold">Teaching</dt><dd>{t.years} years</dd></>}
                </dl>
              )}
              <p className="mt-3 text-ink/80">{t.bio}</p>
            </li>
          ))}
        </ul>
      </div>
      <CtaBand />
    </>
  );
}
