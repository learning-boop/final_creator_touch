"use client";
import CreatorsTouchHome from "./CreatorsTouchHome";
import BrandLogoScene from "./BrandLogoScene";
import "../css/review-layout.css";

// All wording and content come directly from the supplied homepage.
/** @param {{ insights?: Array<Record<string, any>>, builtBlogSlugs?: string[] }} props */
export default function CreativeSearchHome({ insights, builtBlogSlugs } = {}){
 return <div className="ct-review"><BrandLogoScene/><CreatorsTouchHome visualReview insights={insights} builtBlogSlugs={builtBlogSlugs} /></div>;
}
