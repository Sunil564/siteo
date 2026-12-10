import type { MetadataRoute } from "next";
import { POSTS } from "@/lib/content";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/what-we-do", "/expo-2026", "/events", "/news", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${SITE.url}${p}`, changeFrequency: "monthly" as const })),
    ...POSTS.map((p) => ({ url: `${SITE.url}/news/${p.slug}`, lastModified: p.date })),
  ];
}
