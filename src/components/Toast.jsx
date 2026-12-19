import { AnimatePresence, motion } from "framer-motion";

export default function Toast({ toast, onDismiss }) {
  const handleAction = () => {
    toast.onAction?.();
    onDismiss();
  };

  return (
    <div className="toast-region" role="status" aria-live="polite">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            className="toast"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.22 }}
          >
            <span>{toast.message}</span>
            {toast.actionLabel && (
              <button type="button" className="toast__action" onClick={handleAction}>
                {toast.actionLabel}
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
