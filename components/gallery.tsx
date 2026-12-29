"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type GalleryImage = { src: string; alt: string };

export function Gallery({ images }: { images: GalleryImage[] }) {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") setActive((i) => (i === null ? null : (i + 1) % images.length));
      if (e.key === "ArrowLeft") setActive((i) => (i === null ? null : (i - 1 + images.length) % images.length));
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, images.length]);

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setActive(i)}
            className="relative aspect-[4/3] overflow-hidden bg-mbs-canvas group focus:outline-none focus-visible:ring-2 focus-visible:ring-mbs-primary focus-visible:ring-offset-2"
            aria-label={`Open image: ${img.alt}`}
          >
            <Image src={img.src} alt={img.alt} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.02]" sizes="(min-width: 768px) 33vw, 50vw" />
            <div className="absolute inset-0 bg-mbs-hero/0 group-hover:bg-mbs-hero/15 transition-colors" />
          </button>
        ))}
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 z-[80] bg-mbs-ink/90 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Image gallery"
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            className="absolute top-4 right-4 h-11 w-11 inline-flex items-center justify-center text-white/80 hover:text-white border border-white/20 rounded-sm"
            aria-label="Close gallery"
            onClick={() => setActive(null)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 6l12 12M18 6 6 18"/></svg>
          </button>
          <button
            type="button"
            className="absolute left-4 top-1/2 -translate-y-1/2 h-11 w-11 inline-flex items-center justify-center text-white/80 hover:text-white border border-white/20 rounded-sm bg-black/10"
            aria-label="Previous image"
            onClick={(e) => { e.stopPropagation(); setActive((active - 1 + images.length) % images.length); }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <div className="relative w-full max-w-5xl aspect-[4/3]" onClick={(e) => e.stopPropagation()}>
            <Image src={images[active].src} alt={images[active].alt} fill className="object-contain" sizes="100vw" />
          </div>
          <button
            type="button"
            className="absolute right-4 top-1/2 -translate-y-1/2 h-11 w-11 inline-flex items-center justify-center text-white/80 hover:text-white border border-white/20 rounded-sm bg-black/10"
            aria-label="Next image"
            onClick={(e) => { e.stopPropagation(); setActive((active + 1) % images.length); }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m9 6 6 6-6 6"/></svg>
          </button>
          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-white/70">{active + 1} / {images.length}</p>
        </div>
      )}
    </>
  );
}
