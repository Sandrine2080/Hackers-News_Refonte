import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { ORIGINAL_SITE_URL } from "../config";

/** Petite barre supérieure : le bouton « Avant » ouvre le site original dans un nouvel onglet. */
export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <motion.a
          className="topbar__button"
          href={ORIGINAL_SITE_URL}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.97 }}
        >
          <ArrowLeft size={14} aria-hidden="true" />
          Avant
        </motion.a>
        <span className="topbar__hint">Version d'origine du site, avant la refonte</span>
      </div>
    </div>
  );
}
