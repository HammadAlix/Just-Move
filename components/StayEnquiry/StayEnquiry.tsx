"use client";

import { useEffect, useState, type FormEvent } from "react";
import { WhatsAppIcon } from "@/components/Icons/Icons";
import { formatPKR } from "@/lib/format";
import type { Unit } from "@/lib/types";
import { nextDay, nightsBetween, toISO } from "@/lib/dates";
import { track } from "@/lib/analytics";
import { bookingMessage, waLink } from "@/lib/whatsapp";
import styles from "./StayEnquiry.module.css";

type Props = { unit: Pick<Unit, "name" | "guests" | "priceFrom" | "airbnbUrl" | "bookingUrl" | "discounts"> };

/** Cream booking card on a stay page: dates + guests → WhatsApp, plus Airbnb/Booking links. */
export default function StayEnquiry({ unit }: Props) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(Math.min(2, unit.guests));
  const [today, setToday] = useState<string>();
  useEffect(() => setToday(toISO(new Date())), []);

  const nights = checkIn && checkOut ? nightsBetween(checkIn, checkOut) : 0;
  const discount = nights >= 28 ? unit.discounts.monthly : nights >= 7 ? unit.discounts.weekly : 0;

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    track("enquiry_form_submit", { stay_name: unit.name, check_in: checkIn, check_out: checkOut });
    const g = Math.min(Math.max(1, guests || 1), unit.guests);
    window.open(waLink(bookingMessage({ unit: unit.name, checkIn, checkOut, guests: g })), "_blank", "noopener,noreferrer");
  }

  return (
    <div className={styles.card}>
      <div className={styles.price}>
        <div>
          <span className={styles.small}>from</span>
          <div className={styles.amount}>{formatPKR(unit.priceFrom)}</div>
        </div>
        <span className={styles.small}>per night</span>
      </div>

      <form onSubmit={onSubmit} aria-label={`Enquire about ${unit.name} on WhatsApp`} className={styles.form}>
        <label className={styles.label}>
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
        <label className={styles.label}>
          Check-out
          <input
            type="date"
            className={styles.field}
            value={checkOut}
            min={checkIn ? nextDay(checkIn) : today}
            onChange={(e) => setCheckOut(e.target.value)}
          />
        </label>
        <label className={`${styles.label} ${styles.full}`}>
          Guests (max {unit.guests})
          <input
            type="number"
            inputMode="numeric"
            className={styles.field}
            value={guests}
            min={1}
            max={unit.guests}
            onChange={(e) => setGuests(Number(e.target.value))}
          />
        </label>

        <p className={`${styles.nights} ${styles.full}`} aria-live="polite">
          {nights > 0 && (
            <>
              {nights} night{nights === 1 ? "" : "s"}
              {discount > 0 && <strong className={styles.discount}> · {discount}% long-stay discount applies</strong>}
            </>
          )}
        </p>

        <button type="submit" className={`${styles.submit} ${styles.full}`}>
          <WhatsAppIcon className={styles.submitIcon} />
          Ask on WhatsApp
        </button>
      </form>

      <p className={styles.note}>No payment now. We confirm availability and price on WhatsApp.</p>

      {/* Booking.com button only for apartments that have a Booking.com listing */}
      <div className={`${styles.platforms} ${unit.bookingUrl ? "" : styles.platformsSingle}`}>
        <a href={unit.airbnbUrl} target="_blank" rel="noopener noreferrer" className={styles.platform}>
          View on Airbnb
        </a>
        {unit.bookingUrl && (
          <a href={unit.bookingUrl} target="_blank" rel="noopener noreferrer" className={styles.platform}>
            Booking.com
          </a>
        )}
      </div>
    </div>
  );
}
