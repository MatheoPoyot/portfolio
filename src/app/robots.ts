import type { MetadataRoute } from "next";
import { SITE } from "@/content/seo";

export const dynamic = "force-static";

// Tout est public : moteurs de recherche et assistants IA (recherche comme entraînement) sont les bienvenus.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE}/sitemap.xml` };
}
