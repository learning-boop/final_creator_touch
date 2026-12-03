import { sanityClient } from "./sanity";

import type { BlogPost, BlogPostCard } from "./blog";

export type { BlogPost, BlogPostCard };

export async function getAllPublishedPosts(): Promise<BlogPost[]> {
  return sanityClient.fetch(
    `*[_type == "blogPost" && published == true] | order(coalesce(publishedAt, _createdAt) desc) {
      _id,
      title,
      "slug": slug.current,
      excerpt,
      category,
      "coverImage": coverImage.asset->url,
      "coverColor": coalesce(coverColor, "#FF3D8F"),
      readTime,
      "body": pt::text(body),
      published,
      "publishedAt": coalesce(publishedAt, _createdAt)
    }`
  );
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  return sanityClient.fetch(
    `*[_type == "blogPost" && slug.current == $slug && published == true][0] {
      _id,
      title,
      "slug": slug.current,
      excerpt,
      category,
      "coverImage": coverImage.asset->url,
      "coverColor": coalesce(coverColor, "#FF3D8F"),
      readTime,
      "body": pt::text(body),
      published,
      "publishedAt": coalesce(publishedAt, _createdAt)
    }`,
    { slug }
  );
}

export async function getAllPostSlugs(): Promise<string[]> {
  const slugs: string[] = await sanityClient.fetch(
    `*[_type == "blogPost" && published == true].slug.current`
  );
  if (slugs.length === 0) {
    console.warn(
      "[sanity] No published blog posts were returned. If the dataset is private, " +
        "set SANITY_API_READ_TOKEN in .env.local (see docs/sanity-connection.md)."
    );
  }
  return slugs;
}

/** Lightweight list (no body) for the homepage "Insights" section and the sitemap page. */
export async function getLatestPostCards(limit = 6): Promise<BlogPostCard[]> {
  return sanityClient.fetch(
    `*[_type == "blogPost" && published == true] | order(coalesce(publishedAt, _createdAt) desc) [0...$limit] {
      _id,
      title,
      "slug": slug.current,
      excerpt,
      category,
      "coverImage": coverImage.asset->url,
      "coverColor": coalesce(coverColor, "#FF3D8F"),
      readTime,
      "publishedAt": coalesce(publishedAt, _createdAt)
    }`,
    { limit }
  );
}
