import { Link } from "react-router-dom";
import Logo from "./Logo";
import FooterColumn from "./FooterColumn";
import { FOOTER_COLUMNS } from "../data/navigation";
import { SOCIAL_LINKS } from "../config";
import { useMediaQuery } from "../hooks/useMediaQuery";

export default function Footer() {
  const isMobile = useMediaQuery("(max-width: 640px)");
  const socials = SOCIAL_LINKS.filter(({ url }) => url);

  return (
    <footer className="footer">
      <div className="container footer__top">
        <div className="footer__brand">
          <Link to="/" aria-label="HackerLab, retour à l'accueil">
            <Logo />
          </Link>
          <p className="footer__about">
            HackerLab, la communauté qui rassemble les passionnés de technologie, les créateurs et les bâtisseurs de
            demain.
          </p>
          <Link to="/a-propos" className="footer__more">
            À propos
          </Link>
        </div>

        <div className="footer__columns">
          {FOOTER_COLUMNS.map((column) => (
            <FooterColumn key={column.title} {...column} collapsible={isMobile} />
          ))}
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {new Date().getFullYear()} HackerLab. Tous droits réservés.</p>
        {socials.length > 0 && (
          <ul className="footer__social">
            {socials.map(({ id, label, url, Icon }) => (
              <li key={id}>
                <a href={url} target="_blank" rel="noopener noreferrer" aria-label={label}>
                  <Icon size={18} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </footer>
  );
}
