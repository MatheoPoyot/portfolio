import type { MetadataRoute } from "next";
import { PROJETS } from "@/content/projets";
import { SITE } from "@/content/seo";

export const dynamic = "force-static";

// Pas de lastModified : une date qui change à chaque build ne dit rien de vrai aux moteurs.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE}/` },
    ...PROJETS.filter((p) => p.etude).map((p) => ({ url: `${SITE}/projets/${p.slug}/` })),
    { url: `${SITE}/cv/` },
  ];
}
