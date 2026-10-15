"use client";
import CreatorsTouchHome from "./CreatorsTouchHome";
import BrandLogoScene from "./BrandLogoScene";
import "../css/review-layout.css";

// All wording and content come directly from the supplied homepage.
export default function CreativeSearchHome({ blogPosts }){
 return <div className="ct-review"><BrandLogoScene/><CreatorsTouchHome visualReview blogPosts={blogPosts} /></div>;
}
