"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type ToastVariant = "success" | "error" | "warning" | "info";

export interface ToastInput {
  title: string;
  description?: string;
  variant?: ToastVariant;
  durationMs?: number;
}

export interface ToastRecord extends ToastInput {
  id: string;
  variant: ToastVariant;
}

interface ToastContextValue {
  toast: (input: ToastInput) => string;
  dismiss: (id: string) => void;
  dismissAll: () => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const ACCENT_CLASSES: Record<ToastVariant, string> = {
  success: "bg-paddy",
  error: "bg-terracotta",
  warning: "bg-harvest-amber",
  info: "bg-ink",
};

const ICON_CLASSES: Record<ToastVariant, string> = {
  success: "text-paddy",
  error: "text-terracotta",
  warning: "text-harvest-amber",
  info: "text-ink",
};

function ToastIcon({ variant }: { variant: ToastVariant }) {
  const iconClass = cn("h-4 w-4 shrink-0 mt-0.5", ICON_CLASSES[variant]);
  if (variant === "success") {
    return <CheckCircle2 className={iconClass} aria-hidden="true" />;
  }
  if (variant === "error") {
    return <AlertCircle className={iconClass} aria-hidden="true" />;
  }
  if (variant === "warning") {
    return <AlertTriangle className={iconClass} aria-hidden="true" />;
  }
  return <Info className={iconClass} aria-hidden="true" />;
}

export function ToastItem({
  item,
  onDismiss,
}: {
  item: ToastRecord;
  onDismiss: (id: string) => void;
}) {
  return (
    <div
      role="status"
      className="pointer-events-auto relative overflow-hidden rounded-xl bg-card border border-warm shadow-modal p-3.5 pl-4 animate-toast-enter"
    >
      <span
        className={cn("absolute left-0 top-0 bottom-0 w-1", ACCENT_CLASSES[item.variant])}
        aria-hidden="true"
      />
      <div className="flex items-start gap-2.5">
        <ToastIcon variant={item.variant} />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-ink leading-snug">{item.title}</p>
          {item.description && (
            <p className="mt-0.5 text-xs text-ink-muted leading-relaxed">
              {item.description}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => onDismiss(item.id)}
          aria-label="Dismiss notification"
          className="inline-flex h-6 w-6 items-center justify-center rounded-md text-ink-muted hover:bg-linen hover:text-ink transition-colors cursor-pointer shrink-0"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);
  const timersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  const dismiss = useCallback((id: string) => {
    const existingTimer = timersRef.current.get(id);
    if (existingTimer) {
      clearTimeout(existingTimer);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const dismissAll = useCallback(() => {
    timersRef.current.forEach((timer) => clearTimeout(timer));
    timersRef.current.clear();
    setToasts([]);
  }, []);

  const toast = useCallback(
    ({ title, description, variant = "info", durationMs = 4500 }: ToastInput) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      const record: ToastRecord = { id, title, description, variant, durationMs };

      setToasts((prev) => [...prev.slice(-4), record]);

      if (durationMs > 0) {
        const timer = setTimeout(() => {
          dismiss(id);
        }, durationMs);
        timersRef.current.set(id, timer);
      }

      return id;
    },
    [dismiss]
  );

  useEffect(() => {
    const activeTimers = timersRef.current;
    return () => {
      activeTimers.forEach((timer) => clearTimeout(timer));
      activeTimers.clear();
    };
  }, []);

  const contextValue = useMemo(
    () => ({ toast, dismiss, dismissAll }),
    [toast, dismiss, dismissAll]
  );

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="false"
        className="fixed bottom-4 right-4 z-50 flex flex-col gap-2.5 w-[calc(100%-2rem)] sm:w-full sm:max-w-sm pointer-events-none"
      >
        {toasts.map((item) => (
          <ToastItem key={item.id} item={item} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}
