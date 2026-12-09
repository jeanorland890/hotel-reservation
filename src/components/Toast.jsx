import { useCallback, useState } from "react";

const styles = {
  success: "bg-green-600",
  error: "bg-red-600",
  info: "bg-indigo-600",
  warning: "bg-amber-500",
};

// Hook : const { toasts, toast, close } = useToast();  toast("Message", "success")
// eslint-disable-next-line react-refresh/only-export-components
export function useToast(duration = 3000) {
  const [toasts, setToasts] = useState([]);
  const close = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const toast = useCallback((message, type = "info") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => close(id), duration);
  }, [duration, close]);
  return { toasts, toast, close };
}

export default function Toast({ toasts = [], onClose }) {
  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map((t) => (
        <div key={t.id} className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-white shadow-lg ${styles[t.type]}`}>
          <span>{t.message}</span>
          <button type="button" onClick={() => onClose?.(t.id)} className="opacity-80 hover:opacity-100">✕</button>
        </div>
      ))}
    </div>
  );
}
