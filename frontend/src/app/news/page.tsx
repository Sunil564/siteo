import type { Metadata } from "next";
import Link from "next/link";
import clsx from "clsx";
import { Arrow, PageHero } from "@/components/ui/bits";
import { POSTS, formatDate } from "@/lib/content";

export const metadata: Metadata = {
  title: "News",
  description: "Announcements and news from SITEO, the Seervi International Trade & Education Organization.",
};

export default function NewsPage() {
  return (
    <>
      <PageHero tone="purple" title="News and announcements" lead="Updates from SITEO: launches, plans and what is coming next for the community." />
      <section className="pb-24 md:pb-32" aria-label="All posts">
        <div className="wrap">
          <ul className="border-t border-line">
            {POSTS.map((p) => (
              <li key={p.slug} className="border-b border-line" data-reveal>
                <Link href={`/news/${p.slug}`} className={clsx("group grid gap-4 py-10 md:grid-cols-12 md:gap-8", `tone-${p.tone}`)}>
                  <span className="flex items-center gap-3 text-sm font-semibold text-[var(--tone-ink)] md:col-span-3">
                    <span className="tone-dot !h-2.5 !w-2.5" />
                    <time dateTime={p.date}>{formatDate(p.date)}</time>
                  </span>
                  <span className="md:col-span-7">
                    <span className="t-h3 block">{p.title}</span>
                    <span className="mt-3 block text-ink-2">{p.summary}</span>
                  </span>
                  <span className="flex items-start font-semibold md:col-span-2 md:justify-end">
                    <span className="inline-flex items-center gap-2">Read <Arrow /></span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
