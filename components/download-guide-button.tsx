"use client";

export function DownloadGuideButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="btn-outline"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
        <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 17v2h14v-2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Download admission guide
    </button>
  );
}
