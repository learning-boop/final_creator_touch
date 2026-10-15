import CreatorsTouchHome from "./_components/home/CreativeSearchHome";
import { getAllPublishedPosts } from "@/lib/sanity-queries";

export const metadata = {
  title: "Creators Touch Global — Web Design, Development & SEO, Vijayawada",
  description:
    "Creators Touch Global is a digital studio in Vijayawada, India. Since 2008: web design, development, ecommerce, SEO and online marketing for 2000+ brands across retail, education, automotive, media and government.",
  alternates: { canonical: "https://creatorstouchglobal.com" },
  openGraph: {
    title: "Creators Touch Global — Web Design, Development & SEO, Vijayawada",
    description:
      "Strategy, branding, content, web design and development under one roof since 2008. 2000+ brands across retail, education, healthcare, jewellery and government.",
    url: "https://creatorstouchglobal.com",
    siteName: "Creators Touch Global",
    type: "website",
    images: [{ url: "https://creatorstouchglobal.com/assets/images/logo/creator-touch.png", width: 512, height: 512, alt: "Creators Touch Global" }],
  },
  twitter: {
    card: "summary",
    title: "Creators Touch Global — Digital Studio, Vijayawada",
    description: "Strategy, branding, content, web design and development under one roof since 2008.",
    images: ["https://creatorstouchglobal.com/assets/images/logo/creator-touch.png"],
  },
};

export default async function Page() {
  const posts = await getAllPublishedPosts();
  const blogPosts = posts.slice(0, 6).map(p => ({
    slug: p.slug,
    cat: p.category,
    title: p.title,
    excerpt: p.excerpt,
    date: p.publishedAt ? new Date(p.publishedAt).toLocaleDateString("en-US", { month: "short", year: "numeric" }) : "",
    read: p.readTime || "4 min",
    cover: p.coverImage || "",
  }));
  return <CreatorsTouchHome blogPosts={blogPosts} />;
}
