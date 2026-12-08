import { defineArrayMember, defineField, defineType } from "sanity";
import { DocumentTextIcon } from "@sanity/icons";

const PLACEHOLDERS =
  "Placeholders filled in automatically: {weekly} {monthly} (discount %), {checkIn} {checkOut}, {rating}, {from} (lowest price), {price:studio-302} (that apartment's price).";

/**
 * Text of the guide/area pages (e.g. /islamabad-airport-apartments, /faq).
 * These pages can be edited but not created or deleted here, since their addresses are
 * linked from Google and the site's menus.
 */
export default defineType({
  name: "landingPage",
  title: "Page",
  type: "document",
  icon: DocumentTextIcon,
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "links", title: "Apartments & links" },
    { name: "seo", title: "Google (SEO)" },
  ],
  fields: [
    defineField({ name: "label", title: "Short name", type: "string", group: "content", description: "Used in menus and breadcrumbs.", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "Web address", type: "slug", group: "content", readOnly: true }),
    defineField({ name: "eyebrow", title: "Small text above the heading", type: "string", group: "content", validation: (r) => r.required() }),
    defineField({ name: "h1", title: "Main heading", type: "string", group: "content", validation: (r) => r.required() }),
    defineField({ name: "intro", title: "Intro paragraph", type: "text", rows: 4, group: "content", description: PLACEHOLDERS, validation: (r) => r.required() }),
    defineField({
      name: "image",
      title: "Main photo",
      type: "image",
      group: "content",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Description (for Google and screen readers)", type: "string", validation: (r) => r.required() })],
      validation: (r) => r.required(),
    }),
    defineField({
      name: "sections",
      title: "Sections",
      type: "array",
      group: "content",
      description: PLACEHOLDERS,
      of: [
        defineArrayMember({
          type: "object",
          name: "section",
          fields: [
            defineField({ name: "heading", title: "Heading", type: "string", validation: (r) => r.required() }),
            defineField({ name: "paragraphs", title: "Paragraphs", type: "array", of: [defineArrayMember({ type: "text", rows: 4 })] }),
            defineField({ name: "bullets", title: "Bullet points", type: "array", of: [defineArrayMember({ type: "string" })] }),
          ],
          preview: { select: { title: "heading" } },
        }),
      ],
    }),
    defineField({
      name: "faq",
      title: "Questions & answers",
      type: "array",
      group: "content",
      description: `Shown as a Q&A list and marked up for Google. ${PLACEHOLDERS}`,
      of: [
        defineArrayMember({
          type: "object",
          name: "qa",
          fields: [
            defineField({ name: "q", title: "Question", type: "string", validation: (r) => r.required() }),
            defineField({ name: "a", title: "Answer", type: "text", rows: 3, validation: (r) => r.required() }),
          ],
          preview: { select: { title: "q", subtitle: "a" } },
        }),
      ],
    }),
    defineField({
      name: "whatsapp",
      title: "WhatsApp message",
      type: "string",
      group: "content",
      description: "Pre-filled message when someone taps the WhatsApp button on this page.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "stays",
      title: "Apartments shown on this page",
      type: "array",
      group: "links",
      of: [defineArrayMember({ type: "reference", to: [{ type: "apartment" }], weak: true })],
    }),
    defineField({
      name: "related",
      title: "Related pages",
      type: "array",
      group: "links",
      of: [defineArrayMember({ type: "reference", to: [{ type: "landingPage" }], weak: true })],
    }),
    defineField({ name: "target", title: "Main search phrase", type: "string", group: "seo", description: "For reference only; not shown on the page." }),
    defineField({
      name: "seoTitle",
      title: "Google title",
      type: "string",
      group: "seo",
      description: "Best 50–60 characters.",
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
    defineField({
      name: "schemaType",
      title: "Page type (for Google)",
      type: "string",
      group: "seo",
      readOnly: true,
      options: { list: ["AboutPage", "ContactPage"] },
    }),
  ],
  preview: { select: { title: "label", subtitle: "slug.current" } },
});
