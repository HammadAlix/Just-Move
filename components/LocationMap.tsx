"use client";

import { useState } from "react";
import { LOCATIONS } from "@/config/site";

export default function LocationMap() {
  const [active, setActive] = useState(0);
  const loc = LOCATIONS[active];
  const src = `https://maps.google.com/maps?q=${encodeURIComponent(loc.mapQuery)}&z=15&output=embed`;

  return (
    <div className="flex flex-[1_1_560px] flex-col gap-3 min-w-0">
      <div role="group" aria-label="Choose a location" className="flex gap-2">
        {LOCATIONS.map((l, i) => (
          <button
            key={l.id}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[1.5px] transition-colors ${
              i === active
                ? "border-gold bg-gold text-ink-2"
                : "border-line text-muted hover:border-gold hover:text-gold-hi"
            }`}
          >
            {l.id === "top-city" ? "Top City-1" : "F-11"}
          </button>
        ))}
      </div>
      <div className="h-[340px] overflow-hidden rounded-3xl border border-line bg-card-2 md:h-[400px]">
        <iframe
          key={loc.id}
          title={`Map of ${loc.address}`}
          src={src}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0 grayscale-[20%]"
        />
      </div>
    </div>
  );
}
