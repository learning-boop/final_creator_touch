import { HAIR, S } from "./blog-style";

/** "Get in touch" strip at the bottom of every article. */
export default function BlogPostCta() {
  return (
    <section style={S(`padding:80px 28px;background:#0C0D10;border-top:${HAIR}`)}>
      <div style={S("max-width:720px;margin:0 auto;text-align:center;display:flex;flex-direction:column;align-items:center;gap:24px")}>
        <h2 style={S("margin:0;font-size:clamp(24px,3.5vw,40px);font-weight:500;letter-spacing:-0.04em")}>
          Want results like these for your business?
        </h2>
        <p style={S("margin:0;font-size:16px;line-height:1.6;color:rgba(244,243,241,0.5);max-width:400px")}>
          Free consultation, honest advice, no obligation.
        </p>
        <a
          href="/contact"
          style={S("display:inline-flex;align-items:center;gap:12px;padding:18px 32px;background:#FF3D8F;border-radius:100px;font-size:14px;font-weight:500;letter-spacing:-0.02em;color:#08090A;text-decoration:none")}
        >
          Get in touch &rarr;
        </a>
      </div>
    </section>
  );
}
