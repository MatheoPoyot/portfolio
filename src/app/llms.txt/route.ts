import { COMPETENCES, LIENS, PARCOURS } from "@/components/accueil";
import { PROJETS } from "@/content/projets";
import { SITE } from "@/content/seo";

export const dynamic = "force-static";

// llms.txt (llmstxt.org) : le résumé du site en Markdown, pour les assistants IA. Généré depuis le contenu du site.
export function GET() {
  const texte = `# Mathéo Poyot

> Développeur web full stack à Troyes (France). En 3e année de BUT MMI à l'IUT de Troyes et en alternance au SDIS de la Marne. Disponible pour un CDI ou un CDD dès 2027. Il code avec l'IA (Claude) et relit, teste et vérifie chaque ligne : « L'IA écrit vite, je fais en sorte que ce soit juste. »

## Contact

${LIENS.map((l) => `- ${l.href.replace("mailto:", "e-mail : ")}`).join("\n")}
- CV : ${SITE}/cv/

## Projets

${PROJETS.map(
  (p) =>
    `- [${p.titre}](${p.etude ? `${SITE}/projets/${p.slug}/` : `${SITE}/#projets`}) (${p.annee}, ${p.cadre}) : ${p.resume} Stack : ${p.stack.join(", ")}.${p.demo ? ` Démo : ${p.demo}.` : ""}${p.code ? ` Code : ${p.code}.` : ""}`,
).join("\n")}

## Compétences

${COMPETENCES.map((c) => `- ${c.groupe} : ${c.outils.join(", ")}`).join("\n")}

## Parcours

${PARCOURS.map((p) => `- ${p.titre}, ${p.lieu} (${p.dates})`).join("\n")}
`;
  return new Response(texte, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
