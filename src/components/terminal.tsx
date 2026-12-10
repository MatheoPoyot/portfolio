"use client";

import { useEffect, useRef, useState } from "react";

type Ligne = { type: "cmd" | "ok" | "ko" | "info"; texte: string };

// Ma boucle de travail, en accéléré : illustrative, sans chiffres inventés.
const LIGNES: Ligne[] = [
  { type: "cmd", texte: 'claude "ajoute la recherche des annonces"' },
  { type: "info", texte: "code proposé : 4 fichiers modifiés" },
  { type: "cmd", texte: "git diff   # je relis chaque ligne" },
  { type: "ko", texte: "requête sans limite de débit : corrigée" },
  { type: "cmd", texte: "npm test" },
  { type: "ok", texte: "tous les tests passent" },
  { type: "cmd", texte: "lighthouse --only accessibilité" },
  { type: "ok", texte: "accessibilité 100" },
  { type: "cmd", texte: "git push   # revue, CI, puis en ligne" },
  { type: "ok", texte: "déployé" },
];

const MS_PAR_LETTRE = 32;
const PAUSE = 380;

// Moment où chaque ligne commence : les commandes se tapent, les résultats tombent d'un coup.
const DEBUTS = LIGNES.reduce<number[]>((acc, l, i) => {
  const prec = i === 0 ? 0 : acc[i - 1] + (LIGNES[i - 1].type === "cmd" ? LIGNES[i - 1].texte.length * MS_PAR_LETTRE : 0) + PAUSE;
  return [...acc, prec];
}, []);
const FIN = DEBUTS.at(-1)! + PAUSE;

const SIGNE = { cmd: "$", ok: "✓", ko: "✗", info: "→" };
const COULEUR = { cmd: "text-accent", ok: "text-accent", ko: "text-[#FF7A7A]", info: "text-muted" };

function Lignes({ temps }: { temps: number }) {
  return LIGNES.map((l, i) => {
    if (temps < DEBUTS[i]) return null;
    const texte = l.type === "cmd" ? l.texte.slice(0, Math.floor((temps - DEBUTS[i]) / MS_PAR_LETTRE)) : l.texte;
    const enCours = temps < FIN && (i === LIGNES.length - 1 || temps < DEBUTS[i + 1]);
    return (
      <div key={i} className="flex gap-3">
        <span className={COULEUR[l.type]}>{SIGNE[l.type]}</span>
        <span className={l.type === "cmd" ? "text-white" : "text-muted"}>
          {texte}
          {enCours && <span className="ml-0.5 inline-block h-[1em] w-[0.5em] translate-y-[0.15em] animate-caret bg-accent" />}
        </span>
      </div>
    );
  });
}

export function Terminal() {
  const ref = useRef<HTMLDivElement>(null);
  const [temps, setTemps] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const depart = performance.now();
        const tick = (now: number) => {
          const t = now - depart;
          setTemps(t);
          if (t < FIN) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className="overflow-hidden rounded-2xl border border-line bg-[#0B0D10]">
      <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-line px-4 py-3">
        <span className="size-2.5 rounded-full bg-white/25" />
        <span className="size-2.5 rounded-full bg-white/25" />
        <span className="size-2.5 rounded-full bg-white/25" />
        <span className="ml-3 font-mono text-[12px] text-muted">~/projet</span>
      </div>
      {/* Lecteurs d'écran : tout le texte d'un coup. Copie invisible : réserve la hauteur finale. */}
      <ul className="sr-only">
        {LIGNES.map((l, i) => (
          <li key={i}>{l.texte}</li>
        ))}
      </ul>
      <div aria-hidden="true" className="grid p-5 font-mono text-[13px] leading-relaxed sm:text-sm">
        <div className="invisible col-start-1 row-start-1 flex flex-col gap-1 motion-reduce:visible">
          <Lignes temps={Infinity} />
        </div>
        <div className="col-start-1 row-start-1 flex flex-col gap-1 motion-reduce:hidden">
          <Lignes temps={temps} />
        </div>
      </div>
    </div>
  );
}
