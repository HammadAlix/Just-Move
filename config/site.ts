// ─────────────────────────────────────────────────────────────
// Site-wide settings. Replace the TODO placeholders before going live.
// ─────────────────────────────────────────────────────────────

/** International format, digits only, no "+" (e.g. 923001234567). */
export const WHATSAPP_NUMBER = "923327247248";
/** How the number is shown on the page. */
export const WHATSAPP_DISPLAY = "+92 332 7247248";
export const EMAIL = "justmovellp@gmail.com";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const SITE = {
  name: "Just Move",
  legalName: "Just Move LLP",
  tagline: "Helping you make the right move",
  description:
    "Serviced short-stay apartments near Islamabad Airport in Top City-1, plus a terrace home in F-11. Self check-in, fast Wi-Fi, welcome snacks. Book on WhatsApp.",
  rating: { value: 4.83, count: 29 },
  checkIn: "2:00 PM",
  checkOut: "12:00 PM",
  discounts: { weekly: 10, monthly: 15 },
} as const;

export const SOCIAL = {
  /** Airbnb host profile: lists every Just Move place */
  airbnb: "https://www.airbnb.com/users/profile/1470688624432196433",
  /** Booking.com has no host page, so this is the 1 Bedroom Suite listing */
  booking: "https://www.booking.com/hotel/pk/just-move-luxury-1br-suite-near-isb-int-l-airpt.html",
  /** TODO: add the Instagram link when there is one ("" = not shown anywhere) */
  instagram: "",
} as const;

export const LOCATIONS = [
  {
    id: "top-city",
    name: "Mentmore Plaza, Top City-1",
    address: "G-3, Mentmore Plaza, Block A, Top City-1, Islamabad",
    blurb: "About 10 minutes to the airport, near the M1 and M2 motorways.",
    mapQuery: "Mentmore Plaza, Top City-1, Islamabad",
  },
  {
    id: "f11",
    name: "Street 38, F-11/3",
    address: "Street 38, F-11/3, Islamabad",
    blurb: "A short walk to F-11 Markaz's cafés and shops.",
    mapQuery: "Street 38, F-11/3, Islamabad",
  },
] as const;

export type LocationId = (typeof LOCATIONS)[number]["id"];

export type Review = {
  /** Exact review text, copied from Airbnb */
  quote: string;
  /** Guest's first name as shown on Airbnb */
  name: string;
  /** Which apartment they stayed in, e.g. "Studio 302" */
  stay: string;
  /** e.g. "November 2026" */
  date?: string;
};

/**
 * Real 5-star guest reviews from Airbnb, shown in the gold band on the home page
 * (they rotate if there is more than one).
 * While this list is empty, the band shows the Airbnb rating instead.
 * Add one like:
 *   { quote: "Spotless and so close to the airport…", name: "Ayesha", stay: "Studio 302", date: "October 2026" },
 */
export const REVIEWS: Review[] = [];
