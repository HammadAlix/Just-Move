"use client";

import { useState } from "react";
import { LOCATIONS } from "@/config/site";
import styles from "./LocationMap.module.css";

/** Google map embed with buttons to switch between the two addresses. */
export default function LocationMap() {
  const [active, setActive] = useState(0);
  const loc = LOCATIONS[active];
  const src = `https://maps.google.com/maps?q=${encodeURIComponent(loc.mapQuery)}&z=15&output=embed`;

  return (
    <div className={styles.wrap}>
      <div role="group" aria-label="Choose a location" className={styles.tabs}>
        {LOCATIONS.map((l, i) => (
          <button
            key={l.id}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`${styles.tab} ${i === active ? styles.tabActive : ""}`}
          >
            {l.id === "top-city" ? "Top City-1" : "F-11"}
          </button>
        ))}
      </div>
      <div className={styles.map}>
        <iframe
          key={loc.id}
          title={`Map of ${loc.address}`}
          src={src}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}
