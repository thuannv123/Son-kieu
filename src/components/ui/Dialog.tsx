"use client";

import { useEffect } from "react";

interface DialogProps {
  open:          boolean;
  title?:        string;
  message:       string;
  type?:         "alert" | "confirm";
  danger?:       boolean;
  confirmLabel?: string;
  cancelLabel?:  string;
  onConfirm:     () => void;
  onClose:       () => void;
}

export default function Dialog({
  open, title, message, type = "confirm", danger = false,
  confirmLabel, cancelLabel = "Hủy",
  onConfirm, onClose,
}: DialogProps) {
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "Enter")  onConfirm();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, onConfirm]);

  if (!open) return null;

  const isAlert      = type === "alert";
  const defaultLabel = isAlert ? "Đã hiểu" : (danger ? "Xóa" : "Xác nhận");
  const label        = confirmLabel ?? defaultLabel;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
      onClick={onClose}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" />

      {/* Panel — Keemala: 35px radius card */}
      <div
        className="relative w-full max-w-sm overflow-hidden rounded-[28px] bg-white shadow-float ring-1 ring-ink/5"
        onClick={e => e.stopPropagation()}
      >
        {/* Icon + title */}
        <div className="px-6 pt-7 pb-4">
          <div className={`mb-5 flex h-11 w-11 items-center justify-center rounded-full ${
            danger ? "bg-red-50" : isAlert ? "bg-sun-50" : "bg-jade-50"
          }`}>
            {isAlert ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                stroke={danger ? "#ef4444" : "#C9642A"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
            ) : danger ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                stroke="#1F6B57" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
            )}
          </div>

          {title && (
            <p className="mb-1.5 font-display text-[21px] font-medium tracking-[-0.015em] text-ink">
              {title}
            </p>
          )}
          <p className="whitespace-pre-line text-[15px] leading-relaxed text-[#5A6762]">
            {message}
          </p>
        </div>

        {/* Actions — Keemala sharp buttons */}
        <div className="flex justify-end gap-2 border-t border-ink/[0.06] px-6 py-4">
          {!isAlert && (
            <button
              onClick={onClose}
              className="ds-btn-outline px-5 py-2.5 text-[14px]"
            >
              {cancelLabel}
            </button>
          )}
          <button
            onClick={() => { onConfirm(); onClose(); }}
            className={`rounded-full px-6 py-2.5 text-[14px] font-semibold text-white transition active:scale-[0.98] ${
              danger ? "bg-red-500 hover:bg-red-600" : "bg-ink hover:bg-ink-800"
            }`}
          >
            {label}
          </button>
        </div>
      </div>
    </div>
  );
}
