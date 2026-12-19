import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles } from "lucide-react";

/** Espace réservé pour une section pas encore développée, facile à remplacer plus tard. */
export default function SectionPlaceholder({
  Icon = Sparkles,
  title,
  heading = "Cette section est en préparation.",
  message = "Nous travaillons actuellement sur cette fonctionnalité afin de vous proposer une meilleure expérience. Revenez bientôt !",
}) {
  return (
    <section className="placeholder" aria-labelledby="placeholder-title">
      <motion.div
        className="container placeholder__card"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="placeholder__art" aria-hidden="true">
          <span className="placeholder__ring placeholder__ring--outer" />
          <span className="placeholder__ring placeholder__ring--inner" />
          <span className="placeholder__icon">
            <Icon size={28} />
          </span>
        </div>
        <h1 id="placeholder-title" className="placeholder__title">
          {title}
        </h1>
        <h2 className="placeholder__heading">{heading}</h2>
        <p className="placeholder__message">{message}</p>
        <Link to="/" className="btn btn--primary">
          <ArrowLeft size={16} aria-hidden="true" />
          Retour à l'accueil
        </Link>
      </motion.div>
    </section>
  );
}
