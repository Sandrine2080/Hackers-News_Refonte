import { useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Info, Search, TriangleAlert, X } from "lucide-react";

const MIN_LENGTH = 2;

/**
 * Barre de recherche : saisie, validation et états d'interface.
 * Aucun moteur de recherche n'est connecté : on l'indique au lieu de simuler des résultats.
 */
export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState("");
  const [status, setStatus] = useState("idle"); // idle | invalid | unavailable
  const inputRef = useRef(null);
  const messageId = useId();

  const handleSubmit = (event) => {
    event.preventDefault();
    const value = query.trim();
    if (value.length < MIN_LENGTH) {
      setStatus("invalid");
      inputRef.current?.focus();
      return;
    }
    setSubmitted(value);
    setStatus("unavailable");
  };

  const handleChange = (event) => {
    setQuery(event.target.value);
    if (status === "invalid") setStatus("idle");
  };

  const clear = () => {
    setQuery("");
    setStatus("idle");
    inputRef.current?.focus();
  };

  return (
    <div className="search-wrap">
      <form className="search" role="search" onSubmit={handleSubmit} noValidate>
        <Search className="search__icon" size={20} aria-hidden="true" />
        <input
          ref={inputRef}
          className="search__input"
          type="search"
          name="q"
          value={query}
          onChange={handleChange}
          placeholder="Rechercher un projet, un sujet ou une discussion..."
          aria-label="Rechercher un projet, un sujet ou une discussion"
          aria-describedby={status === "idle" ? undefined : messageId}
          aria-invalid={status === "invalid"}
          autoComplete="off"
          enterKeyHint="search"
        />
        {query && (
          <button type="button" className="search__clear" onClick={clear} aria-label="Effacer la recherche">
            <X size={16} aria-hidden="true" />
          </button>
        )}
        <button type="submit" className="btn btn--primary search__submit">
          Rechercher
        </button>
      </form>

      <div id={messageId} className="search__feedback" role="status" aria-live="polite">
        <AnimatePresence mode="wait">
          {status === "invalid" && (
            <motion.p
              key="invalid"
              className="search__message search__message--warning"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
            >
              <TriangleAlert size={16} aria-hidden="true" />
              Saisissez au moins {MIN_LENGTH} caractères pour lancer une recherche.
            </motion.p>
          )}
          {status === "unavailable" && (
            <motion.p
              key="unavailable"
              className="search__message"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
            >
              <Info size={16} aria-hidden="true" />
              La recherche n'est pas encore disponible : aucun moteur n'est connecté, « {submitted} » n'a donc pas été
              lancée.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
