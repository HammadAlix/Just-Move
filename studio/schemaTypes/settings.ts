import { defineArrayMember, defineField, defineType } from "sanity";
import { CogIcon, CommentIcon } from "@sanity/icons";

const TIME = /^(1[0-2]|[1-9]):[0-5]\d (AM|PM)$/;

/** Site-wide settings (one document, id "siteSettings"). */
export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  icon: CogIcon,
  groups: [
    { name: "rates", title: "Discounts & times", default: true },
    { name: "rating", title: "Airbnb rating" },
    { name: "hero", title: "Home page photos" },
  ],
  fields: [
    defineField({
      name: "weeklyDiscount",
      title: "Weekly discount (%)",
      type: "number",
      group: "rates",
      description: "For stays of 7 nights or more. Updates every page that mentions it.",
      validation: (r) => r.required().integer().min(0).max(50),
    }),
    defineField({
      name: "monthlyDiscount",
      title: "Monthly discount (%)",
      type: "number",
      group: "rates",
      description: "For stays of 28 nights or more.",
      validation: (r) => r.required().integer().min(0).max(60),
    }),
    defineField({
      name: "checkIn",
      title: "Check-in time",
      type: "string",
      group: "rates",
      description: "Format: 2:00 PM",
      validation: (r) => r.required().regex(TIME, { name: "time like 2:00 PM" }),
    }),
    defineField({
      name: "checkOut",
      title: "Check-out time",
      type: "string",
      group: "rates",
      description: "Format: 12:00 PM",
      validation: (r) => r.required().regex(TIME, { name: "time like 12:00 PM" }),
    }),
    defineField({
      name: "ratingValue",
      title: "Airbnb rating",
      type: "number",
      group: "rating",
      description: "e.g. 4.83",
      validation: (r) => r.required().min(1).max(5).precision(2),
    }),
    defineField({
      name: "ratingCount",
      title: "Number of Airbnb reviews",
      type: "number",
      group: "rating",
      validation: (r) => r.required().integer().min(0),
    }),
    defineField({
      name: "heroSlides",
      title: "Home page slideshow",
      type: "array",
      group: "hero",
      description: "The big photos at the top of the home page (2–4 work best). The first one loads first, so make it your best photo.",
      of: [
        defineArrayMember({
          type: "object",
          name: "slide",
          fields: [
            defineField({
              name: "image",
              title: "Photo",
              type: "image",
              options: { hotspot: true },
              fields: [defineField({ name: "alt", title: "Description (for Google and screen readers)", type: "string", validation: (r) => r.required() })],
              validation: (r) => r.required(),
            }),
            defineField({ name: "label", title: "Caption", type: "string", description: "Small text on the photo, e.g. the apartment name", validation: (r) => r.required().max(40) }),
          ],
          preview: { select: { title: "label", media: "image" } },
        }),
      ],
      validation: (r) => r.required().min(1).max(5),
    }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});

/** The rotating guest reviews on the home page (one document, id "guestReviews"). */
export const guestReviews = defineType({
  name: "guestReviews",
  title: "Guest reviews",
  type: "document",
  icon: CommentIcon,
  fields: [
    defineField({
      name: "reviews",
      title: "Reviews",
      type: "array",
      description: "Shown in this order on the home page and rotated. Drag to reorder. Copy reviews word-for-word from Airbnb or Booking.com.",
      of: [
        defineArrayMember({
          type: "object",
          name: "review",
          fields: [
            defineField({ name: "quote", title: "Review text", type: "text", rows: 4, validation: (r) => r.required() }),
            defineField({ name: "name", title: "Guest's first name", type: "string", description: "Leave empty if the platform doesn't show it." }),
            defineField({
              name: "source",
              title: "Platform",
              type: "string",
              options: { list: [{ title: "Airbnb", value: "airbnb" }, { title: "Booking.com", value: "booking" }], layout: "radio" },
              validation: (r) => r.required(),
            }),
            defineField({ name: "stars", title: "Stars", type: "number", description: "1–5. Leave empty for Booking.com scores out of 10.", validation: (r) => r.integer().min(1).max(5) }),
            defineField({ name: "stay", title: "Apartment stayed in (optional)", type: "string" }),
          ],
          preview: {
            select: { title: "name", subtitle: "quote", source: "source" },
            prepare: ({ title, subtitle, source }) => ({
              title: `${title || "Guest"} · ${source === "booking" ? "Booking.com" : "Airbnb"}`,
              subtitle,
            }),
          },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Guest reviews" }) },
});
