import { ImageResponse } from "next/og";
import { PROJETS } from "@/content/projets";

export const dynamic = "force-static";

// Aperçu de chaque étude de cas, dans la couleur du projet.
export const alt = "Étude de cas d'un projet de Mathéo Poyot";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return PROJETS.filter((p) => p.etude).map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PROJETS.find((x) => x.slug === slug)!;
  const accroche = p.seo?.titre.split(" : ")[1] ?? p.cadre;
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: p.couleurs.fond, color: p.couleurs.texte }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28 }}>
        <span>{p.annee}</span>
        <span>{p.cadre}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ fontSize: 120, fontWeight: 700, letterSpacing: -4 }}>{p.titre}</div>
        <div style={{ fontSize: 44 }}>{accroche}</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28 }}>
        <span>{p.stack.join(" · ")}</span>
        <span>Mathéo Poyot · matheopoyot.fr</span>
      </div>
    </div>,
    size,
  );
}
