import { useCallback, useEffect, useState } from "react";

const DURATION = 5000;

/** Notification unique et temporaire, avec une action facultative (ex. « Annuler »). */
export function useToast() {
  const [toast, setToast] = useState(null);

  const showToast = useCallback((next) => setToast({ id: Date.now() + Math.random(), ...next }), []);
  const dismissToast = useCallback(() => setToast(null), []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), DURATION);
    return () => clearTimeout(timer);
  }, [toast]);

  return { toast, showToast, dismissToast };
}
