import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ContributionCard from "./ContributionCard";
import FilterTabs from "./FilterTabs";
import Pagination from "./Pagination";
import Toast from "./Toast";
import { CONTRIBUTIONS, FILTERS } from "../data/contributions";
import { usePersistentSet } from "../hooks/usePersistentSet";
import { useToast } from "../hooks/useToast";

const PAGE_SIZE = 10;
const DAY = 24;
const WEEK = 24 * 7;

/** Applique le filtre : « Plus récents » trie par date, les « Top » par points sur la période. */
function selectContributions(filter) {
  if (filter === "recent") return [...CONTRIBUTIONS].sort((a, b) => a.hoursAgo - b.hoursAgo);
  const limit = filter === "day" ? DAY : WEEK;
  return CONTRIBUTIONS.filter((item) => item.hoursAgo <= limit).sort(
    (a, b) => b.points - a.points || a.hoursAgo - b.hoursAgo,
  );
}

export default function ContributionList() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const [filter, setFilter] = useState("day");
  const [page, setPage] = useState(1);
  const [hiddenIds, setHiddenIds] = useState(() => new Set());
  const [savedIds, toggleSaved] = usePersistentSet("hackerlab:saved");
  const { toast, showToast, dismissToast } = useToast();

  const visible = useMemo(
    () => selectContributions(filter).filter((item) => !hiddenIds.has(item.id)),
    [filter, hiddenIds],
  );
  const pageCount = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const firstRank = (currentPage - 1) * PAGE_SIZE;
  const pageItems = visible.slice(firstRank, firstRank + PAGE_SIZE);
  const filterLabel = FILTERS.find(({ id }) => id === filter).label;

  const changeFilter = (next) => {
    setFilter(next);
    setPage(1);
  };

  const changePage = (next) => {
    setPage(next);
    sectionRef.current?.scrollIntoView?.({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  };

  const restore = (ids) =>
    setHiddenIds((current) => {
      const next = new Set(current);
      ids.forEach((id) => next.delete(id));
      return next;
    });

  const handleHide = (item) => {
    setHiddenIds((current) => new Set(current).add(item.id));
    showToast({ message: "Contribution masquée.", actionLabel: "Annuler", onAction: () => restore([item.id]) });
  };

  const handleShare = async (item) => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: item.title, text: item.description, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      showToast({ message: "Lien copié dans le presse-papiers." });
    } catch (error) {
      if (error?.name === "AbortError") return;
      showToast({ message: "Impossible de partager ou de copier le lien." });
    }
  };

  return (
    <section ref={sectionRef} className="contributions" aria-labelledby="contributions-title">
      <div className="container">
        <motion.header
          className="contributions__header"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <h2 id="contributions-title" className="contributions__title">
              Contributions populaires
            </h2>
            <p className="contributions__subtitle">Les discussions qui animent la communauté.</p>
          </div>
          <FilterTabs active={filter} onChange={changeFilter} />
        </motion.header>

        <p className="sr-only" role="status">
          {visible.length} contributions, filtre « {filterLabel} », page {currentPage} sur {pageCount}.
        </p>

        {pageItems.length > 0 ? (
          <ol className="contributions__list" key={`${filter}-${currentPage}`}>
            <AnimatePresence initial={false}>
              {pageItems.map((item, index) => (
                <ContributionCard
                  key={item.id}
                  item={item}
                  rank={firstRank + index + 1}
                  position={index}
                  saved={savedIds.has(item.id)}
                  onToggleSave={toggleSaved}
                  onHide={handleHide}
                  onShare={handleShare}
                />
              ))}
            </AnimatePresence>
          </ol>
        ) : (
          <p className="contributions__empty">Aucune contribution à afficher pour le moment.</p>
        )}

        <Pagination page={currentPage} pageCount={pageCount} onChange={changePage} />

        <div className="contributions__footer">
          {hiddenIds.size > 0 && (
            <button type="button" className="link-btn" onClick={() => restore([...hiddenIds])}>
              Réafficher les contributions masquées ({hiddenIds.size})
            </button>
          )}
          <p className="contributions__note">
            Contenus d'exemple : titres, chiffres et adresses sont fictifs et ne renvoient à aucun site réel.
          </p>
        </div>
      </div>

      <Toast toast={toast} onDismiss={dismissToast} />
    </section>
  );
}
