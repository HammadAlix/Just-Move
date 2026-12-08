/** Shapes of the content that comes from the Sanity dashboard (or the local seed data). */

export type Photo = { src: string; alt: string; width: number; height: number };

export type Unit = {
  slug: string;
  name: string;
  /** Short tag shown above the name, e.g. "Top City-1" (defaults to the area name). */
  tag: string;
  /** Area name, e.g. "Top City-1". Listings with the same area are grouped together on the site. */
  area: string;
  /** Full address shown on the page, e.g. "G-3, Mentmore Plaza, Block A, Top City-1, Islamabad" */
  address: string;
  city: string;
  /** Google Maps link (built from the address when not set in the dashboard) */
  mapUrl: string;
  /** Exact map pin, if known */
  geo?: { lat: number; lng: number };
  /** A sentence or two about the location (distance to the airport, what's nearby) */
  areaBlurb: string;
  /** Slug of the area guide page this listing links to, if any (e.g. "top-city-1-apartments") */
  areaPage?: string;
  /** This listing's long-stay discounts in % (its own, or the site-wide ones). 0 = no discount. */
  discounts: { weekly: number; monthly: number };
  guests: number;
  /** Number of bedrooms (0 for studios) */
  bedrooms: number;
  /** <title> for the stay page, 50–60 characters including " | Just Move" */
  seoTitle: string;
  /** Meta description, 140–160 characters, with price and a call to action */
  seoDescription: string;
  /** Date this unit's content last changed (YYYY-MM-DD); used for sitemap lastmod */
  updated: string;
  beds: string;
  baths: number;
  priceFrom: number;
  /** One line for the home page row. */
  summary: string;
  description: string;
  idealFor: string;
  /** Three short selling points shown near the top of the stay page. */
  highlights: { title: string; text: string }[];
  amenities: string[];
  images: Photo[];
  /** This apartment's Airbnb listing */
  airbnbUrl: string;
  /** Booking.com listing; leave out if the apartment isn't on Booking.com (the button is then hidden) */
  bookingUrl?: string;
};

/**
 * A listing as entered (dashboard or seed data), before the site fills in defaults:
 * tag falls back to the area, the map link to a search for the address, and empty
 * discounts to the site-wide ones.
 */
export type UnitInput = Omit<Unit, "tag" | "mapUrl" | "discounts"> & {
  tag?: string;
  mapUrl?: string;
  weeklyDiscount?: number | null;
  monthlyDiscount?: number | null;
};

/** The few unit fields the browser-side components need (navbar, booking bar, WhatsApp button). */
export type UnitLite = Pick<Unit, "slug" | "name" | "tag" | "priceFrom" | "guests">;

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

export type Slide = { src: string; alt: string; label: string };

export type Settings = {
  rating: { value: number; count: number };
  discounts: { weekly: number; monthly: number };
  /** e.g. "2:00 PM" */
  checkIn: string;
  /** e.g. "12:00 PM" */
  checkOut: string;
  heroSlides: Slide[];
};

export type LandingSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type LandingPage = {
  slug: string;
  /** Short name used in nav/footer links and breadcrumbs */
  label: string;
  /** Primary search phrase this page targets */
  target: string;
  seoTitle: string; // 50–60 characters
  seoDescription: string; // 140–160 characters
  eyebrow: string;
  h1: string;
  intro: string;
  image: Photo;
  sections: LandingSection[];
  /** Stay slugs to feature on the page */
  stays: string[];
  /** Other landing pages to link to */
  related: string[];
  faq?: { q: string; a: string }[];
  /** schema.org page type (defaults to WebPage, or FAQPage when faq is set) */
  schemaType?: "AboutPage" | "ContactPage";
  /** Pre-filled WhatsApp message for this page's CTA */
  whatsapp: string;
  updated: string;
};

/** A place where listings are, built from the listings themselves (grouped by area name). */
export type Area = {
  name: string;
  address: string;
  city: string;
  mapUrl: string;
  blurb: string;
  geo?: { lat: number; lng: number };
  /** Area guide page slug, if any */
  page?: string;
  units: { slug: string; name: string }[];
};

export type Content = {
  /** Apartments shown on the site, in display order */
  units: Unit[];
  /** Apartments switched off in the dashboard: their pages redirect to the area page */
  hidden: { slug: string; areaPage?: string }[];
  settings: Settings;
  reviews: Review[];
  pages: LandingPage[];
};
