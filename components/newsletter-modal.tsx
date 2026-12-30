"use client";

import { useEffect, useState } from "react";
import { NewsletterForm } from "@/components/newsletter-form";
import { canShowModal, markModalShown } from "@/lib/modal-schedule";

const STORAGE_KEY = "mbs-newsletter-modal-dismissed";

export function NewsletterModal() {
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
    }, 18000);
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
      aria-label="Newsletter signup"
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
          aria-label="Close newsletter popup"
          className="absolute top-5 right-4 h-9 w-9 inline-flex items-center justify-center text-mbs-ink-muted hover:text-mbs-ink border border-mbs-outline-soft rounded-sm bg-white"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        <div className="p-8 md:p-10">
          <p className="eyebrow">Stay connected</p>
          <h2 className="mt-4 font-display text-3xl md:text-4xl leading-tight tracking-[-0.02em] text-mbs-ink">
            Sign up for our newsletter.
          </h2>
          <p className="mt-4 text-[0.97rem] leading-8 text-mbs-ink-muted">
            Get school news, events, and important updates from Mercan Brilliant Schools delivered to your inbox.
          </p>

          <div className="mt-8">
            <NewsletterForm />
          </div>

          <button type="button" className="mt-4 text-sm text-mbs-ink-soft hover:text-mbs-primary transition-colors" onClick={dismiss}>
            No thanks
          </button>
        </div>
      </div>
    </div>
  );
}
