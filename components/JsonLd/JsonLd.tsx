import { EMAIL, LANDLINE, LOCATIONS, OFFICE, SITE, SITE_URL, SOCIAL, WHATSAPP_NUMBER } from "@/config/site";
import { UNITS } from "@/data/units";

/** Renders one <script type="application/ld+json"> per entity (server-side). */
export function JsonLdScript({ data }: { data: object }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
  );
}

export const ORG_ID = `${SITE_URL}/#organization`;
export const LODGING_ID = `${SITE_URL}/#lodging-top-city`;

const sameAs = [SOCIAL.instagram, SOCIAL.facebook, SOCIAL.googleMaps].filter(Boolean);

/**
 * Home page structured data:
 * - Organization: Just Move LLP and its Blue Area office
 * - LodgingBusiness: the Top City-1 apartments
 *
 * No aggregateRating on purpose: Google does not allow marking up review scores
 * taken from Airbnb/Booking.com. The rating is shown as visible text only.
 */
export default function JsonLd() {
  const topCity = LOCATIONS.find((l) => l.id === "top-city")!;
  const prices = UNITS.map((u) => u.priceFrom);
  const fmt = (n: number) => n.toLocaleString("en-US");

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE.legalName,
    alternateName: SITE.name,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/images/logo.jpg`,
    email: EMAIL,
    telephone: LANDLINE.tel,
    address: {
      "@type": "PostalAddress",
      streetAddress: OFFICE.streetAddress,
      addressLocality: OFFICE.locality,
      addressCountry: OFFICE.country,
    },
    location: {
      "@type": "Place",
      name: "Just Move LLP office, Blue Area",
      geo: { "@type": "GeoCoordinates", latitude: OFFICE.geo.lat, longitude: OFFICE.geo.lng },
      ...(SOCIAL.googleMaps ? { hasMap: SOCIAL.googleMaps } : {}),
    },
    contactPoint: [
      { "@type": "ContactPoint", contactType: "reservations", telephone: `+${WHATSAPP_NUMBER}`, availableLanguage: ["English", "Urdu"] },
      { "@type": "ContactPoint", contactType: "customer service", telephone: LANDLINE.tel, email: EMAIL },
    ],
    sameAs,
  };

  const lodging = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "@id": LODGING_ID,
    name: `${SITE.name} Top City-1 Apartments`,
    description: SITE.description,
    url: `${SITE_URL}/`,
    image: [`${SITE_URL}/images/hero-2-bedroom-retreat-lounge-top-city-1-islamabad-airport.jpg`, `${SITE_URL}/images/hero-1-bedroom-suite-lounge-top-city-1-islamabad-airport.jpg`, `${SITE_URL}/images/hero-studio-retreat-303-top-city-1-islamabad-airport.jpg`],
    telephone: `+${WHATSAPP_NUMBER}`,
    email: EMAIL,
    priceRange: `PKR ${fmt(Math.min(...prices))}–${fmt(Math.max(...prices))}`,
    currenciesAccepted: "PKR",
    checkinTime: "14:00",
    checkoutTime: "12:00",
    petsAllowed: false,
    smokingAllowed: false,
    address: {
      "@type": "PostalAddress",
      streetAddress: topCity.streetAddress,
      addressLocality: "Islamabad",
      addressCountry: "PK",
    },
    ...(topCity.geo ? { geo: { "@type": "GeoCoordinates", latitude: topCity.geo.lat, longitude: topCity.geo.lng } } : {}),
    amenityFeature: ["Self check-in", "Free Wi-Fi", "Smart TV", "Air conditioning", "Kitchen", "Welcome snacks"].map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
    parentOrganization: { "@id": ORG_ID },
  };

  return (
    <>
      <JsonLdScript data={organization} />
      <JsonLdScript data={lodging} />
    </>
  );
}
