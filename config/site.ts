// ─────────────────────────────────────────────────────────────
// Business details: the single source of truth.
// Footer, contact section, landing pages and JSON-LD all read from here.
// Keep name, address and phone identical to the Google Business Profile.
// Prices, discounts, rating, check-in times, reviews, apartments and page text
// are edited in the Sanity dashboard (see studio/ and lib/content.ts).
// ─────────────────────────────────────────────────────────────

/** International format, digits only, no "+" (e.g. 923001234567). */
export const WHATSAPP_NUMBER = "923327247248";
/** How the number is shown on the page. */
export const WHATSAPP_DISPLAY = "+92 332 7247248";
export const EMAIL = "business@justmovellp.co";

/** Office landline */
export const LANDLINE = { display: "+92 51 8483248", tel: "+92518483248" } as const;

/** Head office (Google Business Profile address) */
export const OFFICE = {
  display: "4A, Mezzanine Floor, Adeel Plaza, AKM Fazal ul Haq Road, Block H, Blue Area, G-7/2, Islamabad, Pakistan",
  streetAddress: "4A, Mezzanine Floor, Adeel Plaza, AKM Fazal ul Haq Road, Block H, Blue Area, G-7/2",
  locality: "Islamabad",
  country: "PK",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Adeel Plaza, AKM Fazal ul Haq Road, Blue Area, G-7/2, Islamabad"),
  hours: { display: "Mon–Sat, 10:00–18:00", schema: "Mo-Sa 10:00-18:00" },
  /** Office pin (Google Maps, 7 Dec 2026) */
  geo: { lat: 33.71211, lng: 73.0623192 },
} as const;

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
} as const;

export const SOCIAL = {
  /** Airbnb host profile: lists every Just Move place */
  airbnb: "https://www.airbnb.com/users/profile/1470688624432196433",
  /** Booking.com has no host page, so this is the 1 Bedroom Suite listing */
  booking: "https://www.booking.com/hotel/pk/just-move-luxury-1br-suite-near-isb-int-l-airpt.html",
  instagram: "https://www.instagram.com/justmovellp.co/",
  facebook: "https://www.facebook.com/justmovellp.co",
  /** "Leave us a Google review" link from the Google Business Profile */
  googleReview: "https://g.page/r/CQmPUmJ41gs8EBM/review",
  /** Google Maps listing of the Business Profile (used in schema sameAs/hasMap) */
  googleMaps:
    "https://www.google.com/maps/place/Just+Move+LLP/@33.71211,73.0597443,17z/data=!4m6!3m5!1s0x38dfbfd990843555:0x3c0bd67862528f09!8m2!3d33.71211!4d73.0623192!16s%2Fg%2F11x1nr4qfd",
} as const;

/** The page where property owners list their apartments with Just Move */
export const OWNER_PAGE = "list-your-property";

/** Google Maps link for a location */
export const mapsLink = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

