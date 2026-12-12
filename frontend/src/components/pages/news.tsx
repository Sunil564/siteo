import Link from "next/link";
import { notFound } from "next/navigation";
import clsx from "clsx";
import { Arrow, PageHero } from "@/components/ui/bits";
import { getContent, lp, tr, type Lang } from "@/lib/i18n";

export function NewsPage({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const { POSTS, formatDate } = getContent(lang);
  return (
    <>
      <PageHero
        tone="purple"
        title={t("News and announcements", "समाचार और घोषणाएँ")}
        lead={t("Updates from SITEO: launches, plans and what is coming next for the community.", "SITEO की ख़बरें: शुरुआत, योजनाएँ और समाज के लिए आगे क्या आ रहा है।")}
      />
      <section className="pb-24 md:pb-32" aria-label={t("All posts", "सभी पोस्ट")}>
        <div className="wrap">
          <ul className="border-t border-line">
            {POSTS.map((p) => (
              <li key={p.slug} className="border-b border-line" data-reveal>
                <Link href={lp(lang, `/news/${p.slug}`)} className={clsx("group grid gap-4 py-10 md:grid-cols-12 md:gap-8", `tone-${p.tone}`)}>
                  <span className="flex items-center gap-3 text-sm font-semibold text-[var(--tone-ink)] md:col-span-3">
                    <span className="tone-dot !h-2.5 !w-2.5" />
                    <time dateTime={p.date}>{formatDate(p.date)}</time>
                  </span>
                  <span className="md:col-span-7">
                    <span className="t-h3 block">{p.title}</span>
                    <span className="mt-3 block text-ink-2">{p.summary}</span>
                  </span>
                  <span className="flex items-start font-semibold md:col-span-2 md:justify-end">
                    <span className="inline-flex items-center gap-2">{t("Read", "पढ़ें")} <Arrow /></span>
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

export function findPost(lang: Lang, slug: string) {
  return getContent(lang).POSTS.find((p) => p.slug === slug);
}

export function PostPage({ lang, slug }: { lang: Lang; slug: string }) {
  const t = tr(lang);
  const { POSTS, formatDate } = getContent(lang);
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) notFound();
  const others = POSTS.filter((p) => p.slug !== slug);

  return (
    <>
      <article className={clsx("pt-[calc(var(--header-h)+64px)] pb-20 md:pt-[calc(var(--header-h)+96px)] md:pb-28", `tone-${post.tone}`)}>
        <div className="wrap">
          <div className="mx-auto max-w-3xl">
            <Link href={lp(lang, "/news")} className="link text-ink-2" data-hero-item>{t("All news", "सभी समाचार")}</Link>
            <p className="mt-10 flex items-center gap-3 text-sm font-semibold text-[var(--tone-ink)]" data-hero-item>
              <span className="tone-dot !h-2.5 !w-2.5" />
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </p>
            <h1 className="t-h2 mt-4" data-hero-item>{post.title}</h1>
            <p className="t-lead mt-6" data-hero-item>{post.summary}</p>
            <div className="mt-10 grid gap-5 border-t border-line pt-10 text-lg leading-relaxed text-ink-2">
              {post.body.map((para) => (
                <p key={para.slice(0, 24)} data-reveal>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </article>
      <section className="section-tight bg-soft" aria-labelledby="more-title">
        <div className="wrap">
          <h2 id="more-title" className="t-h3">{t("More news", "और समाचार")}</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {others.map((p) => (
              <li key={p.slug}>
                <Link href={lp(lang, `/news/${p.slug}`)} className={clsx("card flex h-full flex-col p-7", `tone-${p.tone}`)}>
                  <span className="text-sm font-semibold text-[var(--tone-ink)]">{formatDate(p.date)}</span>
                  <span className="t-h3 mt-3">{p.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
