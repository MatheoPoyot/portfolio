import { ImageResponse } from "next/og";

export const dynamic = "force-static";

// Aperçu des liens partagés (LinkedIn, messageries) : généré au build, aux couleurs du site.
export const alt = "Mathéo Poyot, développeur web full stack. L'IA écrit vite, je fais en sorte que ce soit juste.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#000", color: "#fff" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, color: "rgba(255,255,255,0.6)" }}>
        <div style={{ width: 16, height: 16, borderRadius: 8, background: "#00FF77" }} />
        disponible · cdi / cdd · 2027
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -3 }}>Mathéo Poyot</div>
        <div style={{ fontSize: 44, color: "rgba(255,255,255,0.6)" }}>Développeur web full stack · Troyes</div>
        <div style={{ display: "flex", fontSize: 40 }}>
          L&apos;IA écrit vite, je fais en sorte que ce soit&nbsp;<span style={{ color: "#00FF77" }}>juste.</span>
        </div>
      </div>
      <div style={{ fontSize: 28, color: "#00FF77" }}>matheopoyot.fr</div>
    </div>,
    size,
  );
}
