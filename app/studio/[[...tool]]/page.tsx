/**
 * Embedded Sanity Studio at /studio.
 *
 * The static export produces a single /studio/index.html and the Studio
 * handles its own routing in the browser. For deep links such as
 * /studio/structure/blogPost to survive a refresh on cPanel, add the
 * /studio rewrite to public_html/.htaccess (see docs/sanity-connection.md).
 */
import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";

export const dynamic = "force-static";
export { metadata, viewport } from "next-sanity/studio";

export function generateStaticParams() {
  return [{ tool: [""] }];
}

export default function StudioPage() {
  return <NextStudio config={config} />;
}
