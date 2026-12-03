import { createClient } from "@sanity/client";
import { apiVersion, dataset, projectId } from "@/sanity/env";

/**
 * Read-only Sanity client for BUILD-TIME queries in server components
 * (blog pages, homepage "Insights", sitemap page).
 *
 * The site is a static export, so these queries run during `npm run build`
 * and the results are baked into the HTML. No Sanity request or credential
 * reaches the visitor's browser.
 *
 * Do NOT import this file from a "use client" component.
 * Website writes (contact form) go through /api/contact.php instead.
 *
 * SANITY_API_READ_TOKEN is optional and only needed if the dataset is private.
 * It has no NEXT_PUBLIC_ prefix, so Next.js never puts it in a browser bundle.
 */
export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  // Only documents that have been published in the Studio (no drafts).
  perspective: "published",
  token: process.env.SANITY_API_READ_TOKEN || undefined,
});
