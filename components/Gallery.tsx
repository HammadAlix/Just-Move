"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Photo } from "@/data/units";

/** Mosaic of photos (1 large + up to 4 small) that opens a full-screen lightbox. */
export default function Gallery({ photos, name }: { photos: Photo[]; name: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const preview = photos.slice(0, 5);

  return (
    <>
      <div className="grid h-[420px] grid-cols-4 grid-rows-2 gap-2 overflow-hidden rounded-3xl sm:h-[480px] md:gap-3 lg:h-[560px]">
        {preview.map((p, i) => (
          <button
            key={p.src}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`Open photo ${i + 1} of ${photos.length}: ${p.alt}`}
            className={`group relative cursor-pointer overflow-hidden bg-card-2 ${
              i === 0 ? "col-span-4 row-span-2 md:col-span-2" : "hidden md:block"
            }`}
          >
            <Image
              src={p.src}
              alt={p.alt}
              fill
              priority={i === 0}
              sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "25vw"}
              className="zoom-img object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </button>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between gap-4">
        <p className="text-sm text-faint">
          {photos.length} photos of {name}
        </p>
        <button
          type="button"
          onClick={() => setOpen(0)}
          className="cursor-pointer rounded-full border border-gold px-5 py-2.5 text-xs font-medium uppercase tracking-[1.5px] text-gold hover:bg-gold hover:text-ink-2"
        >
          View all photos
        </button>
      </div>

      {open !== null && <Lightbox photos={photos} start={open} onClose={() => setOpen(null)} />}
    </>
  );
}

function Lightbox({ photos, start, onClose }: { photos: Photo[]; start: number; onClose: () => void }) {
  const [i, setI] = useState(start);
  const dialog = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const n = photos.length;
  const go = useCallback((d: number) => setI((x) => (x + d + n) % n), [n]);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab" && dialog.current) {
        // keep focus inside the dialog
        const f = dialog.current.querySelectorAll<HTMLElement>("button");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus();
    };
  }, [go, onClose]);

  const p = photos[i];
  const arrow =
    "absolute top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-heading/25 bg-ink/60 text-heading backdrop-blur hover:border-gold hover:text-gold-hi";

  return (
    <div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label="Photo gallery"
      className="fixed inset-0 z-50 flex flex-col bg-[rgba(8,7,5,0.96)]"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="flex items-center justify-between px-4 py-3 text-sm text-muted sm:px-6">
        <span aria-live="polite">
          {i + 1} / {n}
        </span>
        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-heading/25 text-heading hover:border-gold hover:text-gold-hi"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div
        className="relative min-h-0 flex-1"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        <Image key={p.src} src={p.src} alt={p.alt} fill sizes="100vw" className="object-contain px-2 sm:px-20" />
        <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={`${arrow} left-3 sm:left-6`}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Next photo" className={`${arrow} right-3 sm:right-6`}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <p className="px-4 pt-3 text-center text-sm text-hero">{p.alt}</p>
      <div className="flex justify-center gap-2 overflow-x-auto px-4 py-4">
        {photos.map((t, k) => (
          <button
            key={t.src}
            type="button"
            onClick={() => setI(k)}
            aria-label={`Show photo ${k + 1}`}
            aria-current={k === i}
            className={`relative h-14 w-20 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition-opacity ${
              k === i ? "border-gold opacity-100" : "border-transparent opacity-50 hover:opacity-100"
            }`}
          >
            <Image src={t.src} alt="" fill sizes="80px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
