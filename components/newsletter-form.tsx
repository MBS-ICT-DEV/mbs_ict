"use client";

import { useState } from "react";

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const value = email.trim();
    if (!value) {
      setError("Please enter your email address.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setDone(true);
  }

  if (done) {
    return (
      <div className={compact ? "text-sm text-white/85" : "rounded-sm border border-mbs-outline-soft bg-mbs-mint-soft p-4 text-sm text-mbs-ink-muted"}>
        Thank you! You&apos;ve been signed up for school updates.
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-3" noValidate>
      <div className={compact ? "flex flex-col gap-3" : "flex flex-col gap-3"}>
        <label className="sr-only" htmlFor={compact ? "newsletter-email-footer" : "newsletter-email-modal"}>Email address</label>
        <input
          id={compact ? "newsletter-email-footer" : "newsletter-email-modal"}
          type="email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); if (error) setError(""); }}
          placeholder="Enter your email address"
          className={compact
            ? "min-h-12 w-full rounded-sm border border-white/20 bg-white/10 px-4 py-3 text-base text-white placeholder:text-white/45 outline-none focus:border-white/50"
            : "field-input"}
          aria-invalid={!!error}
        />
        <button type="submit" className={compact ? "inline-flex items-center justify-center min-h-12 w-full px-5 rounded-sm bg-mbs-primary text-white text-sm font-semibold hover:bg-mbs-primary-dark transition-colors" : "btn-primary w-full sm:w-auto"}>
          Subscribe
        </button>
      </div>
      {error ? <p className={compact ? "text-sm text-amber-200" : "field-error"}>{error}</p> : null}
    </form>
  );
}
