import { motion } from "framer-motion";
import { FILTERS } from "../data/contributions";

export default function FilterTabs({ active, onChange }) {
  return (
    <div className="filters" role="group" aria-label="Trier les contributions">
      {FILTERS.map(({ id, label }) => {
        const isActive = id === active;
        return (
          <button
            key={id}
            type="button"
            className={`filters__button${isActive ? " is-active" : ""}`}
            aria-pressed={isActive}
            onClick={() => onChange(id)}
          >
            {isActive && (
              <motion.span
                layoutId="filter-pill"
                className="filters__pill"
                transition={{ type: "spring", stiffness: 500, damping: 40 }}
              />
            )}
            <span className="filters__label">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
