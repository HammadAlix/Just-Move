/**
 * Sanity dashboard connection (read-only, no token needed: the dataset is public and
 * only holds what the website shows anyway).
 * Set NEXT_PUBLIC_SANITY_PROJECT_ID="" to use the seed data in data/ instead (offline development).
 */
export const SANITY = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "lsws9tyk",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  apiVersion: "2025-02-19",
} as const;

/** How often (seconds) the site checks the dashboard for changes. */
export const CONTENT_REVALIDATE = 60;
