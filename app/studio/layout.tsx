/**
 * The root layout (app/layout.tsx) already renders <html>/<body>, so this
 * layout must not render them again. Navbar and Footer hide themselves on
 * /studio, and this wrapper gives the Studio the full viewport.
 */
export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return <div style={{ position: "fixed", inset: 0, zIndex: 1000, background: "#fff" }}>{children}</div>;
}
