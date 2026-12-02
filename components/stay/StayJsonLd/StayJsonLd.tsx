import { LOCATIONS, SITE_URL } from "@/config/site";
import type { Unit } from "@/data/units";

/** Structured data for search engines: the Apartment plus a breadcrumb trail. */
export default function StayJsonLd({ unit: u }: { unit: Unit }) {
  const loc = LOCATIONS.find((l) => l.id === u.location)!;
  const url = `${SITE_URL}/stays/${u.slug}`;
  const bedrooms = u.slug.startsWith("studio") ? 0 : u.guests / 2;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Apartment",
        "@id": `${url}#apartment`,
        name: u.name,
        description: u.description,
        url,
        image: u.images.map((p) => `${SITE_URL}${p.src}`),
        occupancy: { "@type": "QuantitativeValue", maxValue: u.guests },
        numberOfBedrooms: bedrooms,
        numberOfBathroomsTotal: u.baths,
        petsAllowed: false,
        address: { "@type": "PostalAddress", streetAddress: loc.address, addressLocality: "Islamabad", addressCountry: "PK" },
        amenityFeature: u.amenities.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
        containedInPlace: { "@id": `${SITE_URL}/#business` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Stays", item: `${SITE_URL}/#stays` },
          { "@type": "ListItem", position: 3, name: u.name, item: url },
        ],
      },
    ],
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
  );
}
