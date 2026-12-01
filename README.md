# Just Move

Website for Just Move LLP: serviced short-stay apartments in Islamabad. Guests enquire on WhatsApp or email (no online payments).

Built with Next.js (App Router), TypeScript and Tailwind CSS. Fully static, ready for Vercel.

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
