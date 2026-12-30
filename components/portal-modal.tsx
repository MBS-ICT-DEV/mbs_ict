"use client";

import { useEffect, useState } from "react";
import { canShowModal, markModalShown } from "@/lib/modal-schedule";

const STORAGE_KEY = "mbs-portal-modal-dismissed";

export function PortalModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(STORAGE_KEY) === "dismissed") return;
    } catch {
      // ignore storage errors
    }
    const t = window.setTimeout(() => {
      if (!canShowModal()) return;
      markModalShown();
      setOpen(true);
    }, 12000);
    return () => window.clearTimeout(t);
  }, []);

  function dismiss() {
    setOpen(false);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "dismissed");
    } catch {
      // ignore
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-mbs-ink/55"
      role="dialog"
      aria-modal="true"
      aria-label="School portal information"
      onClick={dismiss}
    >
      <div
        className="relative w-full max-w-lg bg-white border border-mbs-outline-soft shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-2 bg-mbs-primary" />
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close portal popup"
          className="absolute top-5 right-4 h-9 w-9 inline-flex items-center justify-center text-mbs-ink-muted hover:text-mbs-ink border border-mbs-outline-soft rounded-sm bg-white"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        <div className="p-8 md:p-10">
          <p className="eyebrow">e-Connect School Portal</p>
          <h2 className="mt-4 font-display text-3xl md:text-4xl leading-tight tracking-[-0.02em] text-mbs-ink">
            Everything you need, in one place.
          </h2>
          <p className="mt-4 text-[0.97rem] leading-8 text-mbs-ink-muted">
            Visit the e-Connect School Portal to pay fees, view results, and track attendance.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="https://portal.mercanbrilliantschools.com.ng"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              onClick={dismiss}
            >
              Visit School Portal
            </a>
            <button type="button" className="btn-outline" onClick={dismiss}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
