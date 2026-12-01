// ─────────────────────────────────────────────────────────────
// Site-wide settings. Replace the TODO placeholders before going live.
// ─────────────────────────────────────────────────────────────

/** International format, digits only, no "+" (e.g. 923001234567). */
export const WHATSAPP_NUMBER = "923000000000"; // TODO: real number
/** How the number is shown on the page. */
export const WHATSAPP_DISPLAY = "+92 300 0000000"; // TODO
export const EMAIL = "hello@example.com"; // TODO: real email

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
  airbnb: "https://www.airbnb.com/", // TODO: host profile / listing URL
  booking: "https://www.booking.com/", // TODO: property URL
  instagram: "https://www.instagram.com/", // TODO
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

/** Placeholder until real Airbnb reviews are supplied. */
export const REVIEWS = [
  {
    quote: "[A real guest review from Airbnb goes here]",
    name: "[Guest name]",
    stay: "[apartment]",
    stars: 5,
  },
];
