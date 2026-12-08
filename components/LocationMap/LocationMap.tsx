"use client";

import { useState } from "react";
import styles from "./LocationMap.module.css";

export type MapPlace = { name: string; address: string; geo?: { lat: number; lng: number } };

/** Google map embed with buttons to switch between the places where the listings are. */
export default function LocationMap({ places }: { places: MapPlace[] }) {
  const [active, setActive] = useState(0);
  const loc = places[Math.min(active, places.length - 1)];
  if (!loc) return null;
  const q = loc.geo ? `${loc.geo.lat},${loc.geo.lng}` : loc.address;
  const src = `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=15&output=embed`;

  return (
    <div className={styles.wrap}>
      {places.length > 1 && (
        <div role="group" aria-label="Choose a location" className={styles.tabs}>
          {places.map((l, i) => (
            <button
              key={l.name}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={`${styles.tab} ${i === active ? styles.tabActive : ""}`}
            >
              {l.name}
            </button>
          ))}
        </div>
      )}
      <div className={styles.map}>
        <iframe
          key={loc.name}
          title={`Map of ${loc.address}`}
          src={src}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}
