import type { MetadataRoute } from "next";
import { POSTS } from "@/lib/content";
import { SITE } from "@/lib/site";
import { lp } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/about", "/what-we-do", "/membership", "/expo-2026", "/events", "/news", "/contact", ...POSTS.map((p) => `/news/${p.slug}`)];
  return pages.flatMap((p) =>
    (["en", "hi"] as const).map((lang) => ({
      url: `${SITE.url}${lp(lang, p) === "/" ? "" : lp(lang, p)}`,
      changeFrequency: "monthly" as const,
      alternates: { languages: { "en-IN": `${SITE.url}${p === "/" ? "" : p}`, "hi-IN": `${SITE.url}${lp("hi", p)}` } },
    })),
  );
}
