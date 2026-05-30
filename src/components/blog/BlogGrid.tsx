"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { ArticleThumbnail } from "@/components/blog/ArticleThumbnail";
import { BlogCard, BlogCardSkeleton } from "@/components/blog/BlogCard";
import { Button } from "@/components/ui/Button";
import { SITE_CONFIG } from "@/lib/constants";
import {
  estimateReadTime,
  formatArticleDate,
  mapRss2JsonItem,
  stripHtml,
  type MediumArticle,
} from "@/lib/medium";
import { Tag } from "@/components/ui/Tag";

const RSS_API = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(
  `https://medium.com/feed/@${SITE_CONFIG.mediumUsername}`
)}`;


function FeaturedArticle({ article }: { article: MediumArticle }) {
  const excerpt = stripHtml(article.description);
  const readTime = estimateReadTime(article.description);

  return (
    <motion.a
      href={article.link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glow-card group block rounded-2xl"
    >
      <div className="glow-card-shimmer rounded-2xl" aria-hidden />
      <article className="glow-card-inner overflow-hidden rounded-2xl">
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-[16/10] min-h-[200px] bg-surface md:aspect-auto md:min-h-[280px]">
            <ArticleThumbnail
              src={article.thumbnail}
              alt={article.title}
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            <span className="absolute left-4 top-4 rounded-full border border-gold-border bg-background/80 px-3 py-1 text-xs font-medium text-gold-light backdrop-blur-sm">
              Latest Post
            </span>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
              <time dateTime={article.pubDate}>
                {formatArticleDate(article.pubDate)}
              </time>
              <span>{readTime} min read</span>
            </div>
            <h2 className="mt-3 text-2xl font-bold text-foreground transition-colors group-hover:text-accent sm:text-3xl">
              {article.title}
            </h2>
            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted sm:text-base">
              {excerpt}
            </p>
            {article.categories.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {article.categories.slice(0, 4).map((cat) => (
                  <Tag key={cat} label={cat} />
                ))}
              </div>
            )}
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent">
              Read on Medium
              <ExternalLink size={14} />
            </span>
          </div>
        </div>
      </article>
    </motion.a>
  );
}

export function BlogGrid() {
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
          setArticles(data.items.map(mapRss2JsonItem));
          setError(null);
        }
      } catch {
        if (!cancelled) {
          setError("Unable to load articles. Visit Medium to read the latest posts.");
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

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="animate-pulse rounded-2xl border border-border bg-card">
          <div className="grid md:grid-cols-2">
            <div className="aspect-[16/10] bg-surface md:min-h-[280px]" />
            <div className="space-y-4 p-8">
              <div className="h-4 w-1/4 rounded bg-border" />
              <div className="h-8 w-full rounded bg-border" />
              <div className="h-4 w-full rounded bg-border" />
              <div className="h-4 w-2/3 rounded bg-border" />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <BlogCardSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-dashed border-border-subtle bg-card/50 px-6 py-16 text-center">
        <p className="text-muted">{error}</p>
        <Button
          href={`https://medium.com/@${SITE_CONFIG.mediumUsername}`}
          variant="primary"
          external
          className="mt-6"
        >
          <ExternalLink size={16} />
          Read on Medium
        </Button>
      </div>
    );
  }

  const [featured, ...rest] = articles;

  return (
    <div className="space-y-12">
      {featured && <FeaturedArticle article={featured} />}

      {rest.length > 0 && (
        <section>
          <h2 className="mb-8 border-b border-border pb-3 text-lg font-semibold text-foreground">
            More Articles
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((article) => (
              <BlogCard key={article.link} article={article} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
