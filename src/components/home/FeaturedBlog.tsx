"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlogCard, BlogCardSkeleton } from "@/components/blog/BlogCard";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SITE_CONFIG } from "@/lib/constants";
import { mapRss2JsonItem, type MediumArticle } from "@/lib/medium";

const RSS_API = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(
  `https://medium.com/feed/@${SITE_CONFIG.mediumUsername}`
)}`;

export function FeaturedBlog() {
  const [articles, setArticles] = useState<MediumArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch(RSS_API);
        if (!res.ok) throw new Error("Fetch failed");
        const data = await res.json();
        if (data.status !== "ok" || !data.items?.length) {
          throw new Error("No articles");
        }
        if (!cancelled) {
          setArticles(data.items.slice(0, 3).map(mapRss2JsonItem));
          setError(null);
        }
      } catch {
        if (!cancelled) {
          setError("Unable to load articles right now. Please visit Medium directly.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="border-t border-border bg-surface/30 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              title="Latest from the Blog"
              subtitle="Data engineering, ML, and analytics insights — published on Medium."
            />
            <Button
              href={`https://medium.com/@${SITE_CONFIG.mediumUsername}`}
              variant="secondary"
              external
              className="shrink-0"
            >
              Follow @{SITE_CONFIG.mediumUsername}
            </Button>
          </div>
        </ScrollReveal>

        {loading && (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <BlogCardSkeleton key={i} />
            ))}
          </div>
        )}

        {error && !loading && (
          <div className="mt-12 rounded-xl border border-dashed border-border-subtle bg-card/50 px-6 py-12 text-center">
            <p className="text-muted">{error}</p>
            <a
              href={`https://medium.com/@${SITE_CONFIG.mediumUsername}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-medium text-accent hover:text-accent-hover"
            >
              Read on Medium →
            </a>
          </div>
        )}

        {!loading && !error && articles.length > 0 && (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ScrollReveal key={article.link}>
                <BlogCard article={article} />
              </ScrollReveal>
            ))}
          </div>
        )}

        <ScrollReveal delay={0.2}>
          <div className="mt-12 text-center">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
            >
              View All Articles
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
