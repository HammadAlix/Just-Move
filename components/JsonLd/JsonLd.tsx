import { EMAIL, LOCATIONS, SITE, SITE_URL, SOCIAL, WHATSAPP_NUMBER } from "@/config/site";
import { UNITS } from "@/data/units";

export default function JsonLd() {
  const prices = UNITS.map((u) => u.priceFrom);
  const data = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "@id": `${SITE_URL}/#business`,
    name: SITE.legalName,
    alternateName: SITE.name,
    description: SITE.description,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.jpg`,
    image: [`${SITE_URL}/images/hero-2bed.jpg`, `${SITE_URL}/images/hero-1bed.jpg`, `${SITE_URL}/images/hero-303.jpg`],
    telephone: `+${WHATSAPP_NUMBER}`,
    email: EMAIL,
    priceRange: `PKR ${Math.min(...prices).toLocaleString("en-US")} – ${Math.max(...prices).toLocaleString("en-US")} per night`,
    currenciesAccepted: "PKR",
    checkinTime: "14:00",
    checkoutTime: "12:00",
    petsAllowed: false,
    smokingAllowed: false,
    address: {
      "@type": "PostalAddress",
      streetAddress: "G-3, Mentmore Plaza, Block A, Top City-1",
      addressLocality: "Islamabad",
      addressCountry: "PK",
    },
    location: LOCATIONS.map((l) => ({
      "@type": "Place",
      name: l.name,
      address: { "@type": "PostalAddress", streetAddress: l.address, addressLocality: "Islamabad", addressCountry: "PK" },
    })),
    amenityFeature: ["Self check-in", "Free Wi-Fi", "Smart TV", "Air conditioning", "Kitchen", "Welcome snacks"].map(
      (name) => ({ "@type": "LocationFeatureSpecification", name, value: true }),
    ),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: SITE.rating.value,
      reviewCount: SITE.rating.count,
      bestRating: 5,
    },
    sameAs: [SOCIAL.airbnb, SOCIAL.booking, SOCIAL.instagram].filter(Boolean),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
