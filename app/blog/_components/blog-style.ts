import type { CSSProperties } from "react";

export const MONO = "font-family:'Geist Mono',monospace";
export const SERIF = "font-family:'Instrument Serif',Georgia,serif;font-style:italic;font-weight:400";
export const HAIR = "1px solid rgba(244,243,241,0.10)";
export const PAGE =
  "background:#08090A;color:#F4F3F1;font-family:Geist,Arial,sans-serif;min-height:100vh;overflow-x:hidden";

/** Turns a CSS string ("color:red;font-size:12px") into a React style object. */
export function S(css: string): CSSProperties {
  const o: Record<string, string> = {};
  css.split(";").forEach((d) => {
    const i = d.indexOf(":");
    if (i < 0) return;
    const k = d.slice(0, i).trim();
    const v = d.slice(i + 1).trim();
    if (k) o[k.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase())] = v;
  });
  return o as CSSProperties;
}
