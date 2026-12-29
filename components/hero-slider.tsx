"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Slide = {
  src: string;
  alt: string;
  eyebrow?: string;
  title: string;
  description?: string;
};

export function HeroSlider({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const timer = useRef<number | null>(null);

  function goTo(i: number) {
    setIndex((i + slides.length) % slides.length);
  }

  function next() {
    goTo(index + 1);
  }

  function prev() {
    goTo(index - 1);
  }

  useEffect(() => {
    timer.current = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 5500);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [slides.length]);

  const slide = slides[index];

  return (
    <section className="relative bg-mbs-hero text-white overflow-hidden" aria-label="Hero slider">
      <div className="absolute inset-0">
        {slides.map((s, i) => (
          <div
            key={s.src + i}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`}
            style={{ backgroundImage: `url("${encodeURI(s.src)}")` }}
            aria-hidden={i !== index}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-mbs-hero/90 via-mbs-hero/68 to-mbs-hero/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-mbs-hero/45 via-transparent to-mbs-hero/10" />
      </div>

      <div className="container-shell relative min-h-[560px] md:min-h-[680px] flex items-end md:items-center py-16 md:py-20">
        <div className="max-w-3xl pb-14 md:pb-0">
          <p className="eyebrow !text-mbs-hero-muted before:!bg-mbs-hero-muted">
            {slide.eyebrow ?? "Mercan Brilliant Schools"}
          </p>
          <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-[4rem] leading-[1.05] tracking-[-0.025em] text-balance">
            {slide.title}
          </h1>
          {slide.description ? (
            <p className="mt-7 text-lg md:text-[1.15rem] leading-8 text-white/84 max-w-2xl">
              {slide.description}
            </p>
          ) : null}
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/admissions" className="btn-primary !px-8">
              Apply Now
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
            <Link href="/about" className="btn-outline-light !px-8">
              Learn More
            </Link>
          </div>
        </div>

        <div className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-3">
          <button type="button" aria-label="Previous slide" onClick={prev} className="h-11 w-11 inline-flex items-center justify-center rounded-sm bg-white/10 border border-white/25 text-white hover:bg-white/20 transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <button type="button" aria-label="Next slide" onClick={next} className="h-11 w-11 inline-flex items-center justify-center rounded-sm bg-white/10 border border-white/25 text-white hover:bg-white/20 transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>
          </button>
        </div>
      </div>

      <div className="absolute bottom-6 left-0 right-0 z-10">
        <div className="container-shell flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            {slides.map((s, i) => (
              <button
                key={s.src + i}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                onClick={() => goTo(i)}
                className={`h-2.5 rounded-full transition-all ${i === index ? "w-8 bg-white" : "w-2.5 bg-white/45 hover:bg-white/70"}`}
              />
            ))}
          </div>
          <p className="text-sm text-white/70 font-medium">
            <span className="text-white">{String(index + 1).padStart(2, "0")}</span> / {String(slides.length).padStart(2, "0")}
          </p>
        </div>
      </div>
    </section>
  );
}
