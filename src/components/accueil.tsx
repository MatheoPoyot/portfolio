import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { couleurTechno, LogoTechno } from "@/components/logo-techno";
import { PROJETS } from "@/content/projets";

const CONTENEUR = "mx-auto max-w-[1200px] scroll-mt-4 px-6";

/** Étiquette de section du design D : « .projets », « .méthode »… */
export function Etiquette({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-mono text-[13px] font-normal text-muted">
      <span aria-hidden="true">.</span>
      {children}
    </h2>
  );
}

export const PRINCIPES = [
  { titre: "Je comprends", texte: "Aucune ligne générée n'est gardée sans que je sache l'expliquer." },
  { titre: "Je vérifie", texte: "Tests, relecture, sécurité et accessibilité passent avant la vitesse." },
  { titre: "Je décide", texte: "L'IA propose. Je choisis l'architecture, le design et ce qui part en ligne." },
];

export function Methode() {
  return (
    <section id="methode" className={`${CONTENEUR} pb-24`}>
      <Etiquette>méthode avec l&apos;IA</Etiquette>
      <ol className="mt-8 grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] border-t border-line">
        {PRINCIPES.map((p, i) => (
          <li key={p.titre} className="reveal flex flex-col gap-2.5 py-7 pr-7">
            <span className="font-mono text-[13px] text-accent">0{i + 1}</span>
            <h3 className="text-[26px] font-medium">{p.titre}</h3>
            <p className="text-[15px] leading-relaxed text-muted">{p.texte}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export const COMPETENCES = [
  { groupe: "Front", outils: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Vue.js", "Nuxt", "Tailwind"] },
  { groupe: "Back", outils: ["PHP", "Symfony", "API Platform", "Node.js", "Express", "PostgreSQL", "SQLite"] },
  { groupe: "Design", outils: ["Figma", "Photoshop", "Illustrator", "Premiere Pro"] },
  { groupe: "Notions de DevOps", outils: ["Docker", "Nginx", "Apache", "GitHub Actions", "Linux"] },
  { groupe: "Outils et IA", outils: ["Claude", "Git et GitHub", "Moodle"] },
];

export function Competences() {
  return (
    <section id="competences" className={`${CONTENEUR} pb-24`}>
      <Etiquette>compétences</Etiquette>
      <div className="mt-8 grid gap-x-10 gap-y-10 border-t border-line pt-8 md:grid-cols-2">
        {COMPETENCES.map((c) => (
          <div key={c.groupe} className="reveal flex flex-col gap-4">
            <h3 className="text-xl font-medium">{c.groupe}</h3>
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(140px,1fr))] gap-2">
              {c.outils.map((o) => (
                <li
                  key={o}
                  className="flex items-center gap-3 rounded-xl border border-transparent bg-line px-3.5 py-3 text-[15px] leading-tight text-white/85 transition-colors hover:border-(--marque)"
                  style={{ "--marque": couleurTechno(o) } as CSSProperties}
                >
                  <LogoTechno nom={o} />
                  {o}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export const PARCOURS = [
  {
    type: "formation",
    dates: "2021 – 2024",
    titre: "Bac général",
    lieu: "Spécialités NSI et mathématiques",
    details: ["Python et algorithmique", "Bases de données et SQL"],
  },
  {
    type: "formation",
    dates: "2024 – 2027",
    titre: "BUT MMI",
    lieu: "IUT de Troyes, parcours développement web et dispositifs interactifs",
    details: ["Front, back et design d'interface", "Audiovisuel et communication", "Projets en équipe (SAÉ), dont UniFolio"],
    enCours: true,
  },
  {
    type: "experience",
    dates: "depuis sept. 2025",
    titre: "Développeur multimédia en alternance",
    lieu: "SDIS de la Marne, direction départementale",
    details: [
      "Cours interactifs sur Enasis, la plateforme Moodle de formation",
      "Vidéos et visuels pour les formations",
      "Administration de Moodle",
      "Outils et sites internes",
    ],
    enCours: true,
  },
];

export function Parcours() {
  return (
    <section id="parcours" className={`${CONTENEUR} pb-24`}>
      <Etiquette>parcours</Etiquette>
      <ol className="mt-8 grid gap-8 md:grid-cols-3 md:gap-6">
        {PARCOURS.map((p) => (
          <li key={p.titre} className="reveal relative flex flex-col gap-2 border-l border-line pl-6 md:border-t md:border-l-0 md:pt-6 md:pl-0">
            <span
              aria-hidden="true"
              className={`absolute top-1 -left-[5px] size-2.5 rounded-full bg-accent md:-top-[5px] md:left-0 ${p.enCours ? "animate-beacon" : ""}`}
            />
            <span className="font-mono text-[13px] text-accent">
              {p.dates}
              {p.enCours && <span className="text-muted"> · en cours</span>}
            </span>
            <h3 className="text-xl font-medium">{p.titre}</h3>
            <p className="text-[15px] text-muted">{p.lieu}</p>
            <ul className="mt-2 flex flex-col gap-1.5 text-[14px] leading-snug text-white/70">
              {p.details.map((d) => (
                <li key={d} className="flex gap-2">
                  <span aria-hidden="true" className="text-accent">
                    –
                  </span>
                  {d}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}

// Chaque chiffre est vérifiable dans l'étude de cas liée (ou dans ce dépôt pour le dernier).
const CHIFFRES = [
  { chiffre: "6 lots", libelle: "livrés en 6 jours, testés un par un", slug: "kaboom" },
  { chiffre: "70+", libelle: "tests automatiques sur l'API", slug: "unifolio" },
  { chiffre: "20+", libelle: "problèmes de sécurité corrigés avant la mise en ligne", slug: "seconde-classe" },
  { chiffre: "100", libelle: "en accessibilité sur ce site (Lighthouse)", slug: null },
];

export function APropos() {
  return (
    <section id="a-propos" className={`${CONTENEUR} pb-24`}>
      <Etiquette>à propos</Etiquette>
      <div className="reveal mt-8 grid gap-6 border-t border-line pt-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <p className="text-[26px] leading-snug font-medium">Un plan validé, des petites étapes, tout vérifié.</p>
        <p className="max-w-[620px] text-[17px] leading-relaxed text-muted">
          J&apos;ai commencé à coder au lycée, en spécialité NSI. Aujourd&apos;hui, je ne code rien sans un plan validé, je
          livre par petites étapes (une branche, une revue et des tests automatiques à chaque fois), et je vérifie
          l&apos;accessibilité et la sécurité avant la mise en ligne. En SAÉ, je suis aussi le seul contact du client :
          je transforme ses besoins en tâches pour l&apos;équipe.
        </p>
      </div>
      <ul className="reveal mt-12 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
        {CHIFFRES.map((c) => {
          const projet = PROJETS.find((p) => p.slug === c.slug);
          const contenu = (
            <>
              <span
                className="text-[clamp(2rem,4vw,3rem)] leading-none font-medium tracking-[-0.03em]"
                style={{ color: projet?.couleurs.teinte ?? "var(--color-accent)" }}
              >
                {c.chiffre}
              </span>
              <span className="text-[15px] leading-snug text-muted">{c.libelle}</span>
              <span className="font-mono text-[12px] text-muted transition-colors group-hover:text-white">
                {projet ? projet.titre : "ce site"} ↗
              </span>
            </>
          );
          const classes = "group flex h-full flex-col gap-2 border-t border-line pt-4";
          return (
            <li key={c.chiffre}>
              {projet ? (
                <Link href={`/projets/${projet.slug}/`} className={classes}>
                  {contenu}
                </Link>
              ) : (
                <a href="https://github.com/MatheoPoyot/portfolio" className={classes}>
                  {contenu}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export const LIENS = [
  { label: "contact@matheopoyot.fr", href: "mailto:contact@matheopoyot.fr" },
  { label: "linkedin", href: "https://www.linkedin.com/in/matheo-poyot" },
  { label: "github", href: "https://github.com/MatheoPoyot" },
];

export function Contact() {
  return (
    <section id="contact" className={`${CONTENEUR} flex flex-wrap items-end justify-between gap-8 border-t border-line pt-24 pb-16`}>
      <div className="flex flex-col gap-3">
        <Etiquette>contact</Etiquette>
        <p className="text-[clamp(2.5rem,5vw,3.5rem)] leading-[1.05] font-medium tracking-[-0.03em]">
          Un poste en 2027 ?<br />
          <span className="text-accent">Parlons-en.</span>
        </p>
      </div>
      <ul className="flex flex-wrap gap-x-6 text-[15px]">
        {LIENS.map((l) => (
          <li key={l.href}>
            <a href={l.href} className="inline-flex min-h-11 items-center text-accent underline-offset-4 hover:text-accent-soft hover:underline">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
