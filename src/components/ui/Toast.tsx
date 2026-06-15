'use client';

import { useEffect, useState } from 'react';
import { CheckCircle, XCircle, AlertTriangle, Info } from 'lucide-react';

export interface ToastData {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
}

interface ToastProps {
  toasts: ToastData[];
  onRemove: (id: string) => void;
}

const icons = {
  success: <CheckCircle size={18} className="text-mint" />,
  error: <XCircle size={18} className="text-ember" />,
  warning: <AlertTriangle size={18} className="text-rose" />,
  info: <Info size={18} className="text-amber" />,
};

const borderColors = {
  success: 'border-mint/30',
  error: 'border-ember/30',
  warning: 'border-rose/30',
  info: 'border-amber/30',
};

function ToastItem({ toast, onRemove }: { toast: ToastData; onRemove: (id: string) => void }) {
  useEffect(() => {
    const timer = setTimeout(() => onRemove(toast.id), 4000);
    return () => clearTimeout(timer);
  }, [toast.id, onRemove]);

  return (
    <div
      className={`
        flex items-center gap-3 px-4 py-3 rounded-xl
        glass-panel border ${borderColors[toast.type]}
        animate-[slideInRight_0.3s_ease-out]
      `}
    >
      {icons[toast.type]}
      <span className="text-sm text-ivory">{toast.message}</span>
    </div>
  );
}

export default function Toast({ toasts, onRemove }: ToastProps) {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2 max-w-sm">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onRemove={onRemove} />
      ))}
    </div>
  );
}

// Simple toast hook helper
let toastListeners: ((toast: { type: ToastData['type']; message: ToastData['message'] }) => void)[] = [];

export function addToast(toast: { type: ToastData['type']; message: ToastData['message'] }) {
  toastListeners.forEach((fn) => fn(toast));
}

export function useToastListener() {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  useEffect(() => {
    const listener = (toast: { type: ToastData['type']; message: ToastData['message'] }) => {
      const id = Date.now().toString();
      setToasts((prev) => [...prev, { ...toast, id }]);
    };
    toastListeners.push(listener);
    return () => {
      toastListeners = toastListeners.filter((l) => l !== listener);
    };
  }, []);

  const remove = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return { toasts, remove };
}
