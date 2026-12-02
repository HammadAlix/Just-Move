# Just Move

Website for Just Move LLP: serviced short-stay apartments in Islamabad. Guests enquire on WhatsApp or email (no online payments).

Built with Next.js (App Router), TypeScript and plain CSS Modules. Fully static, ready for Vercel.

## Project structure

```
app/
  globals.css                  colours, fonts, reset, shared classes (.container, .eyebrow, .btn)
  layout.tsx                   fonts, <head>, nav/footer around every page
  page.tsx                     home page (just lists the sections)
  stays/[slug]/page.tsx        apartment page (+ page.module.css for its 2-column layout)
components/
  <Name>/<Name>.tsx            one folder per component,
  <Name>/<Name>.module.css     with its own styles next to it
  home/<Section>/              sections used only on the home page
  stay/<Section>/              sections used only on apartment pages
config/site.ts                 contact details, addresses, reviews
data/units.ts                  apartments
lib/                           small helpers (WhatsApp links, dates)
```

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

Production build: `npm run build && npm start`.

## Where to edit things

| What | File |
|---|---|
| WhatsApp number, email, social links, addresses, reviews | `config/site.ts` |
| Apartments: names, prices, descriptions, amenities, Airbnb/Booking links | `data/units.ts` |
| Photo list per apartment (paths, alt text, sizes) | `data/photos.json` |
| Photos | `public/images/stays/<apartment>/` |
| Home page | `app/page.tsx` |
| Apartment pages | `app/stays/[slug]/page.tsx` |

Placeholders marked `TODO` still need real values before launch.

## Deploy

Import the repo in Vercel. Optionally set `NEXT_PUBLIC_SITE_URL` to the final domain so links in the sitemap and social previews use it.
