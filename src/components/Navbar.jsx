import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Plus, X } from "lucide-react";
import Logo from "./Logo";
import { NAV_LINKS } from "../data/navigation";

const MENU_ID = "menu-mobile";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <motion.header
      className={`navbar${scrolled ? " navbar--scrolled" : ""}`}
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container navbar__row">
        <Link to="/" className="navbar__brand" aria-label="HackerLab, retour à l'accueil" onClick={closeMenu}>
          <Logo />
        </Link>

        <nav className="navbar__nav" aria-label="Navigation principale">
          {NAV_LINKS.map(({ label, to }) => (
            <NavLink key={to} to={to} end className="navbar__link">
              {({ isActive }) => (
                <>
                  <span>{label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="navbar__indicator"
                      transition={{ type: "spring", stiffness: 500, damping: 38 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="navbar__actions">
          <Link to="/connexion" className="btn btn--ghost navbar__login">
            Connexion
          </Link>
          <Link to="/publier" className="btn btn--primary">
            <Plus size={16} aria-hidden="true" />
            Publier
          </Link>
          <button
            type="button"
            className="navbar__burger"
            aria-expanded={menuOpen}
            aria-controls={MENU_ID}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.div
            id={MENU_ID}
            className="navbar__mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <nav className="container navbar__mobile-inner" aria-label="Navigation mobile">
              {NAV_LINKS.map(({ label, to }) => (
                <NavLink key={to} to={to} end className="navbar__mobile-link" onClick={closeMenu}>
                  {label}
                </NavLink>
              ))}
              <Link to="/connexion" className="navbar__mobile-link" onClick={closeMenu}>
                Connexion
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
