import { defineArrayMember, defineField, defineType } from "sanity";
import { HomeIcon } from "@sanity/icons";

const PLACEHOLDERS =
  "You can write {price} for this apartment's price; it updates by itself when the price changes.";

/** One apartment: its page at /stays/<slug>, its card on the home page and its navbar entry. */
export default defineType({
  name: "apartment",
  title: "Apartment",
  type: "document",
  icon: HomeIcon,
  groups: [
    { name: "main", title: "Price & basics", default: true },
    { name: "location", title: "Location" },
    { name: "text", title: "Text" },
    { name: "photos", title: "Photos" },
    { name: "links", title: "Links" },
    { name: "seo", title: "Google (SEO)" },
  ],
  fields: [
    defineField({
      name: "visible",
      title: "Show on website",
      type: "boolean",
      group: "main",
      initialValue: true,
      description:
        "Turn off to hide this apartment everywhere. Its page then redirects to its area page (so Google links don't break). Turn it back on any time. Prefer this over deleting.",
    }),
    defineField({
      name: "priceFrom",
      title: "Price per night (PKR)",
      type: "number",
      group: "main",
      description: "The \"from\" nightly price, numbers only, e.g. 7000. Shown as PKR 7,000.",
      validation: (r) => r.required().integer().min(1000).max(1000000),
    }),
    defineField({
      name: "weeklyDiscount",
      title: "Weekly discount (%) for this listing",
      type: "number",
      group: "main",
      description: "For 7+ nights. Leave empty to use the site-wide discount (Site settings). 0 = no weekly discount for this listing.",
      validation: (r) => r.integer().min(0).max(60),
    }),
    defineField({
      name: "monthlyDiscount",
      title: "Monthly discount (%) for this listing",
      type: "number",
      group: "main",
      description: "For 28+ nights. Leave empty to use the site-wide discount. 0 = no monthly discount for this listing.",
      validation: (r) => r.integer().min(0).max(60),
    }),
    defineField({ name: "name", title: "Name", type: "string", group: "main", validation: (r) => r.required().max(40) }),
    defineField({
      name: "slug",
      title: "Web address",
      type: "slug",
      group: "main",
      description: "The page address: justmovellp.co/stays/<this>. Don't change it once the apartment is live (Google links would break).",
      options: { source: "name", maxLength: 60 },
      readOnly: ({ document }) => (document?._id ?? "").replace(/^drafts\./, "").startsWith("apt-"),
      validation: (r) =>
        r.required().custom((v) => (!v?.current || /^[a-z0-9-]+$/.test(v.current) ? true : "Use lowercase letters, numbers and dashes only")),
    }),
    defineField({ name: "tag", title: "Small label above the name", type: "string", group: "main", description: "Optional. Leave empty to show the area name.", validation: (r) => r.max(30) }),
    defineField({
      name: "area",
      title: "Area",
      type: "string",
      group: "location",
      description: "Neighbourhood, e.g. Top City-1, F-11, DHA Phase 2. Listings with exactly the same area are grouped together on the home and contact pages.",
      validation: (r) => r.required().max(40),
    }),
    defineField({ name: "address", title: "Full address", type: "string", group: "location", description: "Shown on the page, e.g. G-3, Mentmore Plaza, Block A, Top City-1, Islamabad", validation: (r) => r.required() }),
    defineField({ name: "city", title: "City", type: "string", group: "location", initialValue: "Islamabad", validation: (r) => r.required() }),
    defineField({
      name: "areaBlurb",
      title: "About the location",
      type: "text",
      rows: 2,
      group: "location",
      description: "One or two sentences, e.g. distance to the airport or what's nearby.",
    }),
    defineField({
      name: "mapUrl",
      title: "Google Maps link (optional)",
      type: "url",
      group: "location",
      description: "In Google Maps: Share → Copy link. Leave empty to search for the address instead.",
      validation: (r) => r.uri({ scheme: ["https"] }),
    }),
    defineField({
      name: "lat",
      title: "Map pin: latitude (optional)",
      type: "number",
      group: "location",
      description: "In Google Maps, right-click the exact spot and click the numbers to copy them, e.g. 33.583452, 72.861965. The first number goes here.",
      validation: (r) => r.min(-90).max(90),
    }),
    defineField({ name: "lng", title: "Map pin: longitude (optional)", type: "number", group: "location", description: "The second number, e.g. 72.861965", validation: (r) => r.min(-180).max(180) }),
    defineField({
      name: "areaPage",
      title: "Area guide page (optional)",
      type: "reference",
      group: "location",
      to: [{ type: "landingPage" }],
      weak: true,
      description: "If this listing is in Top City-1 or F-11, link it to that guide page. Leave empty for other areas.",
    }),
    defineField({ name: "guests", title: "Max guests", type: "number", group: "main", validation: (r) => r.required().integer().min(1).max(20) }),
    defineField({ name: "bedrooms", title: "Bedrooms", type: "number", group: "main", description: "0 for a studio", validation: (r) => r.required().integer().min(0).max(10) }),
    defineField({ name: "beds", title: "Beds", type: "string", group: "main", description: "e.g. 1 king bed", validation: (r) => r.required() }),
    defineField({ name: "baths", title: "Bathrooms", type: "number", group: "main", validation: (r) => r.required().integer().min(1).max(10) }),
    defineField({
      name: "order",
      title: "Display order",
      type: "number",
      group: "main",
      description: "Lower numbers show first (home page, navbar).",
      initialValue: 99,
      validation: (r) => r.integer(),
    }),

    defineField({ name: "summary", title: "One-line summary", type: "text", rows: 2, group: "text", description: "Shown on the home page card.", validation: (r) => r.required().max(160) }),
    defineField({ name: "description", title: "Description", type: "text", rows: 5, group: "text", validation: (r) => r.required() }),
    defineField({ name: "idealFor", title: "Ideal for", type: "string", group: "text", validation: (r) => r.required() }),
    defineField({
      name: "highlights",
      title: "Highlights",
      type: "array",
      group: "text",
      description: "Three short selling points near the top of the page.",
      of: [
        defineArrayMember({
          type: "object",
          name: "highlight",
          fields: [
            defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required().max(40) }),
            defineField({ name: "text", title: "Text", type: "string", validation: (r) => r.required().max(90) }),
          ],
        }),
      ],
      validation: (r) => r.max(3),
    }),
    defineField({
      name: "amenities",
      title: "Amenities",
      type: "array",
      group: "text",
      of: [defineArrayMember({ type: "string" })],
      validation: (r) => r.required().min(1),
    }),

    defineField({
      name: "photos",
      title: "Photos",
      type: "array",
      group: "photos",
      description: "Drag to reorder. The first photo is the cover. Landscape photos look best.",
      options: { layout: "grid" },
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Description (for Google and screen readers)",
              type: "string",
              description: "What the photo shows, e.g. \"King bedroom with balcony, Top City-1, near Islamabad Airport\"",
              validation: (r) => r.required(),
            }),
          ],
        }),
      ],
      validation: (r) => r.required().min(1),
    }),

    defineField({ name: "airbnbUrl", title: "Airbnb listing link", type: "url", group: "links", validation: (r) => r.required().uri({ scheme: ["https"] }) }),
    defineField({ name: "bookingUrl", title: "Booking.com listing link", type: "url", group: "links", description: "Leave empty if not on Booking.com (the button is then hidden).", validation: (r) => r.uri({ scheme: ["https"] }) }),

    defineField({
      name: "seoTitle",
      title: "Google title",
      type: "string",
      group: "seo",
      description: "Best 50–60 characters, ending with \" | Just Move\".",
      validation: (r) => [r.required(), r.max(65).warning("Google may cut titles longer than about 60 characters")],
    }),
    defineField({
      name: "seoDescription",
      title: "Google description",
      type: "text",
      rows: 3,
      group: "seo",
      description: `Best 140–160 characters. ${PLACEHOLDERS}`,
      validation: (r) => [r.required(), r.max(170).warning("Google may cut descriptions longer than about 160 characters")],
    }),
  ],
  orderings: [{ title: "Display order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: {
    select: { title: "name", price: "priceFrom", visible: "visible", area: "area", media: "photos.0" },
    prepare: ({ title, price, visible, area, media }) => ({
      title,
      subtitle: `${price ? `PKR ${Number(price).toLocaleString("en-US")}` : "No price"}${area ? ` · ${area}` : ""}${visible === false ? " · HIDDEN" : ""}`,
      media,
    }),
  },
});
