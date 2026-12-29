"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Slide = { src: string; alt: string; caption?: string };

export function ImageSwiper({
  images,
  aspectClass = "aspect-[4/3] md:aspect-[16/9]",
}: {
  images: Slide[];
  aspectClass?: string;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  function scrollTo(i: number) {
    const el = scrollerRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(i, images.length - 1));
    const child = el.children[clamped] as HTMLElement | undefined;
    if (child) el.scrollTo({ left: child.offsetLeft, behavior: "smooth" });
  }

  function onScroll() {
    const el = scrollerRef.current;
    if (!el) return;
    const w = el.clientWidth || 1;
    const i = Math.round(el.scrollLeft / w);
    const max = el.children.length - 1;
    setIndex(Math.max(0, Math.min(i, max)));
  }

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const handler = () => onScroll();
    el.addEventListener("scroll", handler, { passive: true });
    return () => el.removeEventListener("scroll", handler);
  }, []);

  return (
    <div className="relative">
      <div
        ref={scrollerRef}
        className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Image carousel"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); scrollTo(index + 1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); scrollTo(index - 1); }
        }}
      >
        {images.map((img, i) => (
          <div key={img.src + i} className="w-full shrink-0 snap-center px-0">
            <div className={`relative ${aspectClass} overflow-hidden bg-mbs-canvas`}>
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="100vw"
                priority={i === 0}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />
              {img.caption ? (
                <div className="absolute bottom-0 left-0 p-5 md:p-7">
                  <p className="text-white text-sm md:text-base font-medium drop-shadow">{img.caption}</p>
                </div>
              ) : null}
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        aria-label="Previous image"
        onClick={() => scrollTo(index - 1)}
        className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 h-11 w-11 inline-flex items-center justify-center rounded-sm bg-white/90 text-mbs-ink border border-white/60 shadow hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed transition"
        disabled={index === 0}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
      </button>
      <button
        type="button"
        aria-label="Next image"
        onClick={() => scrollTo(index + 1)}
        className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 h-11 w-11 inline-flex items-center justify-center rounded-sm bg-white/90 text-mbs-ink border border-white/60 shadow hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed transition"
        disabled={index === images.length - 1}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>
      </button>

      <div className="mt-5 flex items-center justify-center gap-2" aria-label="Slide position">
        {images.map((img, i) => (
          <button
            key={img.src + i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index ? "true" : undefined}
            onClick={() => scrollTo(i)}
            className={`h-2.5 rounded-full transition-all ${i === index ? "w-7 bg-mbs-primary" : "w-2.5 bg-mbs-outline hover:bg-mbs-ink-soft"}`}
          />
        ))}
      </div>
      <p className="sr-only" aria-live="polite">Slide {index + 1} of {images.length}</p>
    </div>
  );
}
