import type { Metadata } from "next";
import { getLatestPostCards } from "@/lib/sanity-queries";
import BlogPostView from "../_components/BlogPostView";
import BlogPostCta from "../_components/BlogPostCta";
import { PAGE, S } from "../_components/blog-style";

/**
 * /blog/view/?slug=<slug> shows any published post live from Sanity.
 * Used for posts published after the last build. The next build gives them
 * a normal /blog/<slug>/ page, so this URL is kept out of search results.
 */
export const metadata: Metadata = {
  title: "Article",
  robots: { index: false, follow: true },
};

export default async function BlogViewPage() {
  const posts = await getLatestPostCards(500);
  const nav = posts.map((p) => ({ slug: p.slug, title: p.title }));

  return (
    <div style={S(PAGE)}>
      <BlogPostView slug={null} initialPost={null} initialNav={nav} builtSlugs={nav.map((n) => n.slug)} />
      <BlogPostCta />
    </div>
  );
}
