import { SITE_CONFIG } from "./constants";

export const MEDIUM_RSS_URL = `https://medium.com/feed/@${SITE_CONFIG.mediumUsername}`;
export const MEDIUM_RSS_JSON_API = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(MEDIUM_RSS_URL)}`;

export interface MediumArticle {
  title: string;
  link: string;
  description: string;
  pubDate: string;
  thumbnail: string;
  categories: string[];
  author: string;
}

export interface Rss2JsonItem {
  title: string;
  link: string;
  description: string;
  pubDate: string;
  thumbnail?: string;
  author?: string;
  categories?: string[];
  enclosure?: { link?: string; type?: string };
}

/** Medium RSS often omits `thumbnail` — image lives inside description HTML */
export function extractThumbnailFromHtml(html: string): string {
  if (!html) return "";

  const patterns = [
    /<img[^>]+src=["']([^"']+)["']/i,
    /<img[^>]+src=([^\s>]+)/i,
    /background-image:\s*url\(["']?([^"')]+)["']?\)/i,
  ];

  for (const pattern of patterns) {
    const match = html.match(pattern);
    const url = match?.[1]?.replace(/&amp;/g, "&").trim();
    if (url && !isLikelyAvatar(url)) return url;
  }

  return "";
}

function isLikelyAvatar(url: string): boolean {
  return /avatar|profile|gravatar|1x1|pixel/i.test(url);
}

export function resolveArticleThumbnail(item: Rss2JsonItem): string {
  const direct = item.thumbnail?.trim();
  if (direct) return direct;

  const enclosure = item.enclosure?.link?.trim();
  if (enclosure && item.enclosure?.type?.startsWith("image")) {
    return enclosure;
  }

  return extractThumbnailFromHtml(item.description || "");
}

interface Rss2JsonResponse {
  status: string;
  items: Rss2JsonItem[];
}

export function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export function estimateReadTime(text: string): number {
  const words = stripHtml(text).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function formatArticleDate(pubDate: string): string {
  return new Date(pubDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function mapRss2JsonItem(item: Rss2JsonItem): MediumArticle {
  return {
    title: item.title,
    link: item.link,
    description: item.description,
    pubDate: item.pubDate,
    thumbnail: resolveArticleThumbnail(item),
    categories: item.categories || [],
    author: item.author || SITE_CONFIG.name,
  };
}

export async function fetchMediumArticles(
  count = 6
): Promise<MediumArticle[]> {
  const res = await fetch(MEDIUM_RSS_JSON_API, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch blog posts");
  }

  const data: Rss2JsonResponse = await res.json();

  if (data.status !== "ok" || !data.items?.length) {
    throw new Error("No articles found");
  }

  return data.items.slice(0, count).map(mapRss2JsonItem);
}
