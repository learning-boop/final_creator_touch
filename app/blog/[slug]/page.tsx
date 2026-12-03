import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPostBySlug, getAllPostSlugs, getLatestPostCards } from "@/lib/sanity-queries";
import BlogPostView from "../_components/BlogPostView";
import BlogPostCta from "../_components/BlogPostCta";
import { PAGE, S } from "../_components/blog-style";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  return {
    title: `${post.title} — Creators Touch Global`,
    description: post.excerpt,
    alternates: { canonical: `https://creatorstouchglobal.com/blog/${slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `https://creatorstouchglobal.com/blog/${slug}`,
      type: "article",
      siteName: "Creators Touch Global",
      images: post.coverImage ? [{ url: post.coverImage, alt: post.title }] : [],
    },
    twitter: {
      card: "summary",
      title: `${post.title} — Creators Touch Global`,
      description: post.excerpt,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  // Previous/next links (BlogPostView refreshes these live too).
  const allPosts = await getLatestPostCards(500);
  const nav = allPosts.map((p) => ({ slug: p.slug, title: p.title }));

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    author: { "@type": "Organization", name: "Creators Touch Global", url: "https://creatorstouchglobal.com" },
    publisher: { "@type": "Organization", name: "Creators Touch Global", logo: { "@type": "ImageObject", url: "https://creatorstouchglobal.com/assets/images/logo/creator-touch.png" } },
    url: `https://creatorstouchglobal.com/blog/${slug}`,
    mainEntityOfPage: `https://creatorstouchglobal.com/blog/${slug}`,
    articleSection: post.category,
    inLanguage: "en",
  };

  return (
    <div style={S(PAGE)}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      {/* Built content first, then refreshed live from Sanity on every visit. */}
      <BlogPostView slug={slug} initialPost={post} initialNav={nav} builtSlugs={nav.map((n) => n.slug)} />
      <BlogPostCta />
    </div>
  );
}
