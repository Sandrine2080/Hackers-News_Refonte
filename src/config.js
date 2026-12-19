import { AtSign, GitBranch, MessagesSquare } from "lucide-react";

export const SITE_NAME = "Hacker News";

/** Destination du bouton « Avant » : le site original, avant la refonte. */
export const ORIGINAL_SITE_URL = "https://news.ycombinator.com/";

/**
 * Réseaux sociaux du pied de page.
 * Une icône n'est affichée que si `url` est renseignée (aucun lien fictif).
 */
export const SOCIAL_LINKS = [
  { id: "x", label: "HackerLab sur X", url: "", Icon: AtSign },
  { id: "github", label: "HackerLab sur GitHub", url: "", Icon: GitBranch },
  { id: "discord", label: "HackerLab sur Discord", url: "", Icon: MessagesSquare },
];
