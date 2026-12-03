/**
 * Blog types and helpers shared by the build-time pages and the browser.
 * Nothing in this file uses a Sanity token.
 *
 * How live updates work: pages are built with the posts that existed at build
 * time (good for Google), then refresh themselves in the browser from
 * /api/blogs.php (public/api/blogs.php on cPanel), which asks Sanity on every
 * request. A post published after the last build opens at /blog/view/?slug=...
 * until the next build gives it its own /blog/<slug>/ page.
 */

export type BlogPost = {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  coverImage: string | null;
  coverColor: string;
  readTime: string;
  body: string;
  published: boolean;
  publishedAt: string | null;
};

export type BlogPostCard = Omit<BlogPost, "body" | "published">;

export type BlogNavItem = { slug: string; title: string };

/** Card shape used by the homepage "Insights & Inspires" section. */
export type InsightCard = {
  cat: string;
  title: string;
  excerpt: string;
  date: string;
  read: string;
  color: string;
  cover: string | null;
  href: string;
};

export const BLOGS_ENDPOINT = "/api/blogs.php";

/** "Dec 2026". Fixed time zone so the build and the browser always agree. */
export function formatBlogDate(d: string | null): string {
  if (!d) return "";
  return new Date(d).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
}

/** Built posts have their own page; newer ones open in the live viewer. */
export function blogHref(slug: string, builtSlugs: readonly string[]): string {
  return builtSlugs.includes(slug) ? `/blog/${slug}` : `/blog/view/?slug=${encodeURIComponent(slug)}`;
}

export function toInsightCard(p: BlogPostCard, builtSlugs: readonly string[]): InsightCard {
  return {
    cat: p.category,
    title: p.title,
    excerpt: p.excerpt,
    date: formatBlogDate(p.publishedAt),
    read: p.readTime ?? "",
    color: p.coverColor,
    cover: p.coverImage,
    href: blogHref(p.slug, builtSlugs),
  };
}

async function getLiveJSON<T>(query: string): Promise<T | null> {
  try {
    const res = await fetch(`${BLOGS_ENDPOINT}${query}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });
    // `npm run dev` has no PHP and serves the file as plain text: treat that as "unavailable".
    if (!res.ok || !(res.headers.get("content-type") || "").includes("application/json")) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

/** Latest published posts from Sanity. null means "endpoint unavailable, keep what's on the page". */
export async function fetchLivePosts(limit?: number): Promise<BlogPostCard[] | null> {
  const data = await getLiveJSON<{ posts?: unknown }>(limit ? `?limit=${limit}` : "");
  return data && Array.isArray(data.posts) ? (data.posts as BlogPostCard[]) : null;
}

/** One post plus the list used for previous/next links. null means "endpoint unavailable". */
export async function fetchLivePost(
  slug: string
): Promise<{ post: BlogPost | null; nav: BlogNavItem[] } | null> {
  const data = await getLiveJSON<{ post?: BlogPost | null; nav?: unknown }>(`?slug=${encodeURIComponent(slug)}`);
  if (!data || !("post" in data)) return null;
  return { post: data.post ?? null, nav: Array.isArray(data.nav) ? (data.nav as BlogNavItem[]) : [] };
}
