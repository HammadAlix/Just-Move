"use client";

import { useEffect, useState, type FormEvent } from "react";
import { UNITS } from "@/data/units";
import { bookingMessage, waLink } from "@/lib/whatsapp";

const label =
  "flex min-w-0 flex-col gap-1.5 text-xs font-semibold uppercase tracking-[1.5px] text-label";
const field =
  "h-13 w-full rounded-xl border-[1.5px] border-cream-line bg-field px-3.5 font-sans text-base font-medium normal-case tracking-normal text-ink-2 focus:border-gold-dark focus:outline-none";

const toISO = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

function nextDay(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return toISO(new Date(y, m - 1, d + 1));
}

export default function BookingBar({ defaultUnit = "" }: { defaultUnit?: string }) {
  const [unit, setUnit] = useState(defaultUnit);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [today, setToday] = useState<string>();

  // Set on the client only, so static HTML never carries a stale date.
  useEffect(() => setToday(toISO(new Date())), []);

  const maxGuests = UNITS.find((u) => u.name === unit)?.guests ?? 4;

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const g = Math.min(Math.max(1, guests || 1), maxGuests);
    const url = waLink(bookingMessage({ unit, checkIn, checkOut, guests: g }));
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={onSubmit}
      aria-label="Check availability on WhatsApp"
      className="relative mx-auto -mt-10 flex max-w-[1080px] flex-wrap items-end gap-3 rounded-3xl bg-cream p-4 shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:-mt-16 sm:p-5"
    >
      <label className={`${label} flex-[1_1_220px]`}>
        Apartment
        <select className={field} value={unit} onChange={(e) => setUnit(e.target.value)}>
          <option value="">Any apartment</option>
          {UNITS.map((u) => (
            <option key={u.slug} value={u.name}>
              {u.name}
            </option>
          ))}
        </select>
      </label>
      <label className={`${label} flex-[1_1_140px]`}>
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
      <label className={`${label} flex-[1_1_140px]`}>
        Check-out
        <input
          type="date"
          className={field}
          value={checkOut}
          min={checkIn ? nextDay(checkIn) : today}
          onChange={(e) => setCheckOut(e.target.value)}
        />
      </label>
      <label className={`${label} flex-[1_1_90px] sm:flex-[0_1_120px]`}>
        Guests
        <input
          type="number"
          inputMode="numeric"
          className={field}
          value={guests}
          min={1}
          max={maxGuests}
          onChange={(e) => setGuests(Number(e.target.value))}
        />
      </label>
      <button
        type="submit"
        className="h-13 flex-[1_1_200px] cursor-pointer rounded-xl bg-ink-2 text-[15px] font-semibold uppercase tracking-[1.5px] text-gold transition-colors hover:text-gold-hi"
      >
        Ask on WhatsApp
      </button>
    </form>
  );
}
