"use client";

import { useState } from "react";

type FaqItem = { question: string; answer: string };

export function FaqList({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-mbs-outline-soft border-y border-mbs-outline-soft">
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <div key={item.question}>
            <button
              type="button"
              className="w-full flex items-start justify-between gap-6 py-5 text-left"
              aria-expanded={open}
              aria-controls={`faq-panel-${index}`}
              id={`faq-btn-${index}`}
              onClick={() => setOpenIndex(open ? null : index)}
            >
              <span className="font-display text-lg font-semibold text-mbs-ink pr-2">{item.question}</span>
              <span
                className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-mbs-outline text-mbs-primary"
                aria-hidden="true"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  {open ? <path d="M5 12h14" /> : <path d="M12 5v14M5 12h14" />}
                </svg>
              </span>
            </button>
            {open && (
              <div
                id={`faq-panel-${index}`}
                role="region"
                aria-labelledby={`faq-btn-${index}`}
                className="pb-6 pr-12 text-[0.95rem] leading-7 text-mbs-ink-muted"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
