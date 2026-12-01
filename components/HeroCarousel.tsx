"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type Slide = { src: string; alt: string; label: string };

const INTERVAL = 6000;

/** Cross-fading background slideshow for the hero card. */
export default function HeroCarousel({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL);
    return () => window.clearInterval(id);
  }, [paused, slides.length]);

  return (
    <>
      <div className="absolute inset-0">
        {slides.map((s, i) => (
          <div
            key={s.src}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ease-in-out ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={i !== index}
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              priority={i === 0}
              sizes="(min-width: 1400px) 1320px, 100vw"
              className={`zoom-img object-cover ${i === index && !paused ? "hero-kenburns" : ""}`}
            />
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-[rgba(10,9,7,0.6)]" />

      {/* Controls: bottom-right, clear of the overlapping booking bar */}
      <div className="absolute right-4 bottom-14 z-10 flex items-center gap-3 sm:right-8 sm:bottom-24 lg:right-12">
        <span className="hidden text-xs uppercase tracking-[2px] text-hero sm:inline" aria-live="polite">
          {slides[index].label}
        </span>
        <div className="flex items-center gap-1" role="group" aria-label="Choose photo">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show ${s.label}`}
              aria-current={i === index}
              className="grid h-6 w-6 cursor-pointer place-items-center"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-500 ${
                  i === index ? "w-6 bg-gold" : "w-1.5 bg-heading/50 hover:bg-heading"
                }`}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play slideshow" : "Pause slideshow"}
          className="grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-heading/30 text-heading hover:border-gold hover:text-gold-hi"
        >
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
            {paused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />}
          </svg>
        </button>
      </div>
    </>
  );
}
