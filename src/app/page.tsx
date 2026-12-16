import { APropos, Competences, Contact, Methode, Parcours } from "@/components/accueil";
import { Projets } from "@/components/projets";
import { Etiquette } from "@/components/accueil";
import { Terminal } from "@/components/terminal";
import { jsonLd, metaPage, PERSONNE, SITE } from "@/content/seo";

export const metadata = metaPage(
  "/",
  "Mathéo Poyot · Développeur web full stack à Troyes",
  "Développeur web full stack en alternance au SDIS de la Marne, en 3e année de BUT MMI à Troyes. Disponible pour un CDI ou un CDD dès 2027.",
);

const PROFIL_LD = jsonLd({
  "@type": "ProfilePage",
  url: `${SITE}/`,
  mainEntity: PERSONNE,
  isPartOf: { "@type": "WebSite", name: "Mathéo Poyot", url: `${SITE}/`, inLanguage: "fr" },
});

// Carte « profil » du hero, à la place d'une photo : un objet TypeScript coloré.
const PROFIL: [string, string | string[]][] = [
  ["role", "full stack"],
  ["ville", "Troyes"],
  ["formation", "BUT MMI"],
  ["alternance", "SDIS de la Marne"],
  ["stack", ["Next.js", "Node.js", "Symfony", "PostgreSQL"]],
  ["methode", ["comprendre", "vérifier", "décider"]],
  ["dispo", "CDI / CDD · 2027"],
];

const Chaine = ({ v }: { v: string }) => <span className="text-accent-soft">&quot;{v}&quot;</span>;

function CarteProfil() {
  return (
    <figure className="flex-[1_1_300px] max-w-[380px] animate-rise overflow-hidden rounded-2xl border border-line bg-[#0B0D10] [animation-delay:400ms]">
      <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-line px-4 py-3">
        <span className="size-2.5 rounded-full bg-white/25" />
        <span className="size-2.5 rounded-full bg-white/25" />
        <span className="size-2.5 rounded-full bg-white/25" />
        <span className="ml-3 font-mono text-[12px] text-muted">matheo.ts</span>
      </div>
      <pre className="p-5 font-mono text-[13px] leading-relaxed text-white/70 max-[359px]:text-[11px]">
        <code>
          <span className="text-accent">const</span> <span className="text-white">matheo</span> = {"{"}
          {"\n"}
          {PROFIL.map(([cle, v]) => (
            <span key={cle}>
              {"  "}
              {cle}:{" "}
              {typeof v === "string" ? (
                <Chaine v={v} />
              ) : (
                <>
                  [{"\n"}
                  {[0, 2].map((i) => (
                    <span key={i}>
                      {"    "}
                      {v.slice(i, i + 2).map((x, j) => (
                        <span key={x}>
                          {j > 0 && " "}
                          <Chaine v={x} />,
                        </span>
                      ))}
                      {"\n"}
                    </span>
                  ))}
                  {"  "}]
                </>
              )}
              ,{"\n"}
            </span>
          ))}
          {"};"}
        </code>
      </pre>
    </figure>
  );
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={PROFIL_LD} />
      <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-4 px-6 pt-4 font-mono text-xs text-muted">
        <span>{"// troyes, france"}</span>
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="size-2 animate-beacon rounded-full bg-accent" />
          disponible · cdi / cdd · 2027
        </span>
      </div>

      <section className="mx-auto flex max-w-[1200px] flex-wrap items-end gap-14 px-6 pb-24 pt-16 sm:pt-20">
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-8">
          <h1 className="text-[clamp(2.5rem,6vw,4rem)] leading-[1.08] font-medium tracking-[-0.03em] text-dim">
            <span className="block animate-rise [animation-delay:100ms]">Développeur web full stack.</span>
            <span className="block animate-rise [animation-delay:250ms]">L&apos;IA écrit vite,</span>
            <span className="block animate-rise text-white [animation-delay:400ms]">
              je fais en sorte que ce soit <span className="text-accent">juste.</span>
            </span>
          </h1>
          <p className="max-w-[540px] animate-rise text-[17px] leading-relaxed text-muted [animation-delay:550ms]">
            3e année de BUT MMI à l&apos;IUT de Troyes. En alternance au SDIS de la Marne, je crée des cours en
            ligne interactifs pour la formation des sapeurs-pompiers.
          </p>
          <div className="flex animate-rise flex-wrap gap-3 [animation-delay:550ms]">
            <a
              href="#projets"
              className="inline-flex min-h-11 items-center rounded-full bg-accent px-[22px] text-[15px] font-semibold text-black transition-colors hover:bg-accent-soft"
            >
              Voir mes projets
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-11 items-center rounded-full border border-white/25 px-[22px] text-[15px] font-medium transition-colors hover:border-white"
            >
              Me contacter
            </a>
          </div>
        </div>

        <CarteProfil />
      </section>

      <section className="border-y border-line">
        <div className="mx-auto grid max-w-[1200px] items-center gap-8 px-6 py-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
          <div className="flex flex-col gap-3">
            <Etiquette>ma boucle de travail</Etiquette>
            <p className="text-[clamp(1.75rem,3vw,2.25rem)] leading-tight font-medium tracking-[-0.02em]">
              L&apos;IA propose. <span className="text-accent">Je relis, je teste, je mesure.</span>
            </p>
            <p className="text-[15px] leading-relaxed text-muted">
              Chaque modification passe par la même boucle avant d&apos;être mise en ligne.
            </p>
          </div>
          <Terminal />
        </div>
      </section>
      <Projets />
      <Methode />
      <Competences />
      <Parcours />
      <APropos />
      <Contact />
    </>
  );
}
