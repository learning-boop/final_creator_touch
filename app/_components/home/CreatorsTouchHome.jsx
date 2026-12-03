"use client";
// Creators Touch Global — homepage (Tailwind conversion)
import { useEffect, useState, useRef } from "react";
import "../css/home.css";
import { initHomeFX } from "./home-fx";
import ServicesSection from "../services/ServicesSection";
import gsap from "gsap";
import { fetchLivePosts, toInsightCard } from "@/lib/blog";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HERO_HEADLINES = [
  "We Build Your Website. We Help Your Business Grow.",
];

// Repeated Tailwind class patterns
const EYE = "font-mono m-0 text-[11px] tracking-[0.16em] uppercase text-ct-fg/42";
const LABEL = "font-mono text-[10px] tracking-[0.16em] uppercase text-ct-fg/42";
const LABEL_SM = "font-mono text-[9px] tracking-[0.16em] uppercase text-ct-fg/35";
const SEC = "relative z-[1] px-[18px] py-[72px] md:px-7 md:py-28 border-b border-ct-fg/10 bg-[rgba(8,9,10,0.78)]";
const BODY = "m-0 text-[17px] leading-[1.75] text-ct-fg/60";
const H2 = "m-0 font-normal leading-[1.1] tracking-[-0.04em]";

const SERVICES = [
  { number: "01", title: "Strategy", description: "Before we touch a pixel, we understand your market, your competitors, and the one positioning angle that makes you the obvious choice.", bullets: ["Research", "Competitor teardown", "Growth plan"] },
  { number: "02", title: "Branding", description: "Logos anyone can copy. Identity no one can. We build brand systems that hold their shape across every surface — from a business card to a billboard.", bullets: ["Logo", "Brand system", "Brand voice"] },
  { number: "03", title: "Content", description: "Words that sell. Visuals that stop the scroll. Motion that makes people feel something. Content created with the algorithm and the human in mind.", bullets: ["Copywriting", "Visual design", "Motion"] },
  { number: "04", title: "Website Design", description: "We have designed websites for hospitals, malls, universities and jewellers — and every single one was built to convert, not just to impress.", bullets: ["UI/UX", "User research", "Prototype"] },
  { number: "05", title: "Development", description: "Fast. Accessible. Maintainable. We build in Next.js, Shopify, and WordPress — code that loads in under 2 seconds and your team can actually manage.", bullets: ["Next.js / Shopify", "CMS setup", "Performance"] }
];

const CLIENTS = [
  ["Trust Hospital", "Trust-Hospital-dark-theme-HQ.png"],
  ["Anjaneya Jewellery", "Anjaneya-Jewellery-dark-theme-HQ.png"],
  ["Change NGO", "CHANGE-NGO-dark-theme-HQ.png"],
  ["Dr. Matla", "Dr-Matla-dark-theme-HQ.png"],
  ["St. Paul's School VJA", "St-Pauls-School-dark-theme-HQ.png"],
  ["Meditron CDC", "Meditron-dark-theme-HQ.png"],
  ["Kensley Aesthetics", "Kensley-Aesthetics-dark-theme-HQ.png"],
  ["PRP Treatment", "PRP-Treatment-dark-theme-HQ.png"],
  ["Aptos Newcastle", "Aptos-Newcastle-dark-theme-HQ.png"],
  ["Fillers Skin", "Fillers-Skin-dark-theme-HQ.png"],
  ["Aesthetic Icon", "Aesthetic-Icon-dark-theme-HQ.png"],
  ["Botox Newcastle", "Botox-Newcastle-dark-theme-HQ.png"],
  ["Jobyatra India", "Jobyatra-India-dark-theme-HQ.png"],
  ["Aayush Hospitals", "Aayush-Hospitals-dark-theme-HQ.webp"],
  ["Kpetz", "Kpetz-dark-theme-HQ.png"],
  ["Mitra Hospitals", "Mitra-Hospitals-dark-theme-HQ.png"],
].map(([name, f]) => ({ name, logo: "/assets/images/clients/" + f }));

const PROJECTS = [
  {
    title: "Amrutha Raagalaya", category: "Education · Music Academy", year: "2026", tag: "Web + Brand",
    desc: "A Carnatic music academy in Guntur teaching every age group — a warm, tradition-rooted website that showcases classes and programs and turns visitors into enquiries.",
    img: "/assets/images/projects/amrutha-raagalaya/screen-1.png",
    url: "https://www.armusic.art"
  },
  {
    title: "Jobyatra India", category: "Recruitment · Job Portal", year: "2025", tag: "Web + Platform",
    desc: "India's flagship online job mela platform — connecting job seekers with recruiters through hiring campaigns, profile screening, and interview scheduling at scale.",
    img: "/assets/images/projects/jobyatra-india/screen-1.png",
    url: "https://jobyatraindia.com"
  },
  {
    title: "Aayush Hospitals", category: "Healthcare · Multi-speciality", year: "2025", tag: "Web + SEO",
    desc: "A leading multi-speciality healthcare network in Vijayawada and Eluru — delivering advanced medical expertise with seamless appointment booking and patient care.",
    img: "/assets/images/projects/aayush-hospitals/screen-1.png",
    url: "https://www.aayushhospitals.com"
  },
  {
    title: "K-Petz", category: "Pet Care · Veterinary", year: "2025", tag: "Web + Brand",
    desc: "A trainer-run pet care platform in Vijayawada offering veterinary services, grooming, training, boarding and adoption support — built to earn pet owners' trust.",
    img: "/assets/images/projects/kpetz/screen-1.png",
    url: "https://www.kpetz.com"
  },
  {
    title: "Mitra Hospitals", category: "Healthcare · Multi-speciality", year: "2025", tag: "Web + SEO",
    desc: "A multi-speciality hospital website showcasing expert doctors, advanced facilities, and seamless patient booking — designed to build confidence and drive appointments.",
    img: "/assets/images/projects/mitra-hospitals/screen-1.png",
    url: "https://www.mithrahospitals.com"
  },
  {
    title: "Thread Lift", category: "Aesthetics · Thread Treatments", year: "2025", tag: "Web + Brand",
    desc: "A premium thread lift clinic website with expert treatment guides, before/after galleries, and a seamless consultation booking flow — built to convert high-intent visitors.",
    img: "/assets/images/projects/threadlift/screen-1.png",
    url: "https://threadlift.uk"
  },
  {
    title: "Rugby Medical Aesthetics", category: "Aesthetics · Medical Clinic", year: "2025", tag: "Web + UX",
    desc: "A medically led aesthetics clinic website delivering personalised consultations and natural-looking results — designed for trust, discretion, and easy booking.",
    img: "/assets/images/projects/rma/screen-1.png",
    url: "https://rugbymedicalaesthetics.co.uk"
  },
  {
    title: "Meditron CDC", category: "Healthcare · Paediatric Therapy", year: "2025", tag: "Web + SEO",
    desc: "A specialist child development centre website covering speech, occupational and physiotherapy services — designed to build trust with families and drive appointment bookings.",
    img: "/assets/images/projects/meditron-cdc/screen-1.png",
    url: "https://meditroncdc.com", caseStudy: "/work/meditron-cdc"
  },
  {
    title: "Fillers Skin", category: "Aesthetics · Dermal Fillers", year: "2025", tag: "Brand + Web",
    desc: "A refined private aesthetics website for bespoke filler treatments — delivering surgical precision and absolute discretion through an editorial, luxury design.",
    img: "/assets/images/projects/fillers-skin/screen-1.png",
    url: "https://fillers.skin"
  },
  {
    title: "PRP Treatment", category: "Aesthetics · Skin Rejuvenation", year: "2025", tag: "Web + Brand",
    desc: "A specialist PRP facial rejuvenation website helping patients restore radiant skin — with treatment guides, results gallery, and consultation booking.",
    img: "/assets/images/projects/prp-treatment/screen-1.png",
    url: "https://prp.skin"
  },
  {
    title: "Aptos UK", category: "Aesthetics · Thread Lifting", year: "2025", tag: "Web + UX",
    desc: "An advanced non-surgical facial lifting website showcasing Aptos Excellence technology — built to educate, build confidence, and drive consultations.",
    img: "/assets/images/projects/aptos-uk/screen-1.png",
    url: "https://aptosuk.com"
  },
  {
    title: "Botox Newcastle", category: "Aesthetics · Anti-wrinkle", year: "2025", tag: "Brand + Web",
    desc: "A doctor-led Botox clinic website for Jesmond, Newcastle — refined, natural results communicated through clean design and a frictionless booking experience.",
    img: "/assets/images/projects/botox/screen-1.png",
    url: "https://botoxuk.com"
  },
  {
    title: "Buttock Lift", category: "Aesthetics · Body Contouring", year: "2025", tag: "Web + Brand",
    desc: "A doctor-led non-surgical buttock enhancement website — subtle, natural results with collagen-stimulating treatments, designed to build trust and drive bookings.",
    img: "/assets/images/projects/buttock-lift/screen-1.png",
    url: "https://buttocklift.uk"
  },
];

const INDUSTRIES = [
  { num: "01", title: "E-commerce & Retail", tags: "Conversion funnels", img: "/assets/images/industries/ecommerce-retail.png" },
  { num: "02", title: "Real Estate", tags: "Property portals", img: "/assets/images/industries/real-estate.png" },
  { num: "03", title: "Education & EdTech", tags: "Course platforms", img: "/assets/images/industries/education.png" },
  { num: "04", title: "Healthcare", tags: "Patient portals", img: "/assets/images/industries/healthcare.png" },
  { num: "05", title: "Food & Beverage", tags: "Online ordering", img: "/assets/images/industries/food-beverage.png" },
  { num: "06", title: "Jewellery & Luxury", tags: "Lookbooks", img: "/assets/images/industries/jewellery-luxury.png" },
];

const FALLBACK_REVIEWS = [
  { name: "Sudheer Kumar", company: "AP Yellow Pages", initials: "SK", text: "There is no company that can beat Creators Touch. Thanks to their talent, our site has taken off in the search engines like a rocket." },
  { name: "Karthika", company: "APGEA", initials: "KA", text: "Highly innovative in their work. They have the best team on board, bubbling with talent. I would highly recommend their services." },
  { name: "Sanjana", company: "Anu Hospitals", initials: "SA", text: "Very sharp, high-quality team. The project management was fantastic — specific timelines for all the bits and pieces. They design and build in a nice, elegant way." },
  { name: "Ramya Vamsi", company: "Herbals", initials: "RV", text: "Great quality work and on-time delivery. Reasonable cost, outstanding customer support, and quick, easy changes to my website." },
  { name: "Vijay Reddy", company: "MVR Mall", initials: "VR", text: "The team completely transformed our digital presence. Our website now reflects the premium experience we deliver in-store — and footfall has measurably improved." },
  { name: "Priya Nair", company: "KL University", initials: "PN", text: "Outstanding work on our admissions portal. They understood our requirements perfectly and delivered well ahead of schedule." },
  { name: "Arun Sharma", company: "Cream Stone", initials: "AS", text: "Our franchise marketing kits and website redesign were handled brilliantly. We saw a measurable uptick in online orders within the first month." },
  { name: "Deepa Rao", company: "Durga Ghree", initials: "DR", text: "Creative, reliable and always on brand. Creators Touch helped us modernise our identity while keeping our heritage intact." },
];

const IMG1 = "/assets/images/sections/team-collaboration.png";
const IMG3 = "/assets/images/sections/creative-review.png";
const IMG7 = "/assets/images/sections/growth-strategy.png";
const IMG9 = "/assets/images/sections/consultation.png";

const SERVICE_GROUPS = [
  { num: "01", title: "Get more customers", color: "#FF3D8F", desc: "Show up where your customers are already looking — and give them a strong reason to choose you over everyone else.", items: ["Google Search Ads", "Meta & Instagram Ads", "SEO", "Landing Pages"] },
  { num: "02", title: "Build a better website", color: "#29A8DC", desc: "A website that works for your business around the clock — fast, clear, and built to turn visitors into real enquiries.", items: ["Website Design", "Website Development", "Mobile Optimisation", "Speed & Performance"] },
  { num: "03", title: "Build a stronger brand", color: "#cc0066", desc: "Your brand is the first impression you never get to redo. We make sure it earns the trust it deserves.", items: ["Logo & Identity", "Brand Guidelines", "Copywriting", "Social Media Visuals"] },
];

const MARQ = ["Brand strategy", "Websites", "Performance marketing", "AI workflows", "Content studio"];

const CERTIFICATES = [
  { src: "/assets/images/certificates/clutch-top-digital-marketing-company.png", alt: "Clutch — Top Digital Marketing Company" },
  { src: "/assets/images/certificates/goodfirms-top-digital-agency.png", alt: "GoodFirms — Top Digital Agency" },
  { src: "/assets/images/certificates/designrush-top-creative-digital-agency.png", alt: "DesignRush — Top Creative & Digital Agency" },
  { src: "/assets/images/certificates/itfirms-top-web-development-company.png", alt: "ITFirms — Top Web Development Company" },
  { src: "/assets/images/certificates/topfirms-top-digital-solutions-provider.png", alt: "TopFirms — Top Digital Solutions Provider" },
  { src: "/assets/images/certificates/google-certified-partner.png", alt: "Google Certified Partner" },
  { src: "/assets/images/certificates/meta-business-partner.png", alt: "Meta Business Partner" },
  { src: "/assets/images/certificates/hubspot-solutions-partner.png", alt: "HubSpot Solutions Partner" },
  { src: "/assets/images/certificates/aws-select-consulting-partner.png", alt: "AWS Select Consulting Partner" },
  { src: "/assets/images/certificates/shopify-partner.png", alt: "Shopify Partner" },
];

const INSIGHTS = [
  { cat: "Branding", title: "Why Your Business Needs a Brand, Not Just a Logo", excerpt: "A logo is a mark. A brand is the feeling people get when they hear your name. Here's why the difference matters for your bottom line.", date: "Aug 2026", read: "4 min", color: "#FF3D8F", cover: "/assets/images/blog-cover-images/01-brand-not-just-logo.png" },
  { cat: "Digital", title: "5 Signs Your Website Is Costing You Customers", excerpt: "Most business owners don't realise their website is quietly turning people away. Here are the five most common culprits — and how to fix them.", date: "Jul 2026", read: "5 min", color: "#29A8DC", cover: "/assets/images/blog-cover-images/02-website-costing-customers.png" },
  { cat: "Automation", title: "WhatsApp Automation: The Secret Weapon for Local Businesses", excerpt: "Customers who message you expect a fast reply. Automated responses can follow up, qualify and convert leads while you sleep.", date: "Jul 2026", read: "3 min", color: "#25D366", cover: "/assets/images/blog-cover-images/03-whatsapp-automation-local-business.png" },
  { cat: "Marketing", title: "SEO vs. Paid Ads: What's Right for Your Business?", excerpt: "Both work. But they work differently. Understanding the tradeoff is the first step to spending your marketing budget wisely.", date: "Jun 2026", read: "6 min", color: "#cc0066", cover: "/assets/images/blog-cover-images/04-seo-vs-paid-ads.png" },
  { cat: "Analytics", title: "How to Measure If Your Digital Marketing Is Working", excerpt: "Likes and visits don't pay the bills. Here's what to actually track to know if your marketing spend is earning its keep.", date: "Jun 2026", read: "5 min", color: "#c9a227", cover: "/assets/images/blog-cover-images/05-measure-digital-marketing.png" },
  { cat: "Design", title: "The Real Cost of a Badly Designed Website", excerpt: "Bad design isn't just ugly — it actively costs you customers, rankings and credibility. Here's what to look for and how to fix it.", date: "May 2026", read: "4 min", color: "#96BF48", cover: "/assets/images/blog-cover-images/06-cost-of-bad-website-design.png" },
];



function Star5({ size = 13 }) {
  return <span className="text-ct-star tracking-[3px] leading-none" style={{ fontSize: size }}>★★★★★</span>;
}

function ReviewCard({ r, hidden }) {
  return (
    <div aria-hidden={hidden || undefined}
      className="flex-none w-[85vw] max-w-[340px] md:w-[400px] md:max-w-none flex flex-col gap-4 bg-ct-card border border-ct-fg/10 rounded-[18px] p-[22px] md:p-[26px]">
      <div className="flex justify-between items-center">
        <Star5 />
        <span className={LABEL_SM}>GOOGLE</span>
      </div>
      <p className="m-0 text-sm md:text-[15px] leading-[1.6] text-ct-fg/72">&ldquo;{r.text}&rdquo;</p>
      <div className="flex items-center gap-3 mt-auto">
        {r.photo ? (
          <img src={r.photo} alt={r.name} referrerPolicy="no-referrer" className="w-[38px] h-[38px] rounded-full object-cover" />
        ) : (
          <span className="w-[38px] h-[38px] rounded-full bg-[linear-gradient(135deg,rgba(204,0,102,0.4),rgba(9,119,168,0.4))] inline-flex items-center justify-center text-xs font-semibold tracking-[0.02em]">{r.initials}</span>
        )}
        <span className="flex flex-col gap-0.5">
          <span className="text-sm font-medium tracking-[-0.01em]">{r.name}</span>
          <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-ct-fg/42">{r.company}</span>
        </span>
      </div>
    </div>
  );
}

function MarqueeRow() {
  return (
    <div data-m-marq="1" className="flex items-center gap-10 pr-10 font-serif text-[34px] tracking-[-0.01em] text-ct-fg/72 whitespace-nowrap">
      {MARQ.map((w, i) => (
        <span key={w} className="contents">
          <span className={i % 2 ? "italic" : ""}>{w}</span>
          <span style={{ color: i % 2 ? "#0977a8" : "#cc0066" }}>✦</span>
        </span>
      ))}
    </div>
  );
}

const SVC_IMGS = [
  "/assets/images/sections/brand-strategy.png",
  "/assets/images/sections/team-collaboration.png",
  "/assets/images/sections/creative-review.png",
  "/assets/images/sections/consultation.png",
  "/assets/images/sections/client-meeting.png",
];
const SVC_COLORS = ["#FF3D8F", "#29A8DC", "#cc0066", "#96BF48", "#25D366"];
const SVC_GROUP_IMGS = [
  "/assets/images/sections/creative-review.png",
  "/assets/images/sections/consultation.png",
  "/assets/images/sections/team-collaboration.png",
  "/assets/images/sections/ecommerce-packaging.png",
  "/assets/images/sections/whatsapp-automation.png",
];

function ContactForm() {
  const NEEDS = ["Website", "Marketing", "SEO", "Branding", "E-commerce", "Automation"];
  const [fields, setFields] = useState({ name: "", phone: "", email: "", needs: [], message: "" });
  const [status, setStatus] = useState("idle");

  const toggleNeed = need => setFields(f => ({
    ...f,
    needs: f.needs.includes(need) ? f.needs.filter(n => n !== need) : [...f.needs, need],
  }));

  const handle = async e => {
    e.preventDefault();
    setStatus("sending");
    const needsStr = fields.needs.join(", ");
    try {
      // 1. Send email via EmailJS
      const emailjs = await import("@emailjs/browser");
      const { EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY } = await import("@/lib/emailjs");
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        from_name: fields.name,
        from_email: fields.email,
        phone: fields.phone || "Not provided",
        needs: needsStr || "Not specified",
        message: fields.message || "No message",
      }, EMAILJS_PUBLIC_KEY);

      // 2. Save to Sanity via /api/contact.php (the write token stays on the server)
      const { saveContactSubmission } = await import("@/lib/save-contact");
      await saveContactSubmission({
        name: fields.name.trim(),
        email: fields.email.trim().toLowerCase(),
        phone: fields.phone.trim() || null,
        needs: fields.needs,
        message: fields.message.trim() || null,
      });

      setStatus("sent");
    } catch (err) {
      console.error("Contact form error:", err);
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="py-12">
        <p className="font-serif italic font-normal text-[clamp(24px,3vw,40px)] m-0 mb-3 text-ct-fg">We&rsquo;ll be in touch soon.</p>
        <p className="m-0 text-[15px] leading-[1.6] text-ct-fg/50">Thanks for reaching out. We usually respond within one business day.</p>
      </div>
    );
  }

  const inputCls = "ct-input w-full bg-ct-fg/4 border border-ct-fg/14 rounded-[10px] px-4 py-3.5 text-ct-fg font-sans text-[15px] tracking-[-0.02em] outline-none placeholder:text-ct-fg/22 focus:border-ct-fg/38 transition-[border-color] duration-200";

  return (
    <form onSubmit={handle} className="flex flex-col gap-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="ct-name" className={LABEL}>Name</label>
          <input id="ct-name" name="name" type="text" required className={inputCls}
            value={fields.name} onChange={e => setFields(f => ({ ...f, name: e.target.value }))}
            placeholder="Your name" />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="ct-phone" className={LABEL}>Phone / WhatsApp</label>
          <input id="ct-phone" name="phone" type="tel" className={inputCls}
            value={fields.phone} onChange={e => setFields(f => ({ ...f, phone: e.target.value }))}
            placeholder="+91 98859 33339" />
        </div>
        <div className="col-span-full flex flex-col gap-2">
          <label htmlFor="ct-email" className={LABEL}>Email</label>
          <input id="ct-email" name="email" type="email" required className={inputCls}
            value={fields.email} onChange={e => setFields(f => ({ ...f, email: e.target.value }))}
            placeholder="hello@yourbusiness.com" />
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <span className={LABEL}>What do you need help with?</span>
        <div className="flex flex-wrap gap-2">
          {NEEDS.map(need => (
            <button key={need} type="button" onClick={() => toggleNeed(need)}
              className={`px-[18px] py-2 rounded-full font-sans text-[13px] tracking-[-0.01em] cursor-pointer transition-[background,color,border-color] duration-200 border ${
                fields.needs.includes(need)
                  ? "bg-ct-pink text-ct-bg border-ct-pink"
                  : "bg-transparent text-ct-fg/62 border-ct-fg/18"
              }`}>
              {need}
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="ct-msg" className={LABEL}>Tell us about your business</label>
        <textarea id="ct-msg" name="message" rows={4} className={`${inputCls} resize-y min-h-[120px]`}
          value={fields.message} onChange={e => setFields(f => ({ ...f, message: e.target.value }))}
          placeholder="You don't need to know the marketing terminology. Just tell us about your business and what you'd like to improve." />
      </div>
      <div className="flex items-center gap-3.5 flex-wrap">
        <button type="submit" disabled={status === "sending"}
          className="inline-flex items-center gap-2.5 px-[26px] py-[15px] bg-ct-fg text-ct-bg border-none rounded-full text-[15px] font-medium tracking-[-0.02em] cursor-pointer font-sans transition-[background,color] duration-[250ms] hover:bg-ct-pink hover:text-ct-bg disabled:opacity-50 disabled:cursor-not-allowed w-full md:w-auto justify-center md:justify-start">
          {status === "sending" ? "Sending\u2026" : "Book a Free Consultation"}
          <span className="font-mono text-[13px]">&#8594;</span>
        </button>
        <a href="https://wa.me/919885933339" target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-[22px] py-[15px] border border-ct-green/32 rounded-full text-sm tracking-[-0.01em] text-ct-green/85 font-sans">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
          Chat on WhatsApp
        </a>
        {status === "error" && <span className="text-[13px] text-ct-pink">Something went wrong &mdash; email hello@creatorstouchglobal.com</span>}
      </div>
      <p className="font-mono m-0 text-[10px] tracking-[0.12em] uppercase text-ct-fg/28">We usually respond within one business day.</p>
    </form>
  );
}

const NO_BUILT_SLUGS = [];

export default function CreatorsTouchHome({ visualReview = false, insights, builtBlogSlugs = NO_BUILT_SLUGS } = {}) {
  // Blog cards: built from Sanity in app/page.tsx, then refreshed live on every visit.
  // The static INSIGHTS list is only a last-resort fallback.
  const [liveInsights, setLiveInsights] = useState(null);
  useEffect(() => {
    let alive = true;
    fetchLivePosts(6).then((posts) => {
      if (alive && posts && posts.length) setLiveInsights(posts.map((p) => toInsightCard(p, builtBlogSlugs)));
    });
    return () => { alive = false; };
  }, [builtBlogSlugs]);
  const insightCards = liveInsights || (insights && insights.length ? insights : INSIGHTS);
  useEffect(() => initHomeFX({ logoSrc: "/assets/images/logo/creator-touch.png", disableLogo: visualReview }), [visualReview]);

  // Work section stacking card animation (same as services)
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      document.querySelectorAll(".work-stack-group").forEach((group) => {
        const cards = gsap.utils.toArray(".work-stack-card", group);
        cards.forEach((card, index) => {
          const nextCard = cards[index + 1];
          if (!nextCard) return;
          gsap.fromTo(card,
            { scale: 1, filter: "brightness(1)", y: 0 },
            {
              scale: 0.95,
              filter: "brightness(0.4)",
              y: -10,
              scrollTrigger: {
                trigger: nextCard,
                start: "top 80%",
                end: "top 30%",
                scrub: 1,
              },
            }
          );
        });
      });
    });
    return () => ctx.revert();
  }, []);

  const mobCtaRef = useRef(null);
  useEffect(() => {
    const onScroll = () => {
      const sy = window.scrollY;
      if (mobCtaRef.current) {
        mobCtaRef.current.classList.toggle("ct-show", sy > window.innerHeight * 0.6);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ── Typing animation for hero headlines ──
  const [heroText, setHeroText] = useState("");
  const [heroIdx, setHeroIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showAllWork, setShowAllWork] = useState(false);
  const [reviews, setReviews] = useState(FALLBACK_REVIEWS);
  const [reviewMeta, setReviewMeta] = useState({ rating: 4.9, total: 365 });

  useEffect(() => {
    fetch("/api/reviews")
      .then(r => r.json())
      .then(data => {
        if (data.reviews && data.reviews.length > 0) {
          const mapped = data.reviews.map(r => ({
            name: r.author_name,
            company: r.relative_time_description || "",
            initials: r.author_name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase(),
            text: r.text,
            rating: r.rating,
            photo: r.profile_photo_url || "",
          }));
          setReviews(mapped);
          setReviewMeta({ rating: data.rating, total: data.total });
        }
      })
      .catch(() => {});
  }, []);
  useEffect(() => {
    const headline = HERO_HEADLINES[heroIdx];
    let timeout;
    if (!isDeleting) {
      if (heroText.length < headline.length) {
        timeout = setTimeout(() => setHeroText(headline.slice(0, heroText.length + 1)), 50);
      } else if (HERO_HEADLINES.length > 1) {
        // Only cycle when there is more than one headline; a single headline types once and stays.
        timeout = setTimeout(() => setIsDeleting(true), 2000);
      }
    } else {
      if (heroText.length > 0) {
        timeout = setTimeout(() => setHeroText(heroText.slice(0, -1)), 30);
      } else {
        setIsDeleting(false);
        setHeroIdx((heroIdx + 1) % HERO_HEADLINES.length);
      }
    }
    return () => clearTimeout(timeout);
  }, [heroText, isDeleting, heroIdx]);

  return (
    <div className="ct-root bg-ct-bg text-ct-fg font-sans font-normal tracking-[-0.02em] min-[851px]:overflow-x-clip cursor-default">
      {/* Film grain overlay */}
      <div aria-hidden="true" className="ct-grain" />

      {/* Sticky mobile CTA — appears after scrolling past hero */}
      <div ref={mobCtaRef} className="ct-mob-cta">
        <a href="/contact" className="flex items-center justify-between px-6 py-[17px] bg-[linear-gradient(90deg,#FF3D8F_0%,#b44bdf_50%,#29A8DC_100%)] rounded-full shadow-[0_14px_44px_rgba(255,61,143,0.42),0_2px_0_rgba(255,255,255,0.08)_inset] transition-[opacity,transform] duration-200 active:opacity-[0.88] active:scale-[0.97]">
          <span className="text-base font-medium tracking-[-0.02em] text-white">Start a project</span>
          <span className="w-9 h-9 rounded-full bg-white/20 inline-flex items-center justify-center text-[15px] text-white shrink-0">→</span>
        </a>
      </div>


      {/* ── HERO ── */}
      <section id="top" className="relative z-[1] flex flex-col justify-between min-h-svh md:min-h-[92vh] px-[18px] pt-7 pb-[22px] md:px-7 md:pt-[72px] md:pb-7 gap-6 md:gap-0 border-b border-ct-fg/10">
        <div className="flex justify-between items-start gap-4 md:gap-8">
          <p className="ct-bounce-wrap font-mono m-0 text-[9px] md:text-[11px] tracking-[0.14em] md:tracking-[0.16em] uppercase text-ct-fg/50 max-w-none md:max-w-[220px] leading-[1.5] md:leading-[1.6]">
            {[..."Digital studio"].map((ch, i) => (
              <span key={i} className="ct-bounce-char" style={{ animationDelay: `${i * 22}ms` }}>{ch === " " ? "\u00A0" : ch}</span>
            ))}
            <br />
            {[..."Vijayawada · India"].map((ch, i) => (
              <span key={`b${i}`} className="ct-bounce-char" style={{ animationDelay: `${(14 + i) * 22}ms` }}>{ch === " " ? "\u00A0" : ch}</span>
            ))}
          </p>
          <p className="font-mono m-0 text-[9px] md:text-[11px] tracking-[0.14em] md:tracking-[0.16em] uppercase text-ct-fg/50 text-right leading-[1.5] md:leading-[1.6]">Website Development<br />E-Commerce Development<br />Digital Marketing<br />AI Development<br />Branding &amp; Identity<br />SEO &amp; Performance<br />Content Production<br />Est. 2008</p>
        </div>
        <h1 data-hero-title="1" className="mt-4 md:mt-14 max-w-full md:max-w-[50%] text-[clamp(38px,11.5vw,64px)] md:text-[clamp(40px,7.8vw,128px)] font-medium md:font-medium leading-[1.05] tracking-[-0.055em] text-balance will-change-transform [text-shadow:0_2px_20px_rgba(8,9,10,0.7),0_0_60px_rgba(8,9,10,0.5)] md:[text-shadow:none] min-h-[3.2em]">
          <span data-px-hl="1">{heroText}</span>
          <span className="ct-type-cursor" aria-hidden="true">|</span>
        </h1>
        <div data-reveal="1" className="grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-5 md:gap-10 mt-8 md:mt-[72px] pt-5 md:pt-[26px] border-t border-ct-fg/10">
          <div className="flex flex-wrap gap-4 gap-x-6 md:gap-12">
            {[["20", "+ yrs", "Building brands", "20+ yrs"], ["2000", "+", "Clients said yes", "2000+"], ["5", "", "Core disciplines", "05", "2"]].map(([n, suf, lab, txt, pad]) => (
              <div key={lab} className="flex flex-col gap-[7px]">
                <span data-count={n} data-suffix={suf || undefined} data-pad={pad} className="text-[22px] md:text-[26px] font-medium tracking-[-0.04em] leading-none">{txt}</span>
                <span className="font-mono text-[9px] md:text-[10px] tracking-[0.16em] uppercase text-ct-fg/42">{lab}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-col items-start gap-5 md:gap-6 max-w-full md:max-w-[480px] justify-self-start md:justify-self-end">
            <p className="m-0 text-[15px] md:text-[17px] leading-[1.55] md:leading-[1.5] text-ct-fg/70">From creating your website to promoting your business on <span className="text-ct-fg">Google, Facebook and Instagram</span>, we help you reach more customers and generate more sales enquiries.</p>
            <a href="/contact" className="inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[linear-gradient(90deg,#FF3D8F_0%,#b44bdf_50%,#29A8DC_100%)] shadow-[0_14px_44px_rgba(255,61,143,0.35)] text-white text-[15px] md:text-base font-medium tracking-[-0.02em] transition-[transform,opacity] duration-200 hover:-translate-y-0.5 active:scale-[0.97]">
              Get a Free Consultation
              <span className="w-9 h-9 rounded-full bg-white/20 inline-flex items-center justify-center text-[15px] shrink-0" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2.5 mt-8 self-start">
          <div className="w-px h-9 bg-[linear-gradient(to_bottom,rgba(244,243,241,0),rgba(244,243,241,0.4))] animate-[ct-pulse_2s_ease-in-out_infinite]" />
          <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-ct-fg/35">Scroll</span>
        </div>
      </section>

      {/* ── Disciplines icon strip ── */}
      <div className="relative z-[1] px-[18px] py-10 md:px-7 border-b border-ct-fg/10 bg-[rgba(8,9,10,0.78)]">
        <div data-stagger="1" className="grid grid-cols-2 md:grid-cols-4 gap-2.5 md:gap-5">
          {[
            { img: "/assets/images/disciplines/development.png", label: "Websites & Online Stores", sub: "We build websites and online stores that help customers contact you or buy your products." },
            { img: "/assets/images/disciplines/seo-marketing.png", label: "Google & Social Media Marketing", sub: "Reach more customers through Google, Facebook and Instagram." },
            { img: "/assets/images/disciplines/branding-content.png", label: "Branding & Creative Design", sub: "We create logos, posters and videos that help people recognise your business." },
            { img: "/assets/images/disciplines/strategy-ai.png", label: "Business Growth & AI", sub: "Save time with smart tools that help manage customer enquiries and daily work." },
          ].map(d => (
            <div key={d.label} className="group/disc flex flex-col md:flex-row items-center md:items-center gap-2.5 md:gap-[18px] p-[18px] md:p-[24px_22px] border border-ct-fg/8 rounded-2xl bg-ct-card text-center md:text-left transition-[border-color,transform] duration-300 hover:border-ct-fg/22 hover:-translate-y-1">
              <img src={d.img} alt={d.label} loading="lazy" className="w-11 h-11 md:w-14 md:h-14 object-contain block shrink-0 drop-shadow-[0_6px_18px_rgba(0,0,0,0.4)] transition-transform duration-[350ms] [transition-timing-function:cubic-bezier(.22,1,.36,1)] group-hover/disc:scale-[1.08]" />
              <div className="flex flex-col gap-1 min-w-0">
                <h3 className="m-0 text-[13px] md:text-[15px] font-medium tracking-[-0.02em]">{d.label}</h3>
                <p className="m-0 text-[11px] md:text-xs leading-[1.5] text-ct-fg/55">{d.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── 01 THE STUDIO ── */}
      <section id="studio" className={SEC}>
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.05fr] gap-8 md:gap-20 items-center">
          <div className="flex flex-col gap-9">
            <p data-reveal="1" className={EYE}>01 &mdash; Our story</p>
            <h2 data-reveal="1" className={`${H2} text-[clamp(34px,4vw,60px)]`}>
              20 years building businesses people{" "}
              <em className="font-serif italic font-normal text-ct-pink">trust.</em>
            </h2>
            <p data-reveal="1" className={`${BODY} max-w-[480px]`}>
              We started in Vijayawada in 2008. Since then we have designed and built for hospitals, schools, jewellers, malls, restaurants and real-estate developers across India, the UK, UAE, Singapore and the USA.
            </p>
            <p data-reveal="1" data-reveal-delay="80" className={`${BODY} max-w-[480px]`}>
              One team &mdash; strategy, design, marketing and technology all under one roof. No handoffs. No gaps. No intent lost between departments.
            </p>
            <div data-reveal="1" data-reveal-delay="160" className="flex flex-wrap gap-4 gap-x-6 md:gap-10 pt-8 border-t border-ct-fg/14">
              {[["20+", "Years of experience"], ["2000+", "Clients across 5 countries"], ["5", "Core disciplines"]].map(([n, l]) => (
                <div key={l} className="flex flex-col gap-1.5">
                  <span className="text-[28px] md:text-[38px] font-medium tracking-[-0.04em] leading-none">{n}</span>
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-ct-fg/40 leading-[1.5]">{l}</span>
                </div>
              ))}
            </div>
            <div data-reveal="1" data-reveal-delay="220" className="inline-flex items-center gap-2.5 px-4 py-2.5 border border-ct-blue/22 rounded-full bg-ct-blue/6 self-start">
              <span className="w-1.5 h-1.5 rounded-full bg-ct-blue shrink-0 animate-[ct-pulse_2.4s_ease-in-out_infinite]" />
              <span className="font-mono text-[9px] tracking-[0.18em] uppercase text-ct-blue/90">India &middot; UK &middot; UAE &middot; Singapore &middot; USA</span>
            </div>
          </div>
          <div data-reveal="1" className="relative rounded-3xl overflow-hidden">
            <img src={IMG1} alt="Creators Touch team collaborating on a project" loading="lazy"
              className="w-full block object-cover aspect-[4/5]" />
            <div className="absolute bottom-0 left-0 right-0 px-8 py-7 bg-[linear-gradient(to_top,rgba(8,9,10,0.9)_0%,transparent_100%)]">
              <p className="m-0 text-sm leading-[1.65] text-ct-fg/80 max-w-[340px]">&ldquo;Before we design a single page, we understand your business, your customers, and what they need to hear to say yes.&rdquo;</p>
            </div>
          </div>
        </div>
        <div data-reveal="1" className="mt-20 pt-10 border-t border-ct-fg/14">
          <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-ct-fg/30 m-0 mb-7">Trusted by</p>
          <div className="group/marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] [-webkit-mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] max-md:mx-[-18px]">
            <div className="flex items-center gap-8 md:gap-14 w-max animate-[ct-marquee_28s_linear_infinite] group-hover/marquee:[animation-play-state:paused]">
              {[...CLIENTS, ...CLIENTS].map((c, i) => (
                <img key={`${c.name}-${i}`} src={c.logo} alt={c.name} title={c.name} loading="lazy" draggable="false"
                  className="h-9 md:h-[52px] w-auto max-w-[120px] md:max-w-[180px] object-contain opacity-85 shrink-0 transition-[opacity,transform] duration-300 select-none pointer-events-none" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 02 SERVICES ── */}
      <ServicesSection />

      {/* ── 03 SELECTED WORK ── */}
      <section id="work" className={SEC}>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-[18px] md:gap-8 mb-9 md:mb-[52px]">
          <div data-reveal="1" className="flex flex-col gap-[18px]">
            <p className={EYE}>03 &mdash; Selected work</p>
            <h2 className="m-0 text-[clamp(36px,5.5vw,80px)] font-medium leading-[0.95] tracking-[-0.05em]">
              Work that<br /><em className="font-serif italic font-normal text-ct-pink">proves it.</em>
            </h2>
          </div>
          <p data-reveal="1" data-reveal-delay="120" className="m-0 text-[15px] leading-[1.65] text-ct-fg/50 max-w-full md:max-w-[260px] text-left md:text-right">
            Every project here solved a real problem for a real business.
          </p>
        </div>

        {/* Video showreel */}
        <div data-reveal="1" className="relative rounded-[20px] overflow-hidden mb-12 aspect-video">
          <video src="/assets/videos/work-showreel.mp4" autoPlay loop muted playsInline
            className="w-full h-full object-cover block" />
          <div className="absolute inset-0 bg-[rgba(8,9,10,0.45)]" />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(8,9,10,0.75)_0%,transparent_40%)] flex items-end p-10">
            <p className="font-mono m-0 text-[11px] tracking-[0.18em] uppercase text-ct-fg/65">Aesthetics &middot; Healthcare &middot; Thread Lifting &middot; Dermal Fillers &middot; Body Contouring &middot; Skin Rejuvenation</p>
          </div>
        </div>

        {/* Stacking project cards */}
        <div className="work-stack-group relative">
          {PROJECTS.map((p, index) => (
            <a
              key={p.title}
              href={p.caseStudy || p.url}
              target={p.caseStudy ? "_self" : "_blank"}
              rel={p.caseStudy ? undefined : "noopener noreferrer"}
              className={`work-stack-card static min-[851px]:sticky overflow-hidden rounded-[20px] min-[851px]:rounded-[32px] bg-[#0C0D10] shadow-[0_24px_80px_rgba(0,0,0,0.45)] origin-top will-change-[transform,filter] border border-ct-fg/8 mb-6 min-[851px]:mb-[300px] block no-underline text-ct-fg cursor-pointer ${index >= 2 && !showAllWork ? "hidden min-[851px]:block" : ""}`}
              style={{ top: `${80 + index * 16}px`, zIndex: index + 1 }}
              data-cursor-text={p.caseStudy ? "Case study" : "View"}
            >
              <div className="relative p-7 min-[851px]:p-[clamp(32px,5vw,64px)] flex flex-col min-[851px]:flex-row gap-5 min-[851px]:gap-10">
                <div className="flex flex-col gap-5 min-[851px]:gap-7 flex-1 min-w-0">
                  <div className="flex items-center gap-3.5 flex-wrap">
                    <span className="font-mono text-[10px] tracking-[0.16em] uppercase px-3.5 py-[5px] border border-ct-fg/14 rounded-full text-ct-fg/50">{p.category}</span>
                    <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-ct-fg/28">{p.year}</span>
                  </div>
                  <h3 className="m-0 text-[34px] min-[541px]:text-[clamp(32px,4vw,64px)] leading-[0.95] tracking-[-0.04em] font-medium text-ct-pink">{p.title}</h3>
                  <p className="max-w-[680px] m-0 text-ct-fg/60 text-[15px] min-[541px]:text-base leading-[1.65] font-serif italic">{p.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.tag.split(" + ").map(s => (
                      <span key={s} className="font-mono text-[9px] tracking-[0.12em] uppercase px-3.5 py-1.5 rounded-full border border-ct-pink/30 text-ct-pink bg-ct-fg/3">{s}</span>
                    ))}
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-ct-fg/45 mt-1">{p.caseStudy ? "View case study" : "View live site"} &rarr;</span>
                </div>
                <div className="shrink-0 flex items-center justify-center min-[851px]:w-[280px] min-[1024px]:w-[340px]">
                  <div className="rounded-2xl overflow-hidden aspect-[4/3] w-full bg-ct-card">
                    <img src={p.img} alt={p.title} loading="lazy" className="w-full h-full object-cover object-top block" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-[3px] opacity-60 bg-ct-pink" />
              </div>
            </a>
          ))}
        </div>

        {/* Load More — mobile only */}
        {PROJECTS.length > 2 && (
          <button
            onClick={() => setShowAllWork(v => !v)}
            className="mt-4 mx-auto flex items-center gap-2 px-6 py-3 border border-ct-fg/16 rounded-full font-mono text-[11px] tracking-[0.14em] uppercase text-ct-fg/60 bg-transparent cursor-pointer transition-[border-color,color] duration-200 hover:border-ct-fg/40 hover:text-ct-fg min-[851px]:hidden"
          >
            {showAllWork ? "Show less" : `Load more (${PROJECTS.length - 2})`}
            <span className={`inline-block transition-transform duration-300 ${showAllWork ? "rotate-180" : ""}`}>&#8595;</span>
          </button>
        )}
      </section>

      {/* ── Certificates marquee ── */}
      <section className="relative z-[1] border-b border-ct-fg/10 bg-[rgba(8,9,10,0.78)] py-14 md:py-20 overflow-hidden">
        <div className="flex flex-col items-center gap-6 mb-10 px-[18px] md:px-7">
          <p className={EYE}>Trusted &amp; Recognised</p>
          <h2 className="m-0 text-center text-[clamp(24px,4vw,40px)] font-medium leading-[1.1] tracking-[-0.04em]">
            Certified by the platforms<br /><em className="font-serif italic font-normal text-ct-fg/50">that matter.</em>
          </h2>
        </div>
        <div className="ct-cert-marquee">
          <div className="ct-cert-track">
            {[...CERTIFICATES, ...CERTIFICATES].map((c, i) => (
              <img key={i} src={c.src} alt={c.alt} loading="lazy" className="h-[140px] md:h-[180px] w-auto shrink-0 object-contain" />
            ))}
          </div>
        </div>
      </section>

      {/* ── 04 INDUSTRIES ── */}
      <section id="industries" className={SEC}>
        <div className="flex flex-col gap-[52px]">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 md:gap-8 flex-wrap">
            <div className="flex flex-col gap-[18px]">
              <p data-reveal="1" className={EYE}>04 &mdash; Industries</p>
              <h2 data-reveal="1" className="m-0 text-[clamp(32px,4.5vw,68px)] font-medium leading-[0.96] tracking-[-0.05em]">
                Explore the industries<br /><em className="font-serif italic font-normal text-ct-fg/50">we understand.</em>
              </h2>
            </div>
            <p data-reveal="1" className="m-0 text-[15px] leading-[1.65] text-ct-fg/50 max-w-full md:max-w-[300px] text-left md:text-right">
              From hospital reception desks to jewellery counters &mdash; if it&rsquo;s a real business, we have probably built for it.
            </p>
          </div>
          <div data-reveal="1" className="grid grid-cols-2 md:grid-cols-3 gap-px rounded-3xl overflow-hidden bg-ct-fg/6">
            {INDUSTRIES.map(ind => (
              <div key={ind.num} className="group/ind relative flex flex-col justify-end aspect-[4/3] md:aspect-[3/2] cursor-pointer overflow-hidden">
                <img src={ind.img} alt={ind.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover block transition-transform duration-500 [transition-timing-function:cubic-bezier(.22,1,.36,1)] group-hover/ind:scale-[1.06]" />
                <div className="absolute inset-0 bg-ct-bg/40 transition-[background] duration-300 group-hover/ind:bg-ct-bg/70 group-hover/ind:backdrop-blur-[6px]" />
                <div className="relative z-[1] p-[clamp(12px,2vw,20px)] translate-y-1 md:translate-y-2 opacity-80 md:opacity-0 transition-[opacity,transform] duration-300 group-hover/ind:opacity-100 group-hover/ind:translate-y-0">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-ct-fg/60 block mb-1">{ind.num}</span>
                  <span className="text-[clamp(13px,1.4vw,18px)] font-medium tracking-[-0.02em] text-ct-fg leading-[1.2] block">{ind.title}</span>
                  <span className="text-[clamp(10px,1vw,13px)] text-ct-fg/50 block mt-[3px]">{ind.tags}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GROWTH PROGRESS ── */}
      <section id="growth" className={`${SEC} border-b-ct-fg/10`}>
        <div className="flex flex-col gap-[72px]">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 md:gap-8 flex-wrap">
            <div className="flex flex-col gap-[18px]">
              <p data-reveal="1" className={EYE}>Our Growth Progress</p>
              <h2 data-reveal="1" className="m-0 text-[clamp(32px,4.5vw,68px)] font-medium leading-[0.96] tracking-[-0.05em]">
                From brief<br /><em className="font-serif italic font-normal text-ct-pink">to breakthrough.</em>
              </h2>
            </div>
            <p data-reveal="1" className="m-0 text-[15px] leading-[1.65] text-ct-fg/50 max-w-[280px] text-left md:text-right">
              A five-step process that takes you from first conversation to measurable, lasting growth.
            </p>
          </div>

          {/* Steps with animated connecting line */}
          <div data-growth-wrap="1" className="relative">
            <div className="ct-growth-line-wrap hidden md:block absolute top-7 left-[calc(10%+4px)] right-[calc(10%+4px)] h-px bg-ct-fg/8 overflow-hidden" aria-hidden="true">
              <div className="ct-growth-line h-full bg-[linear-gradient(90deg,#FF3D8F,#29A8DC)] origin-left scale-x-0 transition-transform duration-[1800ms] [transition-timing-function:cubic-bezier(.22,1,.36,1)]" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-4">
              {[
                { n: "01", title: "Discover", sub: "Understand your market", desc: "We dig into your business, your competitors and your customers before touching a single pixel.", color: "#FF3D8F" },
                { n: "02", title: "Strategise", sub: "Plan the approach", desc: "Goals, budget, channels and timeline — all agreed in writing before any creative work begins.", color: "#cc0066" },
                { n: "03", title: "Create", sub: "Build the work", desc: "Design, content and development done by one team. No handoffs. No gaps. No intent lost between departments.", color: "#29A8DC" },
                { n: "04", title: "Launch", sub: "Go live with confidence", desc: "Tested, refined and released. Your brand enters the market ready for real customers.", color: "#0977a8" },
                { n: "05", title: "Grow", sub: "Optimise and scale", desc: "We track what works, improve what doesn't and keep pushing until the numbers give us a reason to go further.", color: "#96BF48" },
              ].map((step, i) => (
                <div key={step.n} data-growth-step="1" className="ct-growth-step flex flex-row md:flex-col items-start md:items-stretch gap-4 md:gap-5"
                  style={{ animationDelay: `${i * 160}ms` }}>
                  <div className="flex justify-start md:justify-center mb-0 md:mb-2">
                    <div className="relative w-11 h-11 md:w-14 md:h-14">
                      <div className="w-full h-full rounded-full bg-ct-card border border-ct-fg/14 flex items-center justify-center">
                        <span className="font-mono text-[11px] tracking-[0.14em] text-ct-fg/55">{step.n}</span>
                      </div>
                      <div className="ct-gstep-ring absolute rounded-full opacity-0 scale-[0.7] transition-[opacity,transform] duration-500 [transition-timing-function:cubic-bezier(.22,1,.36,1)]"
                        style={{ inset: -4, border: `2px solid ${step.color}` }} />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="m-0 text-[clamp(16px,1.8vw,22px)] font-normal tracking-[-0.03em]" style={{ color: step.color }}>{step.title}</h3>
                    <p className="font-mono m-0 text-[9px] tracking-[0.14em] uppercase text-ct-fg/35">{step.sub}</p>
                    <p className="m-0 text-[13px] leading-[1.65] text-ct-fg/50 mt-1">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Keyword marquee strip */}
          <div className="overflow-hidden py-5 border-t border-ct-fg/7 border-b border-b-ct-fg/7">
            <div className="flex w-max animate-[ct-marquee_38s_linear_infinite]">
              {[1, 2].map(k => (
                <div key={k} className="flex items-center gap-7 pr-7 font-mono text-[10px] tracking-[0.16em] uppercase text-ct-fg/32 whitespace-nowrap">
                  {["Brand strategy", "Customer insights", "Positioning", "Value proposition", "Brand identity", "Performance marketing", "Rebranding", "Omnichannel", "Social ads", "Technical SEO", "KPI tracking"].map((t, i) => (
                    <span key={t} className="contents">
                      <span>{t}</span>
                      <span style={{ color: i % 2 ? "#0977a8" : "#cc0066" }}>✦</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 07 TESTIMONIALS ── */}
      <section id="reviews" className={`${SEC} max-md:px-[18px]`}>
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-7 md:gap-16 items-start mb-8 md:mb-16">
          <div data-reveal="1" className="relative rounded-3xl overflow-hidden">
            <img src={IMG7} alt="Small business owners who trust Creators Touch" loading="lazy"
              className="w-full h-auto block" />
          </div>
          <div className="flex flex-col gap-7">
            <p data-reveal="1" className={EYE}>05 &mdash; What clients say</p>
            <h2 data-reveal="1" className="m-0 text-[clamp(32px,4vw,58px)] font-medium leading-none tracking-[-0.05em]">
              People like you<br /><em className="font-serif italic font-normal text-ct-pink">trusted us.</em>
            </h2>
            <p data-reveal="1" className="m-0 text-base leading-[1.7] text-ct-fg/55 max-w-[380px]">
              Nothing we say about our own work is worth as much as what a client says about how it changed theirs.
            </p>
            <div data-reveal="1" className="flex flex-col gap-4">
              <a
                href="https://g.page/r/CWUyBbJbuKjRAQ/review"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 px-6 py-5 bg-ct-card rounded-[14px] border border-ct-fg/8 no-underline hover:border-ct-fg/20 transition-colors"
              >
                <svg width="32" height="32" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[clamp(24px,3vw,32px)] font-medium tracking-[-0.03em] text-ct-fg">{reviewMeta.rating}</span>
                    <Star5 size={16} />
                  </div>
                  <p className="font-mono m-0 mt-[3px] text-[11px] tracking-[0.12em] uppercase text-ct-fg/42">{reviewMeta.total} Google Reviews</p>
                </div>
                <span className="ml-auto font-mono text-[10px] tracking-[0.14em] uppercase text-ct-fg/35">View all &rarr;</span>
              </a>
              <div className="rounded-[14px] overflow-hidden border border-ct-fg/8">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3825.4!2d80.62557!3d16.50617!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35eff9482d944b%3A0xd1a8b232056532659!2sCreators%20Touch%20Global!5e0!3m2!1sen!2sin!4v1695000000000!5m2!1sen!2sin"
                  width="100%"
                  height="180"
                  style={{ border: 0, borderRadius: 14 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Creators Touch Global on Google Maps"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="overflow-hidden mx-[-18px] md:mx-[-28px]">
          <div data-rev-track="1" className="flex gap-5 w-max animate-[ct-marquee_80s_linear_infinite]">
            {reviews.map(r => <ReviewCard key={r.name} r={r} />)}
            {reviews.map(r => <ReviewCard key={r.name + "-dup"} r={r} hidden />)}
          </div>
        </div>
      </section>

      
      {/* ── INSIGHTS & INSPIRES ── */}
      <section id="insights" className={`${SEC} border-b-ct-fg/10`}>
        <div className="flex flex-col gap-[52px]">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 md:gap-8 flex-wrap">
            <div className="flex flex-col gap-[18px]">
              <p data-reveal="1" className={EYE}>Insights &amp; Inspires</p>
              <h2 data-reveal="1" className="m-0 text-[clamp(32px,4.5vw,68px)] font-medium leading-[0.96] tracking-[-0.05em]">
                Ideas that move<br /><em className="font-serif italic font-normal text-ct-pink">your business.</em>
              </h2>
            </div>
            <a href="/blog" data-reveal="1"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-ct-fg/18 rounded-full font-mono text-[10px] tracking-[0.14em] uppercase text-ct-fg/55 self-end">
              All articles <span>→</span>
            </a>
          </div>
          <div data-stagger="1" className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {insightCards.map(ins => (
              <a key={ins.href || ins.title} href={ins.href || "/blog"}
                className="flex flex-col no-underline text-inherit border border-ct-fg/9 rounded-[20px] overflow-hidden bg-ct-card cursor-pointer transition-[transform,box-shadow] duration-[350ms] [transition-timing-function:cubic-bezier(.22,1,.36,1)] hover:-translate-y-2 hover:shadow-[0_28px_72px_rgba(0,0,0,0.6)]">
                {/* Cover image */}
                <div className="aspect-video relative overflow-hidden">
                  {ins.cover && <img src={ins.cover} alt={ins.title} loading="lazy" className="w-full h-full object-cover block" />}
                  <span className="absolute top-3.5 left-3.5 text-[11px] font-medium tracking-[0.08em] uppercase px-4 py-1.5 rounded-full border backdrop-blur-[8px]" style={{ color: ins.color, borderColor: ins.color + "55", background: ins.color + "18" }}>{ins.cat}</span>
                </div>
                <div className="flex flex-col gap-3.5 p-6 flex-1">
                  <div className="flex items-center gap-2.5">
                    <span className={LABEL_SM}>{ins.date}</span>
                    {ins.read && <span className="w-0.5 h-0.5 rounded-full bg-ct-fg/22" />}
                    {ins.read && <span className={LABEL_SM}>{ins.read} read</span>}
                  </div>
                  <h3 className="m-0 text-[clamp(15px,1.5vw,18px)] font-normal leading-[1.35] tracking-[-0.02em]">{ins.title}</h3>
                  <p className="m-0 text-[13px] leading-[1.65] text-ct-fg/50">{ins.excerpt}</p>
                  <div className="mt-auto pt-4 border-t border-ct-fg/7 flex items-center gap-2">
                    <span className="font-mono text-[9px] tracking-[0.14em] uppercase" style={{ color: ins.color }}>Read article</span>
                    <span style={{ color: ins.color }}>→</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── 08 TECHNOLOGY STACK ── */}
      <section id="tech-stack" className={`${SEC} border-b-ct-fg/10 relative`}>
        <div className="flex flex-col gap-[52px]">
          <div className="flex flex-col items-center text-center gap-6">
            <p data-reveal="1" className={EYE}>06 &mdash; Technology</p>
            <h2 data-reveal="1" className="m-0 text-[clamp(36px,5vw,72px)] font-medium leading-[1] tracking-[-0.04em]">
              Technology <em className="font-serif italic font-normal text-ct-pink">Stack</em>
            </h2>
            <div data-reveal="1" className="w-full max-w-[780px] rounded-[20px] px-6 py-5 md:px-10 md:py-6" style={{ background: "linear-gradient(135deg, rgba(180,230,240,0.12), rgba(120,200,220,0.08))" }}>
              <p className="m-0 text-[15px] md:text-[17px] leading-[1.7] text-ct-fg/65">
                Our engineers apprehend your business requirements and help you choose the right technology for your solution.
              </p>
            </div>
          </div>

          <div data-stagger="1" className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            {[
              { cat: "Frontend", items: [
                { name: "JavaScript (ES6+)", img: "javascript.png" },
                { name: "TypeScript", img: "typescript.png" },
                { name: "React.js", img: "react.png" },
                { name: "Next.js", img: "nextjs.png" },
                { name: "RxJS", img: "rxjs.png" },
                { name: "Tailwind CSS", img: "tailwind.png" },
              ]},
              { cat: "Backend", items: [
                { name: "Node.js", img: "nodejs.png" },
                { name: "Express.js", img: "expressjs.png" },
                { name: "Hapi.js", img: "hapijs.png" },
              ]},
              { cat: "Database & Infrastructure", items: [
                { name: "PostgreSQL", img: "postgresql.png" },
                { name: "Redis", img: "redis.png" },
                { name: "Git", img: "git.png" },
                { name: "CI/CD", img: "cicd.png" },
                { name: "Microservices", img: "microservices.png" },
              ]},
              { cat: "Platforms & Design", items: [
                { name: "Webflow", img: "webflow.png" },
                { name: "Shopify", img: "shopify.png" },
                { name: "Figma", img: "figma.png" },
                { name: "Blender", img: "blender.png" },
              ]},
            ].map(group => (
              <div key={group.cat} className="flex flex-col gap-5">
                <div className="flex flex-col gap-2 border-b border-ct-fg/14 pb-3">
                  <h3 className="m-0 text-[clamp(18px,2vw,24px)] font-medium tracking-[-0.02em]">{group.cat}</h3>
                </div>
                <div className="grid grid-cols-3 gap-5">
                  {group.items.map(tech => (
                    <div key={tech.name} className="flex flex-col items-center gap-3 group cursor-default">
                      <div className="w-[72px] h-[72px] rounded-[16px] border border-ct-fg/10 flex items-center justify-center bg-ct-fg/[0.03] transition-[border-color,background] duration-300 group-hover:border-ct-fg/25 group-hover:bg-ct-fg/[0.06]">
                        <img src={"/assets/images/tech/" + tech.img} alt={tech.name} className="w-9 h-9 object-contain" />
                      </div>
                      <span className="font-mono text-[10px] md:text-[11px] tracking-[0.04em] text-ct-fg/55 text-center leading-[1.3]">{tech.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 09 CONTACT ── */}
      <section id="contact" className="relative z-[1] px-[18px] py-[72px] md:px-7 md:pt-28 md:pb-24 bg-[rgba(8,9,10,0.78)]">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.1fr] gap-10 md:gap-20 items-start">
          <div className="flex flex-col gap-10">
            <div>
              <p data-reveal="1" className={EYE}>07 &mdash; Let&rsquo;s talk</p>
              <h2 data-reveal="1" className={`${H2} mt-[18px] mb-5 text-[clamp(30px,3.6vw,54px)]`}>
                Tell us where you want<br />
                <em className="font-serif italic font-normal text-ct-pink">your business to go.</em>
              </h2>
              <p data-reveal="1" className="m-0 text-base leading-[1.75] text-ct-fg/55 max-w-[420px]">
                You don&rsquo;t need to know the marketing terminology. Tell us about your business and what you want to improve. We&rsquo;ll help you figure out the next step.
              </p>
            </div>
            <div data-reveal="1" className="relative rounded-[20px] overflow-hidden">
              <img src={IMG9} alt="A friendly consultation meeting at Creators Touch" loading="lazy"
                className="w-full block object-cover aspect-[4/3]" />
            </div>
            <div data-reveal="1" className="flex flex-col">
              {[
                ["Call or WhatsApp", "+91 98859 33339", "tel:+919885933339"],
                ["Email us", "hello@creatorstouchglobal.com", "mailto:hello@creatorstouchglobal.com"],
                ["Find us", "Vijayawada, Andhra Pradesh", null],
              ].map(([lab, val, href]) => (
                <div key={lab} className="flex flex-col gap-[5px] py-[18px] border-b border-ct-fg/14">
                  <span className={LABEL}>{lab}</span>
                  {href
                    ? <a href={href} className="text-lg font-normal tracking-[-0.025em] text-ct-fg">{val}</a>
                    : <span className="text-lg font-normal tracking-[-0.025em] text-ct-fg/70">{val}</span>}
                </div>
              ))}
            </div>
          </div>
          <div data-reveal="1">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
