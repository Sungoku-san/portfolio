import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Info } from 'lucide-react';

interface ToastItem {
  id: number;
  message: string;
  detail?: string;
  tone: 'emerald' | 'cyan';
}

interface ToastContextValue {
  showToast: (message: string, detail?: string, tone?: 'emerald' | 'cyan') => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

let toastSeq = 0;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = useCallback(
    (message: string, detail?: string, tone: 'emerald' | 'cyan' = 'emerald') => {
      const id = ++toastSeq;
      setToasts((prev) => [...prev.slice(-2), { id, message, detail, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 2800);
    },
    []
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed bottom-6 right-6 z-[70] flex max-w-sm flex-col gap-2.5"
      >
        <AnimatePresence mode="popLayout">
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.97 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto flex items-start gap-3 rounded-xl border border-white/[0.12] bg-[#0B0E14]/90 px-4 py-3 shadow-2xl shadow-black/60 backdrop-blur-xl"
            >
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                  toast.tone === 'emerald'
                    ? 'bg-emerald-500/15 text-emerald-400'
                    : 'bg-cyan-400/15 text-cyan-300'
                }`}
              >
                {toast.tone === 'emerald' ? (
                  <Check className="h-3 w-3" />
                ) : (
                  <Info className="h-3 w-3" />
                )}
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#F8FAFC]">{toast.message}</p>
                {toast.detail && (
                  <p className="mt-0.5 truncate font-mono text-[11px] text-[#94A3B8]">
                    {toast.detail}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return ctx;
}
