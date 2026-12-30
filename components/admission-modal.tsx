"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { canShowModal, markModalShown } from "@/lib/modal-schedule";

const STORAGE_KEY = "mbs-admission-modal-2027-2028";

export function AdmissionModal() {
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
    }, 800);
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
      aria-label="Admissions announcement"
      onClick={dismiss}
    >
      <div
        className="relative w-full max-w-lg bg-white border border-mbs-outline-soft shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-2 bg-mbs-accent" />
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close announcement"
          className="absolute top-5 right-4 h-9 w-9 inline-flex items-center justify-center text-mbs-ink-muted hover:text-mbs-ink border border-mbs-outline-soft rounded-sm bg-white"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        <div className="p-8 md:p-10">
          <p className="eyebrow">Admissions now open</p>
          <h2 className="mt-4 font-display text-3xl md:text-4xl leading-tight tracking-[-0.02em] text-mbs-ink">
            2027/2028 session is open.
          </h2>
          <p className="mt-4 text-[0.97rem] leading-8 text-mbs-ink-muted">
            Give your child a strong start at Mercan Brilliant Schools. Applications are now being accepted for the 2027/2028 academic session.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/admissions" className="btn-primary" onClick={dismiss}>
              Apply now
            </Link>
            <button type="button" className="btn-outline" onClick={dismiss}>
              Maybe later
            </button>
          </div>

          <p className="mt-6 text-sm text-mbs-ink-soft">
            Limited spaces available. Early application is encouraged.
          </p>
        </div>
      </div>
    </div>
  );
}
