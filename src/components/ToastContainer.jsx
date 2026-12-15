import React from 'react';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';

const TYPE_STYLES = {
  success: {
    bg: 'bg-[#FFFFFF]',
    border: 'border-[#66D9C1]',
    iconBg: 'bg-[#E6FAF6] text-[#116957]',
    Icon: CheckCircle2,
  },
  warning: {
    bg: 'bg-[#FFFFFF]',
    border: 'border-[#F4C95D]',
    iconBg: 'bg-[#FEF7E2] text-[#7D5A04]',
    Icon: AlertTriangle,
  },
  error: {
    bg: 'bg-[#FFFFFF]',
    border: 'border-[#FFBFA3]',
    iconBg: 'bg-[#FFF0E9] text-[#7A3316]',
    Icon: AlertTriangle,
  },
  info: {
    bg: 'bg-[#FFFFFF]',
    border: 'border-[#E9E2F0]',
    iconBg: 'bg-[#E9E2F0] text-[#21152E]',
    Icon: Info,
  },
};

export default function ToastContainer({ toasts, onDismiss }) {
  if (!toasts.length) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const style = TYPE_STYLES[toast.type] || TYPE_STYLES.info;
        const Icon = style.Icon;
        return (
          <div
            key={toast.id}
            className={`pointer-events-auto animate-fade-up flex items-start gap-3 rounded-2xl border-2 ${style.border} ${style.bg} p-3.5 shadow-[0_12px_30px_rgba(33,21,46,0.12)]`}
          >
            <div className={`p-2 rounded-xl shrink-0 ${style.iconBg}`}>
              <Icon className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0 pt-0.5">
              {toast.title && (
                <p className="text-sm font-semibold text-[#21152E] leading-tight">
                  {toast.title}
                </p>
              )}
              <p className="text-xs text-[#59496B] mt-0.5 leading-relaxed">
                {toast.message}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              className="p-1 rounded-lg text-[#7D6C91] hover:text-[#21152E] hover:bg-[#F8F6FA] transition-colors"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
