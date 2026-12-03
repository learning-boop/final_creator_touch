"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { blogHref, fetchLivePost, formatBlogDate, type BlogNavItem, type BlogPost } from "@/lib/blog";
import { HAIR, MONO, S, SERIF } from "./blog-style";

type Props = {
  /** Slug from the URL, or null on /blog/view/ where it is read from ?slug= */
  slug: string | null;
  /** Content baked in at build time; null on /blog/view/. */
  initialPost: BlogPost | null;
  initialNav: BlogNavItem[];
  /** Slugs that have their own built page (everything else opens in /blog/view/). */
  builtSlugs: string[];
};

type Status = "ready" | "loading" | "missing" | "error";

/**
 * A blog article. Shows the built version first, then reloads it from Sanity
 * every time the page is opened, so edits in the Studio appear immediately.
 */
export default function BlogPostView({ slug, initialPost, initialNav, builtSlugs }: Props) {
  const [post, setPost] = useState(initialPost);
  const [nav, setNav] = useState(initialNav);
  const [status, setStatus] = useState<Status>(initialPost ? "ready" : "loading");

  useEffect(() => {
    const target = slug ?? new URLSearchParams(window.location.search).get("slug");
    // No slug in the URL behaves like an unknown post.
    const request = target ? fetchLivePost(target) : Promise.resolve({ post: null, nav: [] as BlogNavItem[] });
    let alive = true;
    request.then((live) => {
      if (!alive) return;
      if (!live) {
        // Endpoint unreachable: keep the built version if there is one.
        if (!initialPost) setStatus("error");
        return;
      }
      if (live.nav.length) setNav(live.nav);
      if (live.post) {
        setPost(live.post);
        setStatus("ready");
      } else {
        // Unpublished, or "Show on website" switched off since the last build.
        setPost(null);
        setStatus("missing");
      }
    });
    return () => {
      alive = false;
    };
  }, [slug, initialPost]);

  useEffect(() => {
    if (post) document.title = `${post.title} — Creators Touch Global`;
  }, [post]);

  if (status !== "ready" || !post) {
    const message =
      status === "loading"
        ? "Loading article…"
        : status === "error"
          ? "We couldn’t load this article right now. Please try again in a moment."
          : "This article isn’t available.";
    return (
      <section style={S("padding:120px 28px;border-bottom:" + HAIR)}>
        <div style={S("max-width:720px;margin:0 auto;display:flex;flex-direction:column;gap:24px")}>
          <p style={S(`${SERIF};font-size:clamp(20px,2.4vw,28px);line-height:1.5;color:rgba(244,243,241,0.65);margin:0`)}>
            {message}
          </p>
          {status !== "loading" && (
            <Link href="/blog" style={S(`${MONO};font-size:10px;letter-spacing:0.14em;text-transform:uppercase;color:#FF3D8F;text-decoration:none`)}>
              &larr; All articles
            </Link>
          )}
        </div>
      </section>
    );
  }

  const paragraphs = post.body ? post.body.split("\n\n").filter(Boolean) : [];
  const idx = nav.findIndex((p) => p.slug === post.slug);
  const prev = idx > 0 ? nav[idx - 1] : null;
  const next = idx >= 0 && idx < nav.length - 1 ? nav[idx + 1] : null;

  return (
    <>
      {/* Article hero */}
      <section style={S("padding:96px 28px 64px;border-bottom:" + HAIR)}>
        <div style={S("max-width:720px;margin:0 auto")}>
          <div style={S("display:flex;align-items:center;gap:14px;margin-bottom:32px;flex-wrap:wrap")}>
            <span style={{ ...S(`${MONO};font-size:10px;letter-spacing:0.16em;text-transform:uppercase;padding:5px 14px;border-radius:100px;border:1px solid`), color: post.coverColor, borderColor: post.coverColor + "44", background: post.coverColor + "12" }}>
              {post.category}
            </span>
            <span style={S(`${MONO};font-size:10px;letter-spacing:0.14em;text-transform:uppercase;color:rgba(244,243,241,0.35)`)}>
              {formatBlogDate(post.publishedAt)}
            </span>
            {post.readTime && <span style={S("width:2px;height:2px;border-radius:50%;background:rgba(244,243,241,0.22)")} />}
            {post.readTime && (
              <span style={S(`${MONO};font-size:10px;letter-spacing:0.14em;text-transform:uppercase;color:rgba(244,243,241,0.35)`)}>
                {post.readTime} read
              </span>
            )}
          </div>
          <h1 style={S("margin:0 0 28px;font-size:clamp(32px,5vw,56px);font-weight:500;line-height:1.08;letter-spacing:-0.04em")}>
            {post.title}
          </h1>
          <p style={S(`${SERIF};font-size:clamp(17px,2vw,22px);line-height:1.55;color:rgba(244,243,241,0.65);margin:0`)}>
            {post.excerpt}
          </p>
        </div>
      </section>

      {/* Cover image */}
      {post.coverImage && (
        <div style={S("max-width:720px;margin:0 auto;padding:40px 28px 0")}>
          <img src={post.coverImage} alt={post.title} style={S("width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:16px;display:block")} />
        </div>
      )}

      {/* Article body */}
      <article style={S("max-width:720px;margin:0 auto;padding:48px 28px")}>
        {paragraphs.map((para, i) => (
          <p key={i} style={S("margin:0 0 28px;font-size:17px;line-height:1.8;color:rgba(244,243,241,0.72);letter-spacing:-0.01em")}>
            {para}
          </p>
        ))}

        {/* Author */}
        <div style={S(`margin-top:64px;padding-top:32px;border-top:${HAIR};display:flex;align-items:center;gap:16px`)}>
          <img src="/assets/images/logo/creator-touch.png" alt="" style={S("width:40px;height:40px;border-radius:50%;background:#0E0F12")} />
          <div>
            <span style={S("font-size:14px;font-weight:500;letter-spacing:-0.02em;display:block")}>Creators Touch Team</span>
            <span style={S(`${MONO};font-size:9px;letter-spacing:0.16em;text-transform:uppercase;color:rgba(244,243,241,0.35)`)}>Vijayawada, India</span>
          </div>
        </div>
      </article>

      {/* Prev / Next navigation */}
      <div style={S("max-width:720px;margin:0 auto;padding:0 28px 72px;display:grid;grid-template-columns:1fr 1fr;gap:20px")}>
        {prev ? (
          <a href={blogHref(prev.slug, builtSlugs)} style={S(`display:flex;flex-direction:column;gap:8px;padding:24px;border:${HAIR};border-radius:14px;text-decoration:none;color:#F4F3F1;transition:border-color .3s ease`)} className="blog-nav-link">
            <span style={S(`${MONO};font-size:9px;letter-spacing:0.16em;text-transform:uppercase;color:rgba(244,243,241,0.35)`)}>
              &larr; Previous
            </span>
            <span style={S("font-size:14px;font-weight:400;letter-spacing:-0.02em;line-height:1.35")}>{prev.title}</span>
          </a>
        ) : <div />}
        {next ? (
          <a href={blogHref(next.slug, builtSlugs)} style={S(`display:flex;flex-direction:column;gap:8px;padding:24px;border:${HAIR};border-radius:14px;text-decoration:none;color:#F4F3F1;text-align:right;transition:border-color .3s ease`)} className="blog-nav-link">
            <span style={S(`${MONO};font-size:9px;letter-spacing:0.16em;text-transform:uppercase;color:rgba(244,243,241,0.35)`)}>
              Next &rarr;
            </span>
            <span style={S("font-size:14px;font-weight:400;letter-spacing:-0.02em;line-height:1.35")}>{next.title}</span>
          </a>
        ) : <div />}
      </div>

      <style>{`
        .blog-nav-link:hover{border-color:rgba(244,243,241,0.3) !important}
        @media(max-width:760px){
          .blog-nav-link span:last-child{font-size:13px !important}
        }
      `}</style>
    </>
  );
}
