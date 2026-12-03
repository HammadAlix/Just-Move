import { WHATSAPP_NUMBER } from "@/config/site";

export function waLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-12-05" -> "5 Dec 2026", no timezone drift. */
export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

export function bookingMessage(opts: {
  unit?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
}) {
  let msg = `Hi Just Move, I'd like to book ${opts.unit || "one of your apartments"}`;
  if (opts.checkIn && opts.checkOut) {
    msg += ` from ${formatDate(opts.checkIn)} to ${formatDate(opts.checkOut)}`;
  } else if (opts.checkIn) {
    msg += ` from ${formatDate(opts.checkIn)}`;
  }
  if (opts.guests) msg += ` for ${opts.guests} guest${opts.guests === 1 ? "" : "s"}`;
  return `${msg}.`;
}

/** WhatsApp message for site-wide buttons: names the apartment when on a stay page. */
export function contextMessage(stayName?: string) {
  return stayName
    ? `Hi Just Move, I'd like to ask about ${stayName}. My dates are: `
    : "Hi Just Move, I'd like to ask about a stay.";
}
