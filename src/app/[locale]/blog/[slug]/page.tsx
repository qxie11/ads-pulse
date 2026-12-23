import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { getBlogPosts, getBlogUi } from "@/lib/blog-posts";
import { LOCALES, isValidLocale } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site-url";

export function generateStaticParams() {
  const params: Array<{ locale: string; slug: string }> = [];
  for (const locale of LOCALES) {
    for (const post of getBlogPosts(locale)) {
      params.push({ locale, slug: post.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) return {};
  const post = getBlogPosts(locale).find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} — Ads Pulse`,
    description: post.excerpt.slice(0, 125),
    alternates: {
      canonical: `${SITE_URL}/${locale}/blog/${slug}`,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();
  const post = getBlogPosts(locale).find((p) => p.slug === slug);
  if (!post) notFound();
  const ui = getBlogUi(locale);

  return (
    <article className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href={`/${locale}/blog`}
          className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-accent hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {ui.back}
        </Link>

        <div className="mt-6 flex items-center gap-4 text-xs font-mono text-slate-500">
          <span className="rounded-full bg-accent-light px-3 py-1 font-semibold text-accent">
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {post.readTime}
          </span>
          <span>{post.date}</span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-4 text-lg text-slate-600 leading-relaxed">
          {post.excerpt}
        </p>

        <div className="mt-10 space-y-8 border-t border-slate-200 pt-10">
          {post.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="font-display text-xl font-bold text-navy">
                {sec.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-700">
                {sec.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
