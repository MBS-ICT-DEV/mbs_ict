"use client";

import Link from "next/link";
import { useState } from "react";

export function AnnouncementBar() {
  const [show, setShow] = useState(true);
  if (!show) return null;

  return (
    <div className="bg-mbs-accent text-white">
      <div className="container-shell py-2.5 flex items-center justify-between gap-3 text-[0.82rem]">
        <p className="text-white/95 text-center sm:text-left flex-1">
          <span className="font-semibold text-white">Notice:</span>{" "}
          Admission for the 2027/2028 Academic Session is ongoing.{" "}
          <Link href="/admissions" className="underline underline-offset-2 font-semibold hover:text-white/85">
            Apply now
          </Link>
        </p>
        <button type="button" aria-label="Dismiss notice" onClick={() => setShow(false)} className="shrink-0 text-white/90 hover:text-white">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
        </button>
      </div>
    </div>
  );
}
