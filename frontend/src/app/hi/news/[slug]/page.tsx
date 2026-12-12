import type { Metadata } from "next";
import { PostPage, findPost } from "@/components/pages/news";
import { alternates, getContent } from "@/lib/i18n";

export function generateStaticParams() {
  return getContent("hi").POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = findPost("hi", slug);
  return post ? { title: post.title, description: post.summary, alternates: alternates("hi", `/news/${slug}`) } : {};
}

export default async function PostHiRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <PostPage lang="hi" slug={slug} />;
}
