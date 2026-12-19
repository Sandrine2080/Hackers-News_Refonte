import { ArrowLeft, ArrowRight } from "lucide-react";

export default function Pagination({ page, pageCount, onChange }) {
  if (pageCount <= 1) return null;

  return (
    <nav className="pagination" aria-label="Pagination des contributions">
      <button
        type="button"
        className="pagination__arrow"
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        aria-label="Page précédente"
      >
        <ArrowLeft size={20} aria-hidden="true" />
      </button>

      <ul className="pagination__dots">
        {Array.from({ length: pageCount }, (_, index) => {
          const number = index + 1;
          const isCurrent = number === page;
          return (
            <li key={number}>
              <button
                type="button"
                className={`pagination__dot${isCurrent ? " is-current" : ""}`}
                onClick={() => onChange(number)}
                aria-label={`Page ${number}`}
                aria-current={isCurrent ? "page" : undefined}
              />
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        className="pagination__arrow"
        onClick={() => onChange(page + 1)}
        disabled={page === pageCount}
        aria-label="Page suivante"
      >
        <ArrowRight size={20} aria-hidden="true" />
      </button>
    </nav>
  );
}
