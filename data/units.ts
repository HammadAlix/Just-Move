import { SOCIAL } from "@/config/site";
import type { Photo, UnitInput } from "@/lib/types";
import photos from "./photos.json";

/**
 * Seed data for the apartments: what was imported into the Sanity dashboard, and what the
 * site uses when no Sanity project is configured (local development). On the live site the
 * dashboard is the source of truth; editing this file does not change the live site.
 */

/** Where each listing is (in the dashboard these are fields on every listing). */
const TOP_CITY = {
  area: "Top City-1",
  address: "G-3, Mentmore Plaza, Block A, Top City-1, Islamabad",
  city: "Islamabad",
  geo: { lat: 33.583452, lng: 72.861965 },
  areaBlurb: "8.4 km (about 13 minutes) from Islamabad International Airport, near the M1 and M2 motorways.",
  areaPage: "top-city-1-apartments",
};

const F11 = {
  area: "F-11",
  address: "Street 38, F-11/3, Islamabad",
  city: "Islamabad",
  areaBlurb: "A short walk to F-11 Markaz's cafés and shops.",
  areaPage: "f-11-apartments",
};

const COMMON = [
  "Self check-in",
  "Fast Wi-Fi",
  "Smart TV with Netflix",
  "Air conditioning",
  "Welcome snacks, tea, coffee & water",
  "Hotel-style linen & towels",
];

const P = photos as Record<string, Photo[]>;

export const SEED_UNITS: UnitInput[] = [
  {
    slug: "2-bedroom-retreat",
    name: "2 Bedroom Retreat",
    tag: "Top City-1",
    ...TOP_CITY,
    guests: 4,
    bedrooms: 2,
    seoTitle: "2 Bedroom Apartment near Islamabad Airport | Just Move",
    seoDescription: "Two king bedrooms, 2 baths, full kitchen and balcony in Top City-1, 13 min from Islamabad Airport. From {price}/night. Book your dates on WhatsApp.",
    updated: "2026-12-07",
    beds: "2 king beds",
    baths: 2,
    priceFrom: 14000,
    summary:
      "Two king bedrooms with private bathrooms, a colourful lounge, balcony and full kitchen.",
    description:
      "Our largest Top City apartment: two king bedrooms, each with its own bathroom, a bright lounge with velvet sofas, a balcony and a fully equipped kitchen. Plenty of room to spread out, ten minutes from Islamabad International Airport.",
    idealFor: "Families, small groups and longer work trips",
    highlights: [
      { title: "Two en-suite king rooms", text: "Everyone gets their own bed and bathroom." },
      { title: "Full kitchen", text: "Hob, microwave, kettle and toaster for longer stays." },
      { title: "Balcony", text: "Fresh air above Top City-1." },
    ],
    amenities: [...COMMON, "Full kitchen", "Balcony", "2 private bathrooms", "Dining table for four"],
    images: P["2-bedroom-retreat"],
    airbnbUrl: "https://www.airbnb.com/rooms/1339001537279069236",
  },
  {
    slug: "1-bedroom-suite",
    name: "1 Bedroom Suite",
    tag: "Top City-1",
    ...TOP_CITY,
    guests: 2,
    bedrooms: 1,
    seoTitle: "1 Bedroom Suite near Islamabad Airport | Just Move",
    seoDescription: "Serviced 1 bedroom suite with lounge and kitchen in Top City-1, 13 min from Islamabad Airport. Self check-in. From {price}/night. WhatsApp us.",
    updated: "2026-12-07",
    beds: "1 queen bed",
    baths: 1,
    priceFrom: 8400,
    summary: "A separate lounge with a lit marble feature wall, queen bedroom and kitchen.",
    description:
      "A one-bedroom suite with a separate lounge built around a backlit marble feature wall, a queen bedroom with its own glowing marble wall and a kitchen. Room to work, relax and sleep in separate spaces.",
    idealFor: "Couples and business travellers",
    highlights: [
      { title: "Separate lounge", text: "A proper living room, not just a bedroom." },
      { title: "Backlit marble walls", text: "Warm, hotel-style lighting at night." },
      { title: "Balcony view", text: "Open views across Top City-1." },
    ],
    amenities: [...COMMON, "Kitchen", "Separate lounge", "Balcony"],
    images: P["1-bedroom-suite"],
    airbnbUrl: "https://www.airbnb.com/rooms/1461326390951325382",
    bookingUrl: SOCIAL.booking,
  },
  {
    slug: "studio-retreat-303",
    name: "Studio Retreat 303",
    tag: "Top City-1",
    ...TOP_CITY,
    guests: 2,
    bedrooms: 0,
    seoTitle: "Studio 303 near Islamabad Airport, Top City | Just Move",
    seoDescription: "King-bed studio with chandelier, kitchenette and balcony in Top City-1, 13 min from Islamabad Airport. From {price}/night. Book on WhatsApp.",
    updated: "2026-12-07",
    beds: "1 king bed",
    baths: 1,
    priceFrom: 7000,
    summary: "King bed, marble TV wall, chandelier, kitchenette and balcony.",
    description:
      "A boutique studio with a king bed, marble TV wall, chandelier, mustard velvet sofa, kitchenette and balcony. A calm, polished base for couples and solo travellers.",
    idealFor: "Couples, solo travellers and layovers",
    highlights: [
      { title: "King bed", text: "Hotel-style bedding with a welcome kit." },
      { title: "Chandelier & marble wall", text: "A studio that feels like a suite." },
      { title: "Kitchenette", text: "Hob, kettle and microwave." },
    ],
    amenities: [...COMMON, "Kitchenette", "Balcony"],
    images: P["studio-retreat-303"],
    airbnbUrl: "https://www.airbnb.com/rooms/1407120839313851876",
  },
  {
    slug: "studio-302",
    name: "Studio 302",
    tag: "Top City-1",
    ...TOP_CITY,
    guests: 2,
    bedrooms: 0,
    seoTitle: "Studio 302 near Islamabad Airport, Top City | Just Move",
    seoDescription: "Short-stay studio in Top City-1 for layovers: queen bed, breakfast bar, self check-in, 13 min from Islamabad Airport. From {price}/night. Book on WhatsApp.",
    updated: "2026-12-07",
    beds: "1 queen bed",
    baths: 1,
    priceFrom: 7000,
    summary: "Queen bed, breakfast bar, kitchen and balcony, ideal for layovers.",
    description:
      "A smart studio with a queen bed, wooden slat divider, breakfast bar, kitchen and balcony. Thirteen minutes from the airport, it's made for layovers and early flights.",
    idealFor: "Layovers and short business trips",
    highlights: [
      { title: "13 min to the airport", text: "Easy for early or late flights." },
      { title: "Breakfast bar", text: "Two bar stools under a pendant light." },
      { title: "Self check-in", text: "Arrive any hour, no waiting." },
    ],
    amenities: [...COMMON, "Kitchen", "Breakfast bar", "Balcony"],
    images: P["studio-302"],
    airbnbUrl: "https://www.airbnb.com/rooms/1436817989907571024",
  },
  {
    slug: "f-11-terrace-home",
    name: "F-11 Terrace Home",
    tag: "F-11 Markaz",
    ...F11,
    guests: 4,
    bedrooms: 2,
    seoTitle: "F-11 Apartment for Rent per Day, Terrace Home | Just Move",
    seoDescription: "Two-bedroom F-11 home for rent per day, a 2–3 min walk to F-11 Markaz, with private terrace and car porch. From {price}/night. Book on WhatsApp.",
    updated: "2026-12-07",
    beds: "2 queen beds",
    baths: 2,
    priceFrom: 20000,
    summary: "A two-bedroom upper portion with a private terrace, TV lounge and car porch.",
    description:
      "A two-bedroom upper portion on Street 38, F-11/3, a 2–3 minute walk from F-11 Markaz. Private terrace with a swing seat, TV lounge, dining area, full kitchen and car porch. Breakfast and a chauffeur can be arranged at extra cost.",
    idealFor: "Families and groups who want the city centre",
    highlights: [
      { title: "Private terrace", text: "Rattan seating and a swing, just for you." },
      { title: "Walk to F-11 Markaz", text: "Cafés and shops 2–3 minutes away." },
      { title: "Car porch", text: "Off-street parking on site." },
    ],
    amenities: [
      ...COMMON,
      "Private terrace",
      "Car porch",
      "TV lounge",
      "Full kitchen",
      "Dining table for four",
      "Breakfast on request (paid)",
      "Chauffeur on request (paid)",
    ],
    images: P["f-11-terrace-home"],
    airbnbUrl: "https://www.airbnb.com/rooms/1592700030352740079",
  },
];

