"use client";

import { useEffect, useState } from "react";
import { blogHref, fetchLivePosts, formatBlogDate, type BlogPostCard } from "@/lib/blog";
import { MONO, S } from "./blog-style";

/**
 * Blog card grid. Starts with the posts baked in at build time (so Google and
 * first paint see real content), then replaces them with the live list from
 * Sanity every time the page is opened.
 */
export default function BlogGrid({ initialPosts }: { initialPosts: BlogPostCard[] }) {
  const [posts, setPosts] = useState(initialPosts);
  const [builtSlugs] = useState(() => initialPosts.map((p) => p.slug));

  useEffect(() => {
    let alive = true;
    fetchLivePosts().then((live) => {
      if (alive && live) setPosts(live);
    });
    return () => {
      alive = false;
    };
  }, []);

  if (posts.length === 0) {
    return (
      <p style={S("margin:0;font-size:16px;line-height:1.6;color:rgba(244,243,241,0.5)")}>
        New articles are on their way. Check back soon.
      </p>
    );
  }

  return (
    <div style={S("display:grid;grid-template-columns:repeat(3,1fr);gap:28px")} className="blog-grid">
      {posts.map((post) => (
        <a
          key={post.slug}
          href={blogHref(post.slug, builtSlugs)}
          style={S("display:flex;flex-direction:column;border:1px solid rgba(244,243,241,0.09);border-radius:20px;overflow:hidden;background:#0E0F12;text-decoration:none;color:#F4F3F1;transition:border-color .3s ease,transform .3s ease")}
          className="blog-card"
        >
          {/* Cover image */}
          <div style={S("aspect-ratio:16/9;position:relative;overflow:hidden")}>
            {post.coverImage && <img src={post.coverImage} alt={post.title} loading="lazy" style={S("width:100%;height:100%;object-fit:cover;display:block")} />}
            <span style={{ ...S("position:absolute;top:14px;left:14px;font-size:11px;font-weight:500;letter-spacing:0.08em;text-transform:uppercase;padding:6px 16px;border-radius:100px;border:1px solid;backdrop-filter:blur(8px)"), color: post.coverColor ?? undefined, borderColor: (post.coverColor ?? "") + "55", background: (post.coverColor ?? "") + "18" }}>{post.category}</span>
          </div>

          {/* Content */}
          <div style={S("display:flex;flex-direction:column;gap:14px;padding:24px;flex:1")}>
            <div style={S("display:flex;align-items:center;gap:10px")}>
              <span style={S(`${MONO};font-size:9px;letter-spacing:0.14em;text-transform:uppercase;color:rgba(244,243,241,0.35)`)}>{formatBlogDate(post.publishedAt)}</span>
              {post.readTime && <span style={S("width:2px;height:2px;border-radius:50%;background:rgba(244,243,241,0.22)")} />}
              {post.readTime && <span style={S(`${MONO};font-size:9px;letter-spacing:0.14em;text-transform:uppercase;color:rgba(244,243,241,0.35)`)}>{post.readTime} read</span>}
            </div>
            <h2 style={S("margin:0;font-size:clamp(15px,1.5vw,18px);font-weight:400;line-height:1.35;letter-spacing:-0.02em")}>{post.title}</h2>
            <p style={S("margin:0;font-size:13px;line-height:1.65;color:rgba(244,243,241,0.5)")}>{post.excerpt}</p>
            <div style={S("margin-top:auto;padding-top:16px;border-top:1px solid rgba(244,243,241,0.07);display:flex;align-items:center;gap:8px")}>
              <span style={{ ...S(`${MONO};font-size:9px;letter-spacing:0.14em;text-transform:uppercase`), color: post.coverColor ?? undefined }}>Read article</span>
              <span style={{ color: post.coverColor ?? undefined }}>&rarr;</span>
            </div>
          </div>
        </a>
      ))}
    </div>
  );
}
