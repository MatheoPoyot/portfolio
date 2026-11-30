import type { SimpleIcon } from "simple-icons";
import {
  siApache,
  siClaude,
  siCss,
  siDocker,
  siExpress,
  siFigma,
  siGithub,
  siGithubactions,
  siHtml5,
  siJavascript,
  siLinux,
  siMoodle,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siNuxt,
  siPhp,
  siPostgresql,
  siReact,
  siSqlite,
  siSymfony,
  siTailwindcss,
  siTypescript,
  siVuedotjs,
} from "simple-icons";

const LOGOS: Record<string, SimpleIcon> = {
  HTML: siHtml5,
  CSS: siCss,
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  React: siReact,
  "Next.js": siNextdotjs,
  "Vue.js": siVuedotjs,
  Nuxt: siNuxt,
  Tailwind: siTailwindcss,
  PHP: siPhp,
  Symfony: siSymfony,
  "Node.js": siNodedotjs,
  Express: siExpress,
  PostgreSQL: siPostgresql,
  SQLite: siSqlite,
  Claude: siClaude,
  "Git et GitHub": siGithub,
  Docker: siDocker,
  Nginx: siNginx,
  Apache: siApache,
  "GitHub Actions": siGithubactions,
  Linux: siLinux,
  Figma: siFigma,
  Moodle: siMoodle,
};

// Absents de Simple Icons (Adobe a fait retirer ses logos) : pastille à deux lettres.
const PASTILLES: Record<string, { lettres: string; hex: string }> = {
  Photoshop: { lettres: "Ps", hex: "31A8FF" },
  Illustrator: { lettres: "Ai", hex: "FF9A00" },
  "Premiere Pro": { lettres: "Pr", hex: "9999FF" },
  "API Platform": { lettres: "AP", hex: "38A9B4" },
};

const TUILE = "22282B"; // var(--color-line)

function luminance(hex: string) {
  const [r, g, b] = [0, 2, 4]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Couleur de marque si elle ressort sur la tuile (contraste >= 3:1), sinon blanc : Next.js, Symfony… sont noirs. */
export function couleurTechno(nom: string) {
  const hex = LOGOS[nom]?.hex ?? PASTILLES[nom]?.hex ?? "FFFFFF";
  const [clair, sombre] = [luminance(hex), luminance(TUILE)].sort((a, b) => b - a);
  return (clair + 0.05) / (sombre + 0.05) >= 3 ? `#${hex}` : "#FFFFFF";
}

export function LogoTechno({ nom }: { nom: string }) {
  const couleur = couleurTechno(nom);
  const logo = LOGOS[nom];
  if (logo) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[22px] shrink-0" fill={couleur}>
        <path d={logo.path} />
      </svg>
    );
  }
  return (
    <span
      aria-hidden="true"
      className="grid size-[22px] shrink-0 place-items-center rounded-[5px] border-[1.5px] font-mono text-[10px] leading-none font-medium"
      style={{ color: couleur, borderColor: couleur }}
    >
      {PASTILLES[nom]?.lettres ?? nom.slice(0, 2)}
    </span>
  );
}
