export type Etude = {
  contexte: string;
  role: string;
  /** Stack détaillée de l'étude (la carte n'en montre que 4). */
  outils: string[];
  defi: { titre: string; texte: string };
  /** Encadré « Part de l'IA » : ce qu'elle a fait, ce que j'ai décidé, ce qui a été corrigé en route. */
  ia?: { fait: string; decide: string; corrige: string };
  resultats: string[];
};

export type Projet = {
  slug: string;
  titre: string;
  annee: string;
  cadre: string;
  /** Tapé lettre par lettre dans la colonne de droite. */
  resume: string;
  stack: string[];
  /** fond/texte : la carte ; teinte : la colonne de droite, lisible sur le noir (contraste >= 4.5). */
  couleurs: { fond: string; texte: string; teinte: string };
  visuel?: { src: string; format: "ordi" | "mobile"; fondMobile?: string };
  demo?: string;
  /** Texte du bouton démo de l'étude de cas, « voir le site » par défaut. */
  demoLabel?: string;
  code?: string;
  /** Sans étude, la carte n'est pas cliquable. */
  etude?: Etude;
  /** Titre (avant « · Mathéo Poyot ») et description de la page d'étude pour Google : environ 60 et 155 caractères. */
  seo?: { titre: string; description: string };
};

export const PROJETS: Projet[] = [
  {
    slug: "champagne",
    titre: "Maison Lorsange",
    seo: {
      titre: "Maison Lorsange : e-commerce Next.js et MCP",
      description:
        "Étude de cas : le site et la boutique d'une maison de champagne fictive, en Next.js et PostgreSQL. Bouteille 3D, 4 langues, API à clés et serveur MCP.",
    },
    annee: "2026",
    cadre: "perso · e-commerce · IA",
    resume:
      "Le site d'une maison de champagne fictive : bouteille en 3D, récit au scroll, boutique avec paiement simulé, visites de cave, back-office, en 4 langues. Une API à clés et un serveur MCP permettent de gérer la boutique depuis Claude.",
    stack: ["Next.js", "PostgreSQL", "Three.js", "MCP"],
    couleurs: { fond: "#B08D57", texte: "#14110B", teinte: "#D4B47C" },
    visuel: { src: "/projets/champagne.webp", format: "ordi" },
    demo: "https://champagne.matheopoyot.fr",
    code: "https://github.com/MatheoPoyot/champagne",
    etude: {
      contexte:
        "Une maison de champagne inventée, pour montrer un site haut de gamme complet : vitrine, boutique, réservation de visites, comptes clients et back-office. Elle s'ouvre ensuite aux assistants IA, qui peuvent gérer la boutique en langage naturel.",
      role: "Seul sur le projet.",
      outils: [
        "Next.js 16",
        "TypeScript",
        "Tailwind",
        "Drizzle",
        "PostgreSQL",
        "Better Auth",
        "next-intl",
        "React Three Fiber",
        "GSAP",
        "Blender",
        "SDK MCP",
      ],
      defi: {
        titre: "Ouvrir la boutique à une IA, sans lui donner la base",
        texte:
          "Le serveur MCP ne touche jamais la base de données : chaque outil appelle l'API REST avec la clé du client. Chaque clé a ses droits (lecture ou administration), sa limite de débit et son journal, consultable dans le back-office.",
      },
      ia: {
        fait: "Claude a écrit le site en sept phases, à partir d'un cahier des charges que j'avais rédigé. La bouteille est modélisée dans Blender par script.",
        decide:
          "Pas de vrai paiement : un tunnel de commande simulé. Le nom Maison Lorsange, la validation de chaque phase avant la suivante, et une identité en noir avec une touche d'or.",
        corrige:
          "J'ai fait refaire la bouteille deux fois, jugée pas assez premium puis trop artificielle, jusqu'aux bouteilles photoréalistes. J'ai aussi fait retirer un clignotement au chargement et redonner de la couleur à un site que je trouvais fade.",
      },
      resultats: [
        "4 langues, dont le japonais",
        "Aucune violation axe-core sur 19 pages, sur ordinateur et téléphone",
        "Accessibilité 100 sur Lighthouse mobile, sur toutes les pages testées",
        "Serveur MCP à 7 outils (stock, commandes, promotions…)",
      ],
    },
  },
  {
    slug: "latent",
    titre: "Latent",
    seo: {
      titre: "Latent : appli Android de photo argentique",
      description:
        "Étude de cas : une appli Android qui simule la pellicule en direct dans le viseur, avec Expo, React Native et un shader Skia. 15 pellicules, mode jetable.",
    },
    annee: "2026",
    cadre: "perso · appli Android",
    resume:
      "Une appli Android qui simule la photo argentique : 15 pellicules créées pour l'app, rendues en direct dans le viseur. Chaque photo reste modifiable, et un mode appareil jetable fait attendre le développement au « labo ».",
    stack: ["React Native", "Expo", "Skia", "TypeScript"],
    couleurs: { fond: "#24190F", texte: "#F5B041", teinte: "#F5B041" },
    demo: "https://github.com/MatheoPoyot/latent/releases/tag/v1.0.0",
    demoLabel: "télécharger l'APK",
    code: "https://github.com/MatheoPoyot/latent",
    etude: {
      contexte:
        "Retrouver le rendu et le plaisir de l'argentique sur un téléphone, sans compte ni abonnement. Le rendu de la pellicule s'affiche en direct dans le viseur, et la photo d'origine n'est jamais modifiée.",
      role: "Seul sur le projet. C'est ma première appli mobile.",
      outils: ["Expo SDK 58", "React Native", "TypeScript", "Expo Router", "VisionCamera", "Skia", "Reanimated", "i18next", "Jest"],
      defi: {
        titre: "Un rendu argentique en direct, à 30 images par seconde",
        texte:
          "Chaque image du viseur passe par un shader GPU : LUT 3D de la pellicule, grain, halo et vignettage. Une photo, c'est l'original plus une « recette » JSON : on peut changer de pellicule ou de réglages après coup, puis exporter en pleine résolution.",
      },
      ia: {
        fait: "Claude a écrit le code par étapes, à partir d'un cahier des charges que j'avais rédigé, ainsi que le générateur qui fabrique les LUT des pellicules. Chaque étape a été validée sur mon téléphone avant la suivante.",
        decide:
          "Le nom Latent et l'interface, choisie parmi quatre propositions. Aucune marque de pellicule ni LUT commerciale, et ni compte, ni publicité, ni statistiques : les photos restent sur le téléphone.",
        corrige:
          "Les essais sur le téléphone ont fait corriger le viseur, bridé à 30 images par seconde en faible lumière, l'orientation des photos et des curseurs qui sautaient quand on les glissait vite.",
      },
      resultats: [
        "15 pellicules créées pour l'app, sans LUT commerciale",
        "Viseur en direct à 30 images par seconde",
        "Mode jetable : 24, 27 ou 36 poses, développement au « labo » puis planche contact",
        "Français et anglais, lecteur d'écran pris en charge",
      ],
    },
  },
  {
    slug: "traque",
    titre: "TRAQUE",
    seo: {
      titre: "TRAQUE : cache-cache GPS en temps réel",
      description:
        "Étude de cas : un cache-cache géant en extérieur, joué sur téléphone avec le GPS. Appli installable en React, serveur Fastify et Socket.IO, 109 tests.",
    },
    annee: "2026",
    cadre: "perso · temps réel · PWA",
    resume:
      "Un cache-cache géant en extérieur, joué entre amis avec le GPS du téléphone. Chasseurs et fuyards, pings, zone qui rétrécit, radio d'équipe et notifications. Gratuit, sans compte, avec une démo contre des bots.",
    stack: ["React", "Fastify", "Socket.IO", "PostgreSQL"],
    couleurs: { fond: "#FF2E1F", texte: "#0B0B0F", teinte: "#FF2E1F" },
    visuel: { src: "/projets/traque.webp", format: "mobile", fondMobile: "#EEF0F3" },
    demo: "https://traque.matheopoyot.fr",
    demoLabel: "jouer",
    code: "https://github.com/MatheoPoyot/traque",
    etude: {
      contexte:
        "Un jeu de cache-cache grandeur nature, à lancer entre amis dans un parc ou un quartier. Chaque téléphone sert de radar : les chasseurs traquent les fuyards à l'aide de pings, dans une zone qui rétrécit au fil de la manche.",
      role: "Seul sur le projet : règles du jeu, design, développement et mise en ligne.",
      outils: [
        "TypeScript",
        "React",
        "Vite",
        "Leaflet",
        "Fastify",
        "Socket.IO",
        "Zod",
        "Drizzle",
        "PostgreSQL",
        "Web Push",
        "Playwright",
      ],
      defi: {
        titre: "Impossible de tricher, même en fouillant le navigateur",
        texte:
          "Le serveur décide de tout et filtre les positions avant de les envoyer : un fuyard ne reçoit jamais celle des chasseurs, et un chasseur ne voit un fuyard qu'au moment d'un ping ou s'il sort trop longtemps de la zone. Les notifications ne contiennent jamais de position.",
      },
      resultats: [
        "En ligne sur traque.matheopoyot.fr",
        "98 tests automatisés, plus 11 parties simulées à 4 joueurs dans de vrais navigateurs",
        "Installable sur Android et iPhone, l'écran reste allumé pendant la manche",
        "Trajets du replay effacés au bout de 7 jours, aucun compte ni e-mail",
      ],
    },
  },
  {
    slug: "kaboom",
    titre: "Kaboom",
    seo: {
      titre: "Kaboom : quiz en direct en Node.js",
      description:
        "Étude de cas : un quiz en direct gratuit pour une centaine de joueurs sur téléphone, en Node.js, Socket.IO, React et PostgreSQL, avec 33 tests automatisés.",
    },
    annee: "2026",
    cadre: "perso · temps réel",
    resume:
      "Quiz en direct gratuit. L'animateur projette les questions sur le grand écran, jusqu'à une centaine de joueurs répondent sur leur téléphone. Équipes, bibliothèque de quiz partagés, modération, en français et en anglais.",
    stack: ["Node.js", "Socket.IO", "React", "PostgreSQL"],
    couleurs: { fond: "#FFD23F", texte: "#1A1A2E", teinte: "#FFD23F" },
    visuel: { src: "/projets/kaboom.webp", format: "ordi" },
    demo: "https://kaboom.matheopoyot.fr",
    code: "https://github.com/MatheoPoyot/kaboom",
    etude: {
      contexte:
        "Kaboom est un quiz en direct pour les classes, les soirées et les formations. Objectif : jouer gratuitement, sans compte, depuis n'importe quel téléphone, jusqu'à une centaine de joueurs par partie.",
      role: "Seul sur le projet : produit, design, développement et mise en ligne.",
      outils: ["Node.js (TypeScript)", "Express", "Socket.IO", "React", "Vite", "Tailwind", "PostgreSQL", "Nginx", "PM2"],
      defi: {
        titre: "Une partie juste, même quand le réseau lâche",
        texte:
          "Le serveur fait autorité sur le chrono, les points et les phases de la partie. Un téléphone qui se met en veille retrouve sa place et ses points, et les parties en cours sont sauvegardées avant chaque mise à jour du serveur, puis reprennent.",
      },
      ia: {
        fait: "Claude a écrit l'essentiel du code, en six lots, à partir d'un plan que j'ai validé question par question.",
        decide:
          "Le périmètre de chaque lot, le style « Pop Néo-brutal », le français et l'anglais, et une mise en ligne sans Docker, adaptée à mon serveur de 1 Go.",
        corrige:
          "Je voulais l'appeler « OpenKahoot » : Claude a signalé le risque lié à la marque Kahoot et j'ai choisi Kaboom. Chaque lot a été testé avant le suivant, dans le navigateur et par des tests automatisés.",
      },
      resultats: [
        "En ligne sur kaboom.matheopoyot.fr",
        "100 joueurs simulés : chaque diffusion atteint tous les téléphones en 6 ms au plus",
        "33 tests automatisés",
        "Aucune violation axe-core sur le parcours complet",
      ],
    },
  },
  {
    slug: "seconde-classe",
    titre: "Seconde Classe",
    seo: {
      titre: "Seconde Classe : annonces scolaires en Node.js",
      description:
        "Étude de cas : un site où les parents donnent ou revendent les fournitures scolaires, en Node.js et PostgreSQL, avec messagerie, modération et sécurité relue.",
    },
    annee: "2026",
    cadre: "perso · full stack",
    resume:
      "Le site d'annonces de l'école : les parents donnent ou revendent les fournitures de leurs enfants. Recherche par établissement, alertes, messagerie avec signalement, modération et pages légales.",
    stack: ["Node.js", "PostgreSQL", "React", "shadcn/ui"],
    couleurs: { fond: "#1F4B43", texte: "#FBF8F0", teinte: "#8FD3B6" },
    visuel: { src: "/projets/seconde-classe.webp", format: "ordi" },
    demo: "https://seconde-classe.matheopoyot.fr",
    code: "https://github.com/MatheoPoyot/seconde-classe",
    etude: {
      contexte:
        "Un site d'annonces pour l'école : les parents donnent ou revendent les fournitures scolaires de leurs enfants. Objectif : un site sûr pour des familles, qui grandit par le bouche-à-oreille des établissements.",
      role: "Seul sur le projet : produit, développement, sécurité et déploiement.",
      outils: ["Node.js", "Express", "PostgreSQL", "React", "shadcn/ui", "Tailwind", "Postfix"],
      defi: {
        titre: "Ouvrir un site à des familles sans les exposer",
        texte:
          "Les photos sont réencodées par le serveur, ce qui efface leurs coordonnées GPS. Le lieu de remise n'est visible que des membres connectés, la messagerie permet de bloquer et de signaler, et chaque décision de modération est motivée et journalisée.",
      },
      ia: {
        fait: "Claude a écrit le code, lot par lot, avec des tests écrits avant le code.",
        decide:
          "Comptes réservés aux adultes (les parents publient pour leurs enfants), et ouverture aux établissements pour le bouche-à-oreille.",
        corrige:
          "J'ai fait relire le code par un second modèle (Claude Fable) : un audit de sécurité, puis une revue complète. Il a trouvé, par exemple, une limite de connexion contournable et un compte jamais activé qu'un tiers pouvait reprendre. Chaque correction a été relue, et des tests reproduisent les problèmes trouvés.",
      },
      resultats: [
        "En ligne sur seconde-classe.matheopoyot.fr",
        "Plus de 20 problèmes de sécurité ou de fiabilité corrigés après deux relectures",
        "Photos sans métadonnées, réduites à 1 600 px",
        "Mots de passe en Argon2id",
      ],
    },
  },
  {
    slug: "enasis",
    titre: "Cours interactifs Enasis",
    annee: "depuis 2025",
    cadre: "alternance · e-learning",
    resume:
      "Au SDIS de la Marne, je crée des cours en ligne interactifs sur Enasis, la plateforme Moodle de formation des sapeurs-pompiers, avec le responsable de la plateforme.",
    stack: ["Moodle", "HTML", "CSS", "JavaScript"],
    couleurs: { fond: "#C8102E", texte: "#FFFFFF", teinte: "#FF7A7A" },
  },
  {
    slug: "unifolio",
    titre: "UniFolio",
    seo: {
      titre: "UniFolio : API Symfony, product owner",
      description:
        "Étude de cas : la refonte du portfolio de compétences des étudiants de l'IUT de Troyes, en équipe de trois. Product owner et développeur de l'API Symfony.",
    },
    annee: "2026",
    cadre: "SAÉ · back-end et PO",
    resume:
      "Refonte du portfolio de compétences des étudiants de l'IUT de Troyes, en équipe de trois. Je suis le product owner, seul contact du client, et je développe l'API.",
    stack: ["Symfony", "API Platform", "PostgreSQL", "Nuxt"],
    couleurs: { fond: "#4D3677", texte: "#FFFFFF", teinte: "#CFC2EC" },
    visuel: { src: "/projets/unifolio.webp", format: "ordi" },
    etude: {
      contexte:
        "UniFolio est l'outil où les étudiants de BUT de l'IUT de Troyes déposent leurs traces et composent leur portfolio de compétences. En SAÉ, notre équipe de trois le refait de zéro pour un client.",
      role: "Product owner, seul contact du client, et développeur du back-end. Deux camarades font le front en Nuxt.",
      outils: ["Symfony 8", "API Platform", "PostgreSQL", "Docker (FrankenPHP)", "PHPUnit", "Nuxt 4"],
      defi: {
        titre: "Avancer en parallèle sans se marcher dessus",
        texte:
          "Le front avançait avec des routes provisoires. J'ai pris leur format comme contrat : un test vérifie, clé par clé, que l'API renvoie exactement ce que le front attend, ce qui permet de passer d'une route provisoire à la vraie API écran par écran.",
      },
      ia: {
        fait: "Claude écrit le back-end sprint par sprint, à partir d'un plan que je valide avant chaque sprint.",
        decide:
          "Brancher le front directement sur API Platform, faire du code du front la référence, et les arbitrages du client : échéances saisies par l'enseignant, corbeille vidée au bout de 30 jours.",
        corrige:
          "L'IA voulait enchaîner sur le sprint 5 alors que le sprint 4 n'était pas fait : je l'ai remise dans l'ordre de la roadmap de l'équipe.",
      },
      resultats: ["6 sprints du back-end fusionnés (0 à 5)", "Plus de 70 tests PHPUnit", "Export des bilans en JSON et CSV"],
    },
  },
  {
    slug: "restaurant-cms",
    titre: "Restaurant CMS",
    seo: {
      titre: "Restaurant CMS : multi-restaurants en Next.js",
      description:
        "Étude de cas : un CMS où chaque restaurant gère sa carte, ses réservations et son site en cinq langues, avec Payload, Next.js et PostgreSQL.",
    },
    annee: "2026",
    cadre: "perso · full stack",
    resume:
      "Un CMS pour plusieurs restaurants : chacun gère sa carte, ses réservations et son site public en cinq langues. Rôles, allergènes, anti-spam et RGPD, sur un serveur de 1 Go de mémoire.",
    stack: ["Payload", "Next.js", "PostgreSQL", "Docker"],
    couleurs: { fond: "#7C2D12", texte: "#FFF8E7", teinte: "#F4A27A" },
    code: "https://github.com/MatheoPoyot/restaurant-cms",
    etude: {
      contexte:
        "Un CMS pour plusieurs restaurants : chacun gère sa carte, ses actus, ses pages et ses réservations, et obtient un site public multilingue. Projet portfolio avec trois restaurants fictifs.",
      role: "Seul sur le projet.",
      outils: ["Payload 3", "Next.js", "React", "PostgreSQL", "Docker", "GitHub Actions", "Playwright", "Vitest"],
      defi: {
        titre: "Un CMS Next.js complet sur 1 Go de mémoire",
        texte:
          "Le site n'est jamais construit sur le serveur : GitHub Actions construit l'image Docker et la publie, le serveur ne fait que la lancer. Les données de chaque restaurant restent isolées, avec quatre rôles, du super-admin au personnel de salle.",
      },
      ia: {
        fait: "Claude a écrit le code, puis une v2 en neuf phases, une par commit validé.",
        decide:
          "Réservation à valider ou confirmée automatiquement, au choix de chaque restaurant ; liste d'attente qui garde une place 30 minutes ; quatre thèmes.",
        corrige:
          "J'ai fait refaire le front de zéro, en pensant d'abord au téléphone : la première version ne me convenait pas. Payload a été fixé à une version qui corrige une faille connue de son module multi-restaurants.",
      },
      resultats: ["5 langues", "14 allergènes réglementaires", "Accessibilité et performance vérifiées en CI (axe, Lighthouse)"],
    },
  },
  {
    slug: "games",
    titre: "Games",
    seo: {
      titre: "Games : jeux d'ambiance multijoueur",
      description:
        "Étude de cas : des jeux d'ambiance sans alcool pour les soirées entre amis, sur un seul téléphone ou chacun le sien, avec reconnexion et mode hors ligne.",
    },
    annee: "2026",
    cadre: "perso · temps réel",
    resume:
      "Des jeux d'ambiance sans alcool pour les soirées entre potes : un seul téléphone qu'on se passe, ou chacun le sien avec un code de salle. Un joueur qui perd le réseau retrouve sa place.",
    stack: ["Node.js", "Socket.IO", "React", "Vite"],
    couleurs: { fond: "#F472B6", texte: "#1A1033", teinte: "#F472B6" },
    visuel: { src: "/projets/games.webp", format: "ordi" },
    demo: "https://games.matheopoyot.fr",
    code: "https://github.com/MatheoPoyot/games",
    etude: {
      contexte:
        "Des jeux d'ambiance pour nos soirées entre potes, sans alcool : on compte des points, avec un classement sur toute la soirée. On joue sur un seul téléphone qu'on se passe, ou chacun sur le sien.",
      role: "Seul sur le projet.",
      outils: ["Node.js", "Express", "Socket.IO", "React", "Vite", "Tailwind", "PostgreSQL"],
      defi: {
        titre: "Tenir une soirée entière",
        texte:
          "Une soirée, c'est des écrans qui se mettent en veille et un réseau qui coupe. Un joueur qui se reconnecte retrouve sa place, une partie en cours survit à un redémarrage du serveur, et le mode « un seul téléphone » marche hors ligne une fois chargé.",
      },
      ia: {
        fait: "Claude a écrit les jeux sur un modèle commun : mise en place, actions des joueurs, réponses secrètes cachées aux autres.",
        decide: "Des points, jamais de gages ; pas de Docker sur mon serveur, trop petit.",
        corrige:
          "En jouant, j'ai repéré un contraste trop faible et une étape inutile : avec une seule catégorie choisie, Quitte ou Double proposait encore de choisir entre deux. J'ai aussi fait faire une vérification de sécurité par un second modèle, puis corriger ce qu'il a relevé.",
      },
      resultats: ["15 jeux", "400 questions de culture générale dans Quitte ou Double", "Mode un seul téléphone utilisable hors ligne"],
    },
  },
  {
    slug: "simon-arcade",
    titre: "Simon Arcade",
    seo: {
      titre: "Simon Arcade : jeu d'arcade Unity et web",
      description:
        "Étude de cas : un Simon néon pour la borne d'arcade du BUT MMI, en Unity, avec un site Node.js où les spectateurs sabotent la partie en direct.",
    },
    annee: "2026",
    cadre: "BUT MMI · jeu d'arcade",
    resume:
      "Le Simon revisité en arcade néon, pour la borne du couloir MMI. La roue tourne et échange ses couleurs pendant qu'on joue, et les spectateurs peuvent la saboter en direct depuis le site.",
    stack: ["Unity", "C#", "Node.js", "WebSocket"],
    couleurs: { fond: "#16163A", texte: "#5CE1FF", teinte: "#5CE1FF" },
    visuel: { src: "/projets/simon-arcade.webp", format: "ordi" },
    demo: "https://simon.matheopoyot.fr",
    code: "https://github.com/MatheoPoyot/simon-arcade",
    etude: {
      contexte:
        "Un jeu pour la borne d'arcade du couloir MMI, au joystick : mémoriser une séquence de couleurs, puis la reproduire. Un site compagnon présente le jeu, publie les scores et laisse les spectateurs perturber la partie.",
      role: "Seul sur le projet : le jeu et le site.",
      outils: ["Unity 6", "C#", "WebGL", "Node.js", "Express", "WebSocket", "SQLite"],
      defi: {
        titre: "Relier la borne aux spectateurs",
        texte:
          "La borne et la page Live sont reliées par WebSocket. Les sabotages (rotation, échange, chrono réduit, écran noir) puisent dans une jauge d'énergie partagée, avec des temps de recharge, pour que la partie reste jouable.",
      },
      resultats: [
        "Un mode principal évolutif, 4 modes à modificateurs et un duo à deux joueurs",
        "4 sabotages en direct depuis le site",
        "Records synchronisés entre la borne et le site",
      ],
    },
  },
];
