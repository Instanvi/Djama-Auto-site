"use client";

import { useEffect } from "react";

type DialogProps = {
  open: boolean;
  onClose: () => void;
  closeLabel: string;
  labelledBy: string;
  children: React.ReactNode;
  panelClassName: string;
  align?: "center" | "sheet";
};

export default function Dialog({
  open,
  onClose,
  closeLabel,
  labelledBy,
  children,
  panelClassName,
  align = "center",
}: DialogProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex justify-center p-4 sm:p-6 ${
        align === "sheet" ? "items-end sm:items-center" : "items-end sm:items-center"
      }`}
    >
      <button
        type="button"
        aria-label={closeLabel}
        className="absolute inset-0 bg-scrim"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        className={`relative z-10 w-full ${panelClassName}`}
      >
        {children}
      </div>
    </div>
  );
}
