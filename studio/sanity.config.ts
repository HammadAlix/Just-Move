import { defineConfig } from "sanity";
import { structureTool, type StructureResolver } from "sanity/structure";
import { CogIcon, CommentIcon, DocumentTextIcon, HomeIcon } from "@sanity/icons";
import { dataset, projectId } from "./env";
import { schemaTypes } from "./schemaTypes";

/** One-of-a-kind documents: always open directly, can't be created again or deleted. */
const SINGLETONS = ["siteSettings", "guestReviews"];
/** Pages linked from Google and the menus: editable, but not created or deleted here. */
const FIXED = [...SINGLETONS, "landingPage"];

const structure: StructureResolver = (S) =>
  S.list()
    .title("Just Move")
    .items([
      S.listItem()
        .title("Apartments")
        .icon(HomeIcon)
        .child(S.documentTypeList("apartment").title("Apartments").defaultOrdering([{ field: "order", direction: "asc" }])),
      S.listItem()
        .title("Site settings")
        .icon(CogIcon)
        .child(S.document().schemaType("siteSettings").documentId("siteSettings").title("Discounts, times, rating & home photos")),
      S.listItem()
        .title("Guest reviews")
        .icon(CommentIcon)
        .child(S.document().schemaType("guestReviews").documentId("guestReviews").title("Guest reviews")),
      S.divider(),
      S.listItem()
        .title("Pages")
        .icon(DocumentTextIcon)
        .child(S.documentTypeList("landingPage").title("Pages")),
    ]);

export default defineConfig({
  name: "default",
  title: "Just Move",
  projectId,
  dataset,
  plugins: [structureTool({ structure })],
  schema: {
    types: schemaTypes,
    // "Create new" only offers apartments
    templates: (templates) => templates.filter((t) => !FIXED.includes(t.schemaType)),
  },
  document: {
    actions: (actions, { schemaType }) =>
      FIXED.includes(schemaType)
        ? actions.filter((a) => !["delete", "duplicate", "unpublish"].includes(a.action ?? ""))
        : actions,
    newDocumentOptions: (items) => items.filter((i) => !FIXED.includes(i.templateId)),
  },
});
