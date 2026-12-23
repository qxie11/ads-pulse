import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Clock } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { TiltCard } from "@/components/TiltCard";
import { getBlogPosts } from "@/lib/blog-posts";
import { isValidLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return {
    title: "Blog — Ads Pulse",
    description:
      "Performance marketing, media buying, creative strategy, CRO, and unit economics insights from Ads Pulse.",
    alternates: { canonical: `https://ads-pulse-green.vercel.app/${locale}/blog` },
  };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const posts = getBlogPosts(locale);

  return (
    <>
      <PageHero
        eyebrow="Ads Pulse Insights"
        title="Performance Marketing & Media Buying Blog"
        subtitle="Empirical playbooks on creative testing, short conversion windows, tier unit economics, and multi-geo scaling."
        variant="helix"
      />

      <section className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/${locale}/blog/${post.slug}`}
                className="block group"
              >
                <TiltCard className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between transition-colors hover:border-blue-400 hover:shadow-[0_24px_48px_-16px_rgba(29,78,216,0.22)]">
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="uppercase tracking-wider text-accent">
                        {post.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-400">
                        <Clock className="h-3.5 w-3.5" />
                        {post.readTime}
                      </span>
                    </div>
                    <h2 className="mt-4 font-display text-xl font-bold text-navy group-hover:text-accent transition-colors">
                      {post.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-mono text-slate-500">
                    <span>{post.date}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-navy group-hover:text-accent">
                      Read <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </TiltCard>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
