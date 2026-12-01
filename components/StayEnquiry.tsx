"use client";

import { useEffect, useState, type FormEvent } from "react";
import { WhatsAppIcon } from "./icons";
import { SITE } from "@/config/site";
import { formatPKR, type Unit } from "@/data/units";
import { bookingMessage, waLink } from "@/lib/whatsapp";

const toISO = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const nextDay = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return toISO(new Date(y, m - 1, d + 1));
};
const nights = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000);

const label = "flex min-w-0 flex-col gap-1.5 text-xs font-semibold uppercase tracking-[1.5px] text-label";
const field =
  "h-12 w-full rounded-xl border-[1.5px] border-cream-line bg-field px-3 font-sans text-base font-medium normal-case tracking-normal text-ink-2 focus:border-gold-dark focus:outline-none";

/** Cream booking card for a single stay: dates + guests → WhatsApp. */
export default function StayEnquiry({ unit }: { unit: Pick<Unit, "name" | "guests" | "priceFrom" | "airbnbUrl" | "bookingUrl"> }) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(Math.min(2, unit.guests));
  const [today, setToday] = useState<string>();
  useEffect(() => setToday(toISO(new Date())), []);

  const n = checkIn && checkOut ? nights(checkIn, checkOut) : 0;
  const discount = n >= 28 ? SITE.discounts.monthly : n >= 7 ? SITE.discounts.weekly : 0;

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const g = Math.min(Math.max(1, guests || 1), unit.guests);
    window.open(waLink(bookingMessage({ unit: unit.name, checkIn, checkOut, guests: g })), "_blank", "noopener,noreferrer");
  }

  return (
    <div className="rounded-3xl bg-cream p-5 text-ink-2 shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:p-6">
      <div className="flex items-baseline justify-between gap-3">
        <div>
          <span className="text-sm text-label">from</span>
          <div className="font-serif text-[34px] leading-tight text-ink-2">{formatPKR(unit.priceFrom)}</div>
        </div>
        <span className="text-sm text-label">per night</span>
      </div>

      <form onSubmit={onSubmit} aria-label={`Enquire about ${unit.name} on WhatsApp`} className="mt-5 grid grid-cols-2 gap-3">
        <label className={label}>
          Check-in
          <input
            type="date"
            className={field}
            value={checkIn}
            min={today}
            onChange={(e) => {
              const v = e.target.value;
              setCheckIn(v);
              if (v && checkOut && checkOut <= v) setCheckOut(nextDay(v));
            }}
          />
        </label>
        <label className={label}>
          Check-out
          <input
            type="date"
            className={field}
            value={checkOut}
            min={checkIn ? nextDay(checkIn) : today}
            onChange={(e) => setCheckOut(e.target.value)}
          />
        </label>
        <label className={`${label} col-span-2`}>
          Guests (max {unit.guests})
          <input
            type="number"
            inputMode="numeric"
            className={field}
            value={guests}
            min={1}
            max={unit.guests}
            onChange={(e) => setGuests(Number(e.target.value))}
          />
        </label>

        <p className="col-span-2 min-h-5 text-sm text-label" aria-live="polite">
          {n > 0 && (
            <>
              {n} night{n === 1 ? "" : "s"}
              {discount > 0 && <strong className="font-semibold text-gold-deep"> · {discount}% long-stay discount applies</strong>}
            </>
          )}
        </p>

        <button
          type="submit"
          className="col-span-2 flex h-13 cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-ink-2 text-[15px] font-semibold uppercase tracking-[1.5px] text-gold transition-colors hover:text-gold-hi"
        >
          <WhatsAppIcon className="h-5 w-5" />
          Ask on WhatsApp
        </button>
      </form>

      <p className="mt-4 text-center text-xs text-label">No payment now. We confirm availability and price on WhatsApp.</p>

      <div className="mt-5 grid grid-cols-2 gap-2 border-t border-cream-line pt-5">
        <a
          href={unit.airbnbUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-ink-2/25 py-2.5 text-center text-xs font-medium uppercase tracking-[1.5px] text-ink-2 hover:border-ink-2"
        >
          Airbnb
        </a>
        <a
          href={unit.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-ink-2/25 py-2.5 text-center text-xs font-medium uppercase tracking-[1.5px] text-ink-2 hover:border-ink-2"
        >
          Booking.com
        </a>
      </div>
    </div>
  );
}
