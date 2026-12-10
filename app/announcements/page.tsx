import type { Metadata } from "next";
import AnnouncementCard from "@/components/AnnouncementCard";
import BackHome from "@/components/BackHome";
import { announcements, announcementsPage, seo } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: seo.announcements.title },
  description: seo.announcements.description,
  alternates: { canonical: "/announcements" },
  openGraph: { title: seo.announcements.title, description: seo.announcements.description, url: "/announcements" },
  twitter: { title: seo.announcements.title, description: seo.announcements.description },
};

export default function AnnouncementsPage() {
  return (
    <div className="container-x pb-16 pt-8 md:pb-24">
      <BackHome />
      <h1 className="mt-6 text-4xl font-bold leading-tight md:text-5xl">{announcementsPage.h1}</h1>
      <p className="mt-4 max-w-2xl text-lg text-ink/80">{announcementsPage.intro}</p>
      <div className="mt-10 space-y-10 md:mt-12">
        {announcements.map((post) => (
          <AnnouncementCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
