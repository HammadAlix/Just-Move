// ─────────────────────────────────────────────────────────────
// Business details: the single source of truth.
// Footer, contact section, landing pages and JSON-LD all read from here.
// Keep name, address and phone identical to the Google Business Profile.
// Search for "TODO(owner)" to find details still needed from the owner.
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
  instagram: "https://www.instagram.com/justmovellp.co/",
  facebook: "https://www.facebook.com/justmovellp.co",
  /** "Leave us a Google review" link from the Google Business Profile */
  googleReview: "https://g.page/r/CQmPUmJ41gs8EBM/review",
  /** Google Maps listing of the Business Profile (used in schema sameAs/hasMap) */
  googleMaps:
    "https://www.google.com/maps/place/Just+Move+LLP/@33.71211,73.0597443,17z/data=!4m6!3m5!1s0x38dfbfd990843555:0x3c0bd67862528f09!8m2!3d33.71211!4d73.0623192!16s%2Fg%2F11x1nr4qfd",
} as const;

export const LOCATIONS = [
  {
    id: "top-city",
    name: "Mentmore Plaza, Top City-1",
    address: "G-3, Mentmore Plaza, Block A, Top City-1, Islamabad",
    blurb: "8.4 km (about 13 minutes) from Islamabad International Airport, near the M1 and M2 motorways.",
    mapQuery: "Mentmore Plaza, Top City-1, Islamabad",
    streetAddress: "G-3, Mentmore Plaza, Block A, Top City-1",
    areaPage: "/top-city-1-apartments",
    /** Mentmore Plaza pin (Google Maps, 7 Dec 2026) */
    geo: { lat: 33.583452, lng: 72.861965 } as { lat: number; lng: number } | null,
  },
  {
    id: "f11",
    name: "Street 38, F-11/3",
    address: "Street 38, F-11/3, Islamabad",
    blurb: "A short walk to F-11 Markaz's cafés and shops.",
    mapQuery: "Street 38, F-11/3, Islamabad",
    streetAddress: "Street 38, F-11/3",
    areaPage: "/f-11-apartments",
    /** TODO(owner): exact latitude/longitude of the F-11 home */
    geo: null as { lat: number; lng: number } | null,
  },
] as const;

/** Google Maps link for a location */
export const mapsLink = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export type LocationId = (typeof LOCATIONS)[number]["id"];

export type Review = {
  /** Exact review text, copied from the platform */
  quote: string;
  /** Guest's first name as shown on the platform (leave out if not shown) */
  name?: string;
  /** Where the review was left; shows the matching logo */
  source: "airbnb" | "booking";
  /** Star rating, if known (shown as ★). Leave out for Booking.com scores out of 10. */
  stars?: number;
  /** Which apartment they stayed in, e.g. "Studio 302" (optional) */
  stay?: string;
};

/**
 * Real guest reviews shown in the gold band on the home page (they rotate).
 * While this list is empty, the band shows the Airbnb rating instead.
 */
export const REVIEWS: Review[] = [
  {
    quote:
      "Perfect Stay - Highly Recommended! We had an amazing stay! The place was exactly as described, super clean, comfortable and in a great location. The host was very responsive, friendly and made check-in super easy. Everything we needed was provided. Would definitely stay again!",
    name: "Moaz",
    source: "airbnb",
    stars: 5,
  },
  {
    quote:
      "Perfect last-minute find! The flat was clean, modern, and incredibly comfortable. The host was super responsive. Highly recommend for a great stay in Islamabad.",
    name: "Farhan",
    source: "airbnb",
    stars: 5,
  },
  {
    quote: "great apartment and location. prompt communication. v comfortable stay.",
    source: "booking",
  },
  {
    quote:
      "I had a wonderful stay at this hotel. The room was clean, comfortable, and well-maintained. The staff was very cooperative, polite, and helpful throughout my stay. The overall atmosphere was pleasant, and the service was excellent. I truly enjoyed my experience and would definitely love to stay here again. Highly recommended!",
    name: "Haseeb",
    source: "airbnb",
    stars: 5,
  },
  {
    quote: "The room was great n location was very peaceful",
    name: "Waleed",
    source: "airbnb",
    stars: 5,
  },
];
