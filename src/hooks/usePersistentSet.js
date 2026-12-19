import { useCallback, useEffect, useState } from "react";

function readStored(key) {
  try {
    const raw = window.localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

/** Ensemble d'identifiants conservé dans localStorage (ex. contributions enregistrées). */
export function usePersistentSet(key) {
  const [values, setValues] = useState(() => readStored(key));

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify([...values]));
    } catch {
      /* stockage indisponible : l'état reste valable pour la session */
    }
  }, [key, values]);

  const toggle = useCallback((id) => {
    setValues((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  return [values, toggle];
}
