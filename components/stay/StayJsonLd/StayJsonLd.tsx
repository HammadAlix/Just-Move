import { JsonLdScript, LODGING_ID } from "@/components/JsonLd/JsonLd";
import { SITE_URL } from "@/config/site";
import { mainArea } from "@/lib/areas";
import { getAreas } from "@/lib/content";
import { absUrl } from "@/lib/format";
import type { Unit } from "@/lib/types";

/** Structured data for a stay page: the Apartment (with an Offer) and a breadcrumb trail. */
export default async function StayJsonLd({ unit: u }: { unit: Unit }) {
  const main = mainArea(await getAreas());
  const url = `${SITE_URL}/stays/${u.slug}`;
  const isStudio = u.bedrooms === 0;
  const bedrooms = isStudio ? 0 : u.bedrooms;

  const apartment = {
    "@context": "https://schema.org",
    "@type": "Apartment",
    "@id": `${url}#apartment`,
    name: u.name,
    description: u.description,
    url,
    image: u.images.map((p) => absUrl(p.src)),
    numberOfRooms: isStudio ? 1 : u.bedrooms + 1,
    numberOfBedrooms: bedrooms,
    numberOfBathroomsTotal: u.baths,
    occupancy: { "@type": "QuantitativeValue", maxValue: u.guests, unitText: "guests" },
    petsAllowed: false,
    address: { "@type": "PostalAddress", streetAddress: u.address, addressLocality: u.city, addressCountry: "PK" },
    ...(u.geo ? { geo: { "@type": "GeoCoordinates", latitude: u.geo.lat, longitude: u.geo.lng } } : {}),
    amenityFeature: u.amenities.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
    // Listings in the main area (most listings, e.g. Top City-1) belong to its LodgingBusiness
    ...(u.area === main?.name ? { containedInPlace: { "@id": LODGING_ID } } : {}),
    offers: {
      "@type": "Offer",
      price: u.priceFrom,
      priceCurrency: "PKR",
      url,
      availability: "https://schema.org/InStock",
      description: "Nightly rate from; weekly and monthly discounts available",
    },
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Stays", item: `${SITE_URL}/#stays` },
      { "@type": "ListItem", position: 3, name: u.name, item: url },
    ],
  };

  return (
    <>
      <JsonLdScript data={apartment} />
      <JsonLdScript data={breadcrumb} />
    </>
  );
}
