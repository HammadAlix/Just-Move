"use client";

import Image from "next/image";
import { useState } from "react";
import Lightbox from "@/components/Lightbox/Lightbox";
import type { Photo } from "@/data/units";
import styles from "./Gallery.module.css";

/** Photo mosaic (1 large + up to 4 small). Clicking any photo opens the full-screen Lightbox. */
export default function Gallery({ photos, name }: { photos: Photo[]; name: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const preview = photos.slice(0, 5);
  const hidden = photos.length - preview.length; // photos only reachable in the lightbox

  return (
    <>
      <div className={styles.mosaic}>
        {preview.map((p, i) => (
          <button
            key={p.src}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`Open photo ${i + 1} of ${photos.length}: ${p.alt}`}
            className={`zoom ${styles.tile} ${i === 0 ? styles.tileMain : styles.tileSmall}`}
          >
            <Image
              src={p.src}
              alt={p.alt}
              fill
              priority={i === 0}
              sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "25vw"}
              className="zoom__img"
            />
            {/* Last tile shows how many more photos are in the lightbox */}
            {hidden > 0 && i === preview.length - 1 && (
              <span className={styles.more} aria-hidden="true">
                +{hidden}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className={styles.footer}>
        <p className={styles.count}>
          {photos.length} photos of {name}
        </p>
        <button type="button" onClick={() => setOpen(0)} className={`btn btn--outline ${styles.viewAll}`}>
          View all {photos.length} photos
        </button>
      </div>

      {open !== null && <Lightbox photos={photos} start={open} onClose={() => setOpen(null)} />}
    </>
  );
}
