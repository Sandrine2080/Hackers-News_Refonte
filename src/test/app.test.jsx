import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import App from "../App";
import { CONTRIBUTIONS } from "../data/contributions";
import { ORIGINAL_SITE_URL } from "../config";

const renderApp = (route = "/") =>
  render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  );

const cards = () => screen.getAllByRole("listitem").filter((li) => li.classList.contains("card"));

describe("Bouton « Avant »", () => {
  it("ouvre le site original dans un nouvel onglet", () => {
    renderApp();
    const link = screen.getByRole("link", { name: "Avant" });
    expect(link).toHaveAttribute("href", ORIGINAL_SITE_URL);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
  });
});

describe("Hero", () => {
  it("affiche le titre exact et aucune statistique", () => {
    renderApp();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Là où les idées tech deviennent des projets.");
    const hero = screen.getByRole("region", { name: /idées tech/ });
    expect(within(hero).queryByText(/150k|membres|startups/i)).not.toBeInTheDocument();
  });
});

describe("Recherche", () => {
  it("signale une saisie trop courte", async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getByRole("button", { name: "Rechercher" }));
    expect(screen.getByText(/Saisissez au moins 2 caractères/)).toBeInTheDocument();
    expect(screen.getByRole("searchbox")).toHaveFocus();
  });

  it("indique honnêtement qu'aucun moteur n'est connecté", async () => {
    const user = userEvent.setup();
    renderApp();
    await user.type(screen.getByRole("searchbox"), "rust{Enter}");
    expect(screen.getByText(/n'est pas encore disponible/)).toHaveTextContent("« rust »");
    await user.click(screen.getByRole("button", { name: "Effacer la recherche" }));
    expect(screen.getByRole("searchbox")).toHaveValue("");
  });
});

describe("Contributions populaires", () => {
  it("affiche Top 24h par défaut, 10 cartes par page", () => {
    renderApp();
    expect(screen.getByRole("button", { name: "Top 24h" })).toHaveAttribute("aria-pressed", "true");
    expect(cards()).toHaveLength(10);
  });

  it("change de filtre et recalcule la pagination", async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getByRole("button", { name: "Top semaine" }));
    expect(screen.getByRole("button", { name: "Top semaine" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getAllByRole("button", { name: /^Page \d$/ })).toHaveLength(3);

    await user.click(screen.getByRole("button", { name: "Plus récents" }));
    expect(within(cards()[0]).getByText(/il y a 2 heures/)).toBeInTheDocument();
  });

  it("navigue entre les pages et continue la numérotation", async () => {
    const user = userEvent.setup();
    renderApp();
    expect(screen.getByRole("button", { name: "Page précédente" })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "Page suivante" }));
    expect(within(cards()[0]).getByText("11")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Page 2" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("button", { name: "Page suivante" })).toBeDisabled();
  });

  it("enregistre une contribution et conserve le choix", async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(within(cards()[0]).getByRole("button", { name: /^Enregistrer/ }));
    const saved = within(cards()[0]).getByRole("button", { name: /^Retirer/ });
    expect(saved).toHaveAttribute("aria-pressed", "true");
    expect(JSON.parse(window.localStorage.getItem("hackerlab:saved"))).toHaveLength(1);
    await user.click(saved);
    expect(within(cards()[0]).getByRole("button", { name: /^Enregistrer/ })).toHaveAttribute("aria-pressed", "false");
  });

  it("masque une contribution puis permet de l'annuler", async () => {
    const user = userEvent.setup();
    renderApp();
    const title = within(cards()[0]).getByRole("heading", { level: 3 }).textContent;
    await user.click(within(cards()[0]).getByRole("button", { name: /^Masquer/ }));
    await waitFor(() => expect(screen.queryByText(title)).not.toBeInTheDocument());
    await user.click(screen.getByRole("button", { name: "Annuler" }));
    expect(await screen.findByText(title)).toBeInTheDocument();
  });

  it("copie le lien au partage quand le partage natif est absent", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue();
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
    renderApp();
    await user.click(within(cards()[0]).getByRole("button", { name: /^Partager/ }));
    expect(await screen.findByText("Lien copié dans le presse-papiers.")).toBeInTheDocument();
    expect(writeText).toHaveBeenCalledOnce();
  });

  it("utilise uniquement des données fictives (domaines .example)", () => {
    expect(CONTRIBUTIONS.every(({ domain }) => domain.split("/")[0].endsWith(".example"))).toBe(true);
  });
});

describe("Navigation et sections à venir", () => {
  it("affiche l'espace réservé d'une section non développée", () => {
    renderApp("/communaute");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Communauté");
    expect(screen.getByText("Cette section est en préparation.")).toBeInTheDocument();
  });

  it("affiche « Page introuvable » pour une adresse inconnue", () => {
    renderApp("/n-importe-quoi");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Page introuvable");
  });

  it("ouvre et ferme le menu mobile (clic puis Échap)", async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getByRole("button", { name: "Ouvrir le menu" }));
    expect(screen.getByRole("button", { name: "Fermer le menu" })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("navigation", { name: "Navigation mobile" })).toBeInTheDocument();
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("navigation", { name: "Navigation mobile" })).not.toBeInTheDocument());
  });

  it("naviguer via la navbar change la page active", async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(within(screen.getByRole("navigation", { name: "Navigation principale" })).getByRole("link", { name: "Emplois" }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Emplois");
  });
});

describe("Footer", () => {
  it("contient les liens demandés et aucun réseau social sans URL", () => {
    renderApp();
    const footer = screen.getByRole("contentinfo");
    ["Discussions", "Projets", "Membres", "Événements", "Articles", "Guides", "Conseils", "FAQ", "Conditions d'utilisation", "Confidentialité", "Contact"].forEach(
      (label) => expect(within(footer).getByRole("link", { name: label })).toBeInTheDocument(),
    );
    expect(within(footer).queryByLabelText(/sur (X|GitHub|Discord)/)).not.toBeInTheDocument();
  });

  it("devient un accordéon sur mobile", async () => {
    const user = userEvent.setup();
    window.matchMedia = vi.fn((query) => ({
      matches: query === "(max-width: 640px)",
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    renderApp();
    const footer = screen.getByRole("contentinfo");
    expect(within(footer).queryByRole("link", { name: "Guides" })).not.toBeInTheDocument();
    await user.click(within(footer).getByRole("button", { name: "Ressources" }));
    expect(within(footer).getByRole("link", { name: "Guides" })).toBeInTheDocument();
  });
});
