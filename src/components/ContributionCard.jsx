import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Bookmark, Link2, MessageSquare, Share2 } from "lucide-react";
import AvatarStack, { Avatar } from "./AvatarStack";
import { getParticipants } from "../data/contributions";
import { formatComments, formatPoints, formatRelativeTime, getInitials } from "../utils/format";

const variants = {
  hidden: { opacity: 0, y: 18 },
  visible: (position) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: Math.min(position, 5) * 0.07 },
  }),
  exit: { opacity: 0, x: -28, transition: { duration: 0.2 } },
};

export default function ContributionCard({ item, rank, position, saved, onToggleSave, onHide, onShare }) {
  const { initials, extra } = getParticipants(item);

  return (
    <motion.li
      className="card"
      layout="position"
      custom={position}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      exit="exit"
      viewport={{ once: true, margin: "0px 0px -50px 0px" }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
    >
      <div className="card__rank" aria-hidden="true">
        {String(rank).padStart(2, "0")}
      </div>

      <div className="card__meta">
        <span className="tag tag--points">{formatPoints(item.points)} points</span>
        <span className="card__author">
          <Avatar initials={getInitials(item.author)} size="xs" index={item.id} />
          par {item.author}
        </span>
        <span aria-hidden="true" className="card__dot">•</span>
        <span>{formatRelativeTime(item.hoursAgo)}</span>
        <span aria-hidden="true" className="card__divider">|</span>
        <button type="button" className="link-btn" onClick={() => onHide(item)} aria-label={`Masquer « ${item.title} »`}>
          masquer
        </button>
      </div>

      <div className="card__actions">
        <motion.button
          type="button"
          className={`icon-btn${saved ? " is-saved" : ""}`}
          onClick={() => onToggleSave(item.id)}
          aria-pressed={saved}
          aria-label={saved ? `Retirer « ${item.title} » des enregistrés` : `Enregistrer « ${item.title} »`}
          whileTap={{ scale: 0.82 }}
        >
          <motion.span
            key={String(saved)}
            className="icon-btn__glyph"
            initial={saved ? { scale: 0.6 } : false}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 14 }}
          >
            <Bookmark size={18} fill={saved ? "currentColor" : "none"} aria-hidden="true" />
          </motion.span>
        </motion.button>
        <motion.button
          type="button"
          className="icon-btn"
          onClick={() => onShare(item)}
          aria-label={`Partager « ${item.title} »`}
          whileTap={{ scale: 0.82 }}
        >
          <Share2 size={18} aria-hidden="true" />
        </motion.button>
      </div>

      <h3 className="card__title">
        <Link to="/discussions">{item.title}</Link>
      </h3>
      <p className="card__description">{item.description}</p>

      <div className="card__foot">
        <Link to="/discussions" className="tag tag--comments">
          <MessageSquare size={13} aria-hidden="true" />
          {formatComments(item.comments)}
        </Link>
        <span className="card__domain">
          <Link2 size={14} aria-hidden="true" />
          {item.domain}
        </span>
      </div>

      <AvatarStack initials={initials} extra={extra} />
    </motion.li>
  );
}
