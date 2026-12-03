import type { Metadata } from "next";
import { getLatestPostCards } from "@/lib/sanity-queries";
import BlogGrid from "./_components/BlogGrid";
import { HAIR, MONO, PAGE, S, SERIF } from "./_components/blog-style";

export const metadata: Metadata = {
  title: "Blog — Creators Touch Global",
  description:
    "Practical insights on branding, web design, SEO, digital marketing and automation for Indian small businesses. Written by the Creators Touch team.",
  alternates: { canonical: "https://creatorstouchglobal.com/blog" },
  keywords: ["digital marketing blog", "web design tips", "SEO guide india", "branding advice small business", "creators touch blog"],
  openGraph: {
    title: "Blog — Creators Touch Global",
    description: "Practical insights on branding, web design, SEO, digital marketing and automation for Indian small businesses.",
    url: "https://creatorstouchglobal.com/blog",
    siteName: "Creators Touch Global",
    type: "website",
    images: [{ url: "https://creatorstouchglobal.com/assets/images/logo/creator-touch.png", width: 512, height: 512, alt: "Creators Touch Global" }],
  },
  twitter: {
    card: "summary",
    title: "Blog — Creators Touch Global",
    description: "Practical insights on branding, web design, SEO and digital marketing for Indian small businesses.",
  },
};

export default async function BlogPage() {
  // Built into the HTML (for Google and first paint); BlogGrid then refreshes it live from Sanity.
  const posts = await getLatestPostCards(500);

  return (
    <div style={S(PAGE)}>

      {/* Hero */}
      <section style={S("padding:96px 28px 72px;border-bottom:" + HAIR)}>
        <div style={S("max-width:1100px;margin:0 auto")}>
          <p style={S(`${MONO};font-size:10px;letter-spacing:0.22em;text-transform:uppercase;color:rgba(244,243,241,0.35);margin:0 0 28px`)}>
            Insights &amp; Inspires
          </p>
          <h1 style={S("margin:0 0 28px;font-size:clamp(42px,7vw,96px);font-weight:500;line-height:0.94;letter-spacing:-0.05em")}>
            Blog
          </h1>
          <p style={S(`${SERIF};font-size:clamp(18px,2.2vw,26px);line-height:1.5;color:rgba(244,243,241,0.65);max-width:560px;margin:0`)}>
            Practical ideas that help your business grow &mdash; no jargon, no fluff.
          </p>
        </div>
      </section>

      {/* Post grid */}
      <div style={S("max-width:1100px;margin:0 auto;padding:72px 28px")}>
        <BlogGrid initialPosts={posts} />
      </div>

      {/* CTA strip */}
      <section style={S(`padding:80px 28px;background:#0C0D10;border-top:${HAIR}`)}>
        <div style={S("max-width:960px;margin:0 auto;display:flex;justify-content:space-between;align-items:center;gap:40px;flex-wrap:wrap")}>
          <div>
            <h2 style={S("margin:0 0 14px;font-size:clamp(24px,3.5vw,44px);font-weight:500;letter-spacing:-0.04em")}>
              Ready to grow your business?
            </h2>
            <p style={S("margin:0;font-size:16px;line-height:1.6;color:rgba(244,243,241,0.5);max-width:400px")}>
              Free consultation, honest advice, no obligation.
            </p>
          </div>
          <a
            href="/contact"
            style={S("display:inline-flex;align-items:center;gap:12px;padding:18px 32px;background:#FF3D8F;border-radius:100px;font-size:14px;font-weight:500;letter-spacing:-0.02em;color:#08090A;text-decoration:none")}
          >
            Get in touch &rarr;
          </a>
        </div>
      </section>

      <style>{`
        @media(max-width:760px){
          .blog-grid{grid-template-columns:1fr !important;gap:20px !important}
        }
        .blog-card:hover{border-color:rgba(244,243,241,0.22) !important;transform:translateY(-3px)}
      `}</style>
    </div>
  );
}
