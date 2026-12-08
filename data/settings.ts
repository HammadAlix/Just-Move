import type { Review, Settings } from "@/lib/types";

/**
 * Seed data for the dashboard settings and guest reviews: imported into Sanity, and used
 * when no Sanity project is configured. On the live site the dashboard is the source of truth.
 */

export const SEED_SETTINGS: Settings = {
  rating: { value: 4.83, count: 29 },
  discounts: { weekly: 10, monthly: 15 },
  checkIn: "2:00 PM",
  checkOut: "12:00 PM",
  heroSlides: [
    { src: "/images/hero-2-bedroom-retreat-lounge-top-city-1-islamabad-airport.jpg", alt: "Lounge of the 2 Bedroom Retreat, Top City-1, near Islamabad Airport", label: "2 Bedroom Retreat" },
    { src: "/images/hero-1-bedroom-suite-lounge-top-city-1-islamabad-airport.jpg", alt: "Lounge of the 1 Bedroom Suite with backlit marble wall, Top City-1, near Islamabad Airport", label: "1 Bedroom Suite" },
    { src: "/images/hero-studio-retreat-303-top-city-1-islamabad-airport.jpg", alt: "Studio Retreat 303 with chandelier and marble TV wall, Top City-1, near Islamabad Airport", label: "Studio Retreat 303" },
  ],
};

/** Real guest reviews shown in the gold band on the home page (they rotate). */
export const SEED_REVIEWS: Review[] = [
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
