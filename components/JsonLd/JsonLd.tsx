import { EMAIL, LANDLINE, OFFICE, SITE, SITE_URL, SOCIAL, WHATSAPP_NUMBER } from "@/config/site";
import { mainArea } from "@/lib/areas";
import { getAreas, getContent } from "@/lib/content";
import { absUrl, to24h } from "@/lib/format";

/** Renders one <script type="application/ld+json"> per entity (server-side). */
export function JsonLdScript({ data }: { data: object }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
  );
}

export const ORG_ID = `${SITE_URL}/#organization`;
/** Id kept stable for Google; it describes the area with the most listings (Top City-1). */
export const LODGING_ID = `${SITE_URL}/#lodging-top-city`;

const sameAs = [SOCIAL.instagram, SOCIAL.facebook, SOCIAL.googleMaps].filter(Boolean);

/**
 * Home page structured data:
 * - Organization: Just Move LLP and its Blue Area office
 * - LodgingBusiness: the area with the most listings (Top City-1)
 *
 * No aggregateRating on purpose: Google does not allow marking up review scores
 * taken from Airbnb/Booking.com. The rating is shown as visible text only.
 */
export default async function JsonLd() {
  const { units, settings } = await getContent();
  const main = mainArea(await getAreas());
  const prices = units.map((u) => u.priceFrom);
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
    name: `${SITE.name} ${main.name} Apartments`,
    description: SITE.description,
    url: `${SITE_URL}/`,
    image: settings.heroSlides.map((s) => absUrl(s.src)),
    telephone: `+${WHATSAPP_NUMBER}`,
    email: EMAIL,
    priceRange: `PKR ${fmt(Math.min(...prices))}–${fmt(Math.max(...prices))}`,
    currenciesAccepted: "PKR",
    checkinTime: to24h(settings.checkIn),
    checkoutTime: to24h(settings.checkOut),
    petsAllowed: false,
    smokingAllowed: false,
    address: {
      "@type": "PostalAddress",
      streetAddress: main.address,
      addressLocality: main.city,
      addressCountry: "PK",
    },
    ...(main.geo ? { geo: { "@type": "GeoCoordinates", latitude: main.geo.lat, longitude: main.geo.lng } } : {}),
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
