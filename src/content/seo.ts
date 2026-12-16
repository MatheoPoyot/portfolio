import type { Metadata } from "next";
import { COMPETENCES, LIENS } from "@/components/accueil";

export const SITE = "https://matheopoyot.fr";
const NOM = "Mathéo Poyot";

/** Canonique + Open Graph d'une page : l'openGraph d'une page remplace celui du layout, on répète donc tout. */
export function metaPage(chemin: string, titre: string, description: string, image = "/opengraph-image"): Metadata {
  return {
    title: titre,
    description,
    alternates: { canonical: chemin },
    openGraph: { type: "website", locale: "fr_FR", siteName: NOM, url: chemin, title: titre, description, images: image },
    twitter: { card: "summary_large_image", title: titre, description, images: image },
  };
}

/** Qui je suis, pour Google et les IA : chaque fait est aussi écrit en clair sur la page d'accueil. */
export const PERSONNE = {
  "@type": "Person",
  "@id": `${SITE}/#personne`,
  name: NOM,
  url: `${SITE}/`,
  jobTitle: "Développeur web full stack",
  email: "mailto:contact@matheopoyot.fr",
  address: { "@type": "PostalAddress", addressLocality: "Troyes", addressCountry: "FR" },
  alumniOf: { "@type": "EducationalOrganization", name: "IUT de Troyes" },
  worksFor: { "@type": "Organization", name: "SDIS de la Marne" },
  knowsAbout: COMPETENCES.flatMap((c) => c.outils),
  sameAs: LIENS.filter((l) => l.href.startsWith("https://")).map((l) => l.href),
};

/** Balise <script> JSON-LD ; « < » échappé pour qu'un texte ne puisse pas fermer la balise. */
export function jsonLd(donnees: object) {
  return { __html: JSON.stringify({ "@context": "https://schema.org", ...donnees }).replace(/</g, "\\u003c") };
}
