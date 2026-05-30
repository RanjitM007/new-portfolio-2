import { Clock, ExternalLink } from "lucide-react";
import { ArticleThumbnail } from "@/components/blog/ArticleThumbnail";
import { Tag } from "@/components/ui/Tag";
import {
  estimateReadTime,
  formatArticleDate,
  stripHtml,
  type MediumArticle,
} from "@/lib/medium";

interface BlogCardProps {
  article: MediumArticle;
}

export function BlogCard({ article }: BlogCardProps) {
  const excerpt = stripHtml(article.description);
  const readTime = estimateReadTime(article.description);

  return (
    <article className="glow-card group h-full rounded-xl">
      <div className="glow-card-shimmer rounded-xl" aria-hidden />
      <div className="glow-card-inner flex h-full flex-col overflow-hidden rounded-xl">
        <div className="relative aspect-[16/9] overflow-hidden bg-surface">
          <ArticleThumbnail
            src={article.thumbnail}
            alt={article.title}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
            <time dateTime={article.pubDate}>
              {formatArticleDate(article.pubDate)}
            </time>
            <span className="flex items-center gap-1">
              <Clock size={12} />
              {readTime} min read
            </span>
          </div>

          <h3 className="mt-3 line-clamp-2 text-lg font-semibold text-foreground transition-colors group-hover:text-accent">
            {article.title}
          </h3>

          <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-muted">
            {excerpt}
          </p>

          {article.categories.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {article.categories.slice(0, 3).map((cat) => (
                <Tag key={cat} label={cat} />
              ))}
            </div>
          )}

          <a
            href={article.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 border-t border-border pt-4 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
          >
            Read on Medium
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </article>
  );
}

export function BlogCardSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-xl border border-border bg-card">
      <div className="aspect-[16/9] bg-surface" />
      <div className="space-y-3 p-5">
        <div className="h-3 w-1/3 rounded bg-border" />
        <div className="h-5 w-full rounded bg-border" />
        <div className="h-5 w-4/5 rounded bg-border" />
        <div className="h-4 w-full rounded bg-border" />
        <div className="h-4 w-2/3 rounded bg-border" />
      </div>
    </div>
  );
}
