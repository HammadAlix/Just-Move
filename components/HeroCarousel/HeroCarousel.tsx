"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./HeroCarousel.module.css";

export type Slide = { src: string; alt: string; label: string };

const INTERVAL = 6000;

/** Cross-fading background slideshow for the hero card, with dots and a pause button. */
export default function HeroCarousel({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  // Only the first photo loads with the page (it is the LCP image). The other slides are
  // added a moment after the page has finished loading, so they don't compete with it.
  const [loadRest, setLoadRest] = useState(false);

  // Respect "reduce motion": start paused.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);

  useEffect(() => {
    let t: number | undefined;
    const later = () => (t = window.setTimeout(() => setLoadRest(true), 1200));
    if (document.readyState === "complete") later();
    else window.addEventListener("load", later, { once: true });
    return () => {
      window.removeEventListener("load", later);
      if (t) window.clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL);
    return () => window.clearInterval(id);
  }, [paused, slides.length]);

  return (
    <>
      <div className={styles.slides}>
        {slides.map((s, i) => (
          <div
            key={s.src}
            className={`${styles.slide} ${i === index ? styles.active : ""}`}
            aria-hidden={i !== index}
          >
            {(i === 0 || loadRest) && (
              <Image
                src={s.src}
                alt={s.alt}
                fill
                priority={i === 0}
                quality={65}
                sizes="100vw"
                className={`${styles.image} ${i === index && !paused ? styles.kenburns : ""}`}
              />
            )}
          </div>
        ))}
      </div>
      <div className={styles.overlay} />

      <div className={styles.controls}>
        <span className={styles.label} aria-live="polite">
          {slides[index].label}
        </span>
        <div className={styles.dots} role="group" aria-label="Choose photo">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => {
                setLoadRest(true);
                setIndex(i);
              }}
              aria-label={`Show ${s.label}`}
              aria-current={i === index}
              className={styles.dotButton}
            >
              <span className={`${styles.dot} ${i === index ? styles.dotActive : ""}`} />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play slideshow" : "Pause slideshow"}
          className={styles.pause}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            {paused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />}
          </svg>
        </button>
      </div>
    </>
  );
}
