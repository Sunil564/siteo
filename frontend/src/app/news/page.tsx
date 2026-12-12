import type { Metadata } from "next";
import { NewsPage } from "@/components/pages/news";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "News",
  description: "Announcements and news from SITEO, the Seervi International Trade & Education Organization.",
  alternates: alternates("en", "/news"),
};

export default function NewsRoute() {
  return <NewsPage lang="en" />;
}
