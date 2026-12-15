import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

export default function ConfirmModal({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'danger',
  onConfirm,
  onCancel,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#21152E]/50 backdrop-blur-xs">
      <div className="animate-fade-up w-full max-w-md rounded-3xl bg-white border border-[#E9E2F0] shadow-[0_24px_60px_rgba(33,21,46,0.22)] p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                variant === 'danger'
                  ? 'bg-[#FFF0E9] text-[#9A3A15]'
                  : 'bg-[#FEF7E2] text-[#7D5A04]'
              }`}
            >
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#21152E]">{title}</h3>
              <p className="text-xs text-[#7D6C91] mt-0.5">Please confirm action</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="p-1.5 rounded-xl text-[#7D6C91] hover:text-[#21152E] hover:bg-[#F8F6FA] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="mt-4 text-sm text-[#4D3D60] leading-relaxed">{message}</p>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#21152E] bg-[#F8F6FA] hover:bg-[#E9E2F0] transition-colors cursor-pointer"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
              variant === 'danger'
                ? 'bg-[#FFBFA3] text-[#4E1A06] hover:bg-[#f7ae8e]'
                : 'bg-[#C5F36B] text-[#21152E] hover:bg-[#B5E853]'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
