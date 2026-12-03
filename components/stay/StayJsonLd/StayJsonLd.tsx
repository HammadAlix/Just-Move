import { JsonLdScript, LODGING_ID } from "@/components/JsonLd/JsonLd";
import { LOCATIONS, SITE_URL } from "@/config/site";
import type { Unit } from "@/data/units";

/** Structured data for a stay page: the Apartment (with an Offer) and a breadcrumb trail. */
export default function StayJsonLd({ unit: u }: { unit: Unit }) {
  const loc = LOCATIONS.find((l) => l.id === u.location)!;
  const url = `${SITE_URL}/stays/${u.slug}`;
  const isStudio = u.slug.startsWith("studio");
  const bedrooms = isStudio ? 0 : u.bedrooms;

  const apartment = {
    "@context": "https://schema.org",
    "@type": "Apartment",
    "@id": `${url}#apartment`,
    name: u.name,
    description: u.description,
    url,
    image: u.images.map((p) => `${SITE_URL}${p.src}`),
    numberOfRooms: isStudio ? 1 : u.bedrooms + 1,
    numberOfBedrooms: bedrooms,
    numberOfBathroomsTotal: u.baths,
    occupancy: { "@type": "QuantitativeValue", maxValue: u.guests, unitText: "guests" },
    petsAllowed: false,
    address: { "@type": "PostalAddress", streetAddress: loc.streetAddress, addressLocality: "Islamabad", addressCountry: "PK" },
    amenityFeature: u.amenities.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
    // The F-11 home is a separate location; Top City-1 units belong to the Top City LodgingBusiness
    ...(u.location === "top-city" ? { containedInPlace: { "@id": LODGING_ID } } : {}),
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
