import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import clsx from "clsx";
import { POSTS, formatDate } from "@/lib/content";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  return post ? { title: post.title, description: post.summary } : {};
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) notFound();
  const others = POSTS.filter((p) => p.slug !== slug);

  return (
    <>
      <article className={clsx("pt-[calc(var(--header-h)+64px)] pb-20 md:pt-[calc(var(--header-h)+96px)] md:pb-28", `tone-${post.tone}`)}>
        <div className="wrap">
          <div className="mx-auto max-w-3xl">
            <Link href="/news" className="link text-ink-2" data-hero-item>All news</Link>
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
          <h2 id="more-title" className="t-h3">More news</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {others.map((p) => (
              <li key={p.slug}>
                <Link href={`/news/${p.slug}`} className={clsx("card flex h-full flex-col p-7", `tone-${p.tone}`)}>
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
