# Just Move dashboard (Sanity Studio)

Live at **https://justmove.sanity.studio** — log in with the Google account that owns it
(or one invited under *Manage → Members*).

The website (`../lib/content.ts`) reads this content and refreshes within about a minute of
a Publish. Nothing here needs a redeploy of the website.

## Developer notes

- `npm run dev` — run the dashboard locally (http://localhost:3333)
- `npx sanity schema deploy && npx sanity deploy` — publish dashboard changes (fields, layout)
- `npx tsx studio/scripts/export-seed.ts > studio/seed.ndjson` (from the repo root) — rebuild the
  import file from `data/`. Re-importing **overwrites** what was edited in the dashboard.

Windows note: `sanity deploy` (CLI 8.39) uploads an empty archive on Windows because its
bundled `tar` packs no files. Locally `node_modules/@sanity/cli/dist/actions/deploy/deployStudio.js`
was patched to use `C:/Windows/System32/tar.exe`; re-apply after reinstalling, or deploy from
macOS/Linux/CI.
