"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useSiteData } from "@/components/SiteData/SiteData";
import { nextDay, toISO } from "@/lib/dates";
import { track } from "@/lib/analytics";
import { bookingMessage, waLink } from "@/lib/whatsapp";
import styles from "./BookingBar.module.css";

/** Cream bar under the hero: apartment, dates, guests → opens WhatsApp with a pre-filled message. */
export default function BookingBar({ defaultUnit = "" }: { defaultUnit?: string }) {
  const { units } = useSiteData();
  const [unit, setUnit] = useState(defaultUnit);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [today, setToday] = useState<string>();

  // Set on the client only, so the static HTML never carries a stale date.
  useEffect(() => setToday(toISO(new Date())), []);

  const maxGuests = units.find((u) => u.name === unit)?.guests ?? 4;

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    track("enquiry_form_submit", { stay_name: unit || "any", check_in: checkIn, check_out: checkOut });
    const g = Math.min(Math.max(1, guests || 1), maxGuests);
    window.open(waLink(bookingMessage({ unit, checkIn, checkOut, guests: g })), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} aria-label="Check availability on WhatsApp" className={styles.bar}>
      <label className={`${styles.label} ${styles.unit}`}>
        Apartment
        <select className={styles.field} value={unit} onChange={(e) => setUnit(e.target.value)}>
          <option value="">Any apartment</option>
          {units.map((u) => (
            <option key={u.slug} value={u.name}>
              {u.name}
            </option>
          ))}
        </select>
      </label>

      <label className={`${styles.label} ${styles.date}`}>
        Check-in
        <input
          type="date"
          className={styles.field}
          value={checkIn}
          min={today}
          onChange={(e) => {
            const v = e.target.value;
            setCheckIn(v);
            if (v && checkOut && checkOut <= v) setCheckOut(nextDay(v));
          }}
        />
      </label>

      <label className={`${styles.label} ${styles.date}`}>
        Check-out
        <input
          type="date"
          className={styles.field}
          value={checkOut}
          min={checkIn ? nextDay(checkIn) : today}
          onChange={(e) => setCheckOut(e.target.value)}
        />
      </label>

      <label className={`${styles.label} ${styles.guests}`}>
        Guests
        <input
          type="number"
          inputMode="numeric"
          className={styles.field}
          value={guests}
          min={1}
          max={maxGuests}
          onChange={(e) => setGuests(Number(e.target.value))}
        />
      </label>

      <button type="submit" className={styles.submit}>
        Ask on WhatsApp
      </button>
    </form>
  );
}
