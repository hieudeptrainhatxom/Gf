import React from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ToastStack: React.FC = () => {
  const { toasts, dismissToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed top-16 md:top-20 right-3 md:right-4 z-50 flex flex-col gap-2 w-[calc(100vw-1.5rem)] sm:w-96 pointer-events-none"
    >
      {toasts.map((toast) => {
        const styleMap = {
          success: 'bg-[#132219] text-white border-[#1B6B3A]',
          error: 'bg-[#7F1D1D] text-white border-[#991B1B]',
          info: 'bg-white text-[#132219] border-[#1B6B3A] shadow-lg',
        };
        const Icon =
          toast.type === 'success'
            ? CheckCircle2
            : toast.type === 'error'
            ? AlertCircle
            : Info;

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto px-4 py-3 rounded-xl border flex items-start gap-3 shadow-md ${styleMap[toast.type]}`}
          >
            <Icon className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm font-medium flex-1 leading-snug">{toast.text}</p>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="p-0.5 opacity-75 hover:opacity-100"
              aria-label="Đóng thông báo"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
