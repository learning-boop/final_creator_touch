/**
 * Sanity connection settings, shared by the website (build-time reads),
 * the embedded Studio at /studio, and the seed scripts.
 *
 * Project ID and dataset are public identifiers, not secrets. Override them
 * with NEXT_PUBLIC_SANITY_* in .env.local if you ever point at another dataset.
 * Tokens are never read here: see lib/sanity.ts and public/api/contact.php.
 */
export const projectId =
  (typeof process !== "undefined" && process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) || "15ibs2d7";

export const dataset =
  (typeof process !== "undefined" && process.env.NEXT_PUBLIC_SANITY_DATASET) || "production";

export const apiVersion =
  (typeof process !== "undefined" && process.env.NEXT_PUBLIC_SANITY_API_VERSION) || "2024-01-01";

/** URL path the Studio is mounted on inside the Next.js site. */
export const studioBasePath = "/studio";
