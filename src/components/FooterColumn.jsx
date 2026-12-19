import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

function LinkList({ links, id }) {
  return (
    <ul id={id} className="footer__links">
      {links.map(({ label, to }) => (
        <li key={to}>
          <Link to={to}>{label}</Link>
        </li>
      ))}
    </ul>
  );
}

/** Colonne de liens : toujours ouverte sur grand écran, en accordéon sur mobile. */
export default function FooterColumn({ title, links, collapsible }) {
  const [open, setOpen] = useState(false);
  const listId = useId();

  if (!collapsible) {
    return (
      <nav className="footer__column" aria-label={title}>
        <h3 className="footer__heading">{title}</h3>
        <LinkList links={links} />
      </nav>
    );
  }

  return (
    <nav className="footer__column footer__column--accordion" aria-label={title}>
      <h3 className="footer__heading">
        <button type="button" className="footer__toggle" aria-expanded={open} aria-controls={listId} onClick={() => setOpen((v) => !v)}>
          {title}
          <ChevronDown size={18} className={open ? "is-open" : ""} aria-hidden="true" />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            style={{ overflow: "hidden" }}
          >
            <LinkList links={links} id={listId} />
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
