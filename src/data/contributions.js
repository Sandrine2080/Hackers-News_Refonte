/**
 * Données fictives, uniquement pour la maquette.
 * Les domaines utilisent le TLD réservé « .example » : ils ne pointent vers rien.
 * `hoursAgo` sert à calculer l'indication temporelle et les filtres.
 */
export const FILTERS = [
  { id: "recent", label: "Plus récents" },
  { id: "day", label: "Top 24h" },
  { id: "week", label: "Top semaine" },
];

const c = (id, title, description, points, author, hoursAgo, comments, domain) => ({
  id, title, description, points, author, hoursAgo, comments, domain,
});

export const CONTRIBUTIONS = [
  c(1, "Pourquoi l'architecture Local-First est l'avenir du SaaS", "Une analyse approfondie sur la synchronisation des données, l'expérience hors-ligne et les principes d'une interface ultra-rapide.", 1200, "johndoe", 2, 342, "notes.example/local-first"),
  c(2, "Projet : un générateur d'UI à partir de vos maquettes Figma", "Nous avons construit un outil qui convertit vos maquettes en composants CSS prêts pour la production. Qu'en pensez-vous ?", 850, "startup_guy", 4, 156, "forge.example/uicrafter"),
  c(3, "L'IA générative dans l'ingénierie aérospatiale : mythe ou réalité ?", "Un tour d'horizon des usages concrets des modèles de langage dans la conception de systèmes complexes, loin du discours marketing.", 850, "tech_guru", 3, 85, "ingenierie.example/ia-aero"),
  c(4, "Pourquoi Rust gagne du terrain dans les systèmes critiques", "La sécurité mémoire n'est plus une option. Retour d'expérience sur une migration progressive depuis le C++.", 1100, "rustacean_dev", 5, 142, "dev.example/rust-vs-cpp"),
  c(5, "Le guide ultime pour pitcher son SaaS en 2026", "Ce que les investisseurs attendent vraiment d'une démo de dix minutes. Conseils pratiques et erreurs à éviter.", 920, "startup_founder", 8, 210, "pitch.example/guide"),
  c(6, "Comment la réutilisation des lanceurs fait baisser le coût d'accès à l'espace", "Une analyse technique des procédés de récupération des étages et de leur impact économique sur l'industrie.", 950, "orbit_fan", 2, 84, "espace.example/reutilisation"),
  c(7, "Les 10 bibliothèques Python indispensables pour le Machine Learning en 2026", "De JAX à Polars, découvrez les outils qui transforment le quotidien des data scientists cette année.", 1100, "data_wiz", 4, 156, "python.example/ml-libs"),
  c(8, "Projet : une alternative open source à Notion construite avec Elixir", "Collaboration en temps réel et performances solides grâce à Phoenix LiveView. Venez tester la démo !", 720, "beam_dev", 5, 92, "forge.example/notion-lite"),
  c(9, "Pourquoi le noyau Linux reste écrit en C malgré l'ascension de Rust", "Les défis de maintenance à long terme et les compromis d'une adoption progressive de nouveaux langages.", 2100, "kernel_guru", 7, 310, "noyau.example/c-et-rust"),
  c(10, "L'avenir de l'informatique quantique : ce que les ingénieurs doivent savoir", "Au-delà du battage médiatique, quels algorithmes fonctionneront réellement sur les processeurs actuels ?", 540, "quantum_dev", 10, 45, "quantique.example/nisq"),
  c(11, "Retour d'expérience : 18 mois de télétravail asynchrone dans une équipe de 40 personnes", "Rituels, outils et erreurs : ce qui a vraiment tenu quand plus personne ne se trouvait dans la même pièce.", 680, "remote_lead", 11, 128, "equipes.example/asynchrone"),
  c(12, "SQLite en production : mythes et réalités", "Quand une base embarquée suffit, et quand elle devient un piège. Mesures à l'appui.", 1500, "sql_lite_fan", 12, 267, "bases.example/sqlite-prod"),
  c(13, "Pourquoi nous avons abandonné les micro-services (et ce que nous avons gardé)", "Du monolithe modulaire aux frontières claires : un bilan chiffré après deux ans de migration.", 990, "archi_matt", 13, 301, "archi.example/monolithe-modulaire"),
  c(14, "Accessibilité web : les cinq erreurs que l'on retrouve partout", "Contrastes, focus, libellés : des corrections rapides qui changent l'expérience de millions de personnes.", 430, "a11y_nora", 14, 64, "a11y.example/erreurs"),
  c(15, "Projet : un éditeur de diagrammes collaboratif qui fonctionne hors-ligne", "Synchronisation par CRDT, export en SVG et zéro compte à créer. Retours bienvenus avant la première version.", 360, "diagram_dev", 15, 38, "forge.example/diagram"),
  c(16, "CSS moderne : ce que vous pouvez enfin faire sans JavaScript", "Conteneurs, sélecteurs relationnels, animations liées au défilement : le point sur ce qui est prêt pour la production.", 780, "css_wizard", 17, 119, "css.example/sans-js"),
  c(17, "Les bases de données vectorielles sont-elles vraiment nécessaires ?", "Un regard critique sur un outil à la mode, avec des cas où une simple recherche plein texte fait mieux.", 610, "vec_skeptic", 19, 173, "bases.example/vectorielles"),
  c(18, "Comment j'ai réduit de 70 % la taille de mon bundle JavaScript", "Analyse des dépendances, chargement différé et quelques suppressions courageuses : la méthode pas à pas.", 520, "perf_nerd", 22, 77, "perf.example/bundle"),
  c(19, "Guide pratique : monter son premier cluster Kubernetes à la maison", "Matériel, réseau et pièges classiques pour apprendre sans exploser sa facture d'électricité.", 410, "homelab_ines", 30, 56, "homelab.example/k8s"),
  c(20, "Pourquoi les tests de bout en bout échouent (et comment les rendre fiables)", "Données instables, attentes implicites, environnements partagés : un plan pour en finir avec les tests qui clignotent.", 870, "qa_samir", 36, 142, "qualite.example/e2e"),
  c(21, "Open source : comment financer un projet sans épuiser ses mainteneurs", "Sponsoring, double licence, offres hébergées : ce qui marche, et ce qui crée de nouveaux problèmes.", 1300, "foss_clara", 41, 224, "oss.example/financement"),
  c(22, "Retour sur dix ans de Git : ce que l'on fait encore de travers", "Historique illisible, branches éternelles, messages de commit vides : quelques habitudes à changer dès demain.", 640, "git_pro", 48, 98, "git.example/dix-ans"),
  c(23, "Projet : un terminal accéléré par GPU, écrit en Zig", "Rendu fluide, ligatures et configuration en un seul fichier. Premiers benchmarks et feuille de route.", 990, "zig_tamer", 55, 131, "forge.example/terminal-zig"),
  c(24, "Les designers peuvent-ils (vraiment) coder ? Trois ans de pratique", "Ce que le code a changé dans ma façon de concevoir des interfaces, et ce qu'il ne remplacera jamais.", 470, "ux_coder", 62, 88, "design.example/designers-code"),
  c(25, "Sécurité : l'authentification sans mot de passe en pratique", "Passkeys, récupération de compte, appareils partagés : les cas limites que la documentation oublie.", 1050, "passkey_pat", 71, 187, "secu.example/passkeys"),
  c(26, "Pourquoi votre API REST a besoin d'une vraie stratégie de versionnement", "Rompre la compatibilité sans casser vos clients : méthodes, calendrier et communication.", 390, "api_artisan", 84, 52, "api.example/versions"),
  c(27, "Compilateurs : écrire un langage de programmation en un week-end", "De l'analyseur lexical à la génération de code, un projet minimal pour comprendre ce qui se passe sous le capot.", 820, "lang_hacker", 96, 109, "langages.example/week-end"),
  c(28, "Observabilité : arrêtez de collecter des logs que personne ne lit", "Trois questions à se poser avant d'ajouter une ligne de journal ou un tableau de bord de plus.", 560, "ops_mia", 112, 93, "ops.example/logs-utiles"),
  c(29, "Les erreurs de débutant en conception de bases de données", "Clés naturelles, colonnes fourre-tout, index oubliés : relecture d'un schéma réel avant et après correction.", 300, "schema_sam", 130, 41, "bases.example/erreurs-schema"),
  c(30, "Une introduction en douceur aux systèmes distribués", "Pannes partielles, horloges, consensus : les idées essentielles expliquées sans jargon inutile.", 710, "consensus_kim", 150, 76, "systemes.example/introduction"),
];

const AVATAR_POOL = ["AK", "MB", "SD", "LN", "YO", "CB", "TM", "FA"];

/** Initiales fictives des participants, déduites de l'identifiant de la contribution. */
export function getParticipants(item) {
  const count = item.comments > 250 ? 3 : 2;
  const initials = Array.from(
    { length: count },
    (_, i) => AVATAR_POOL[(item.id * 3 + i * 2) % AVATAR_POOL.length],
  );
  return { initials, extra: Math.max(1, Math.round(item.comments / 28)) };
}
