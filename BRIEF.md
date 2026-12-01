# Just Move — Website Build Brief

Give this whole folder to Claude in VS Code and say:
**"Read BRIEF.md and build this site in Next.js, matching design/home.html exactly."**

---

## 1. The business

**Just Move LLP**: serviced short-stay apartments in Islamabad, Pakistan. Listed on Airbnb (4.83★, 29 reviews, "Guest favourite") and Booking.com.
Tagline from the logo: *"Helping You Make The Right Move"*.

**Goal of the site:** look premium and get guests to message on **WhatsApp or email** (no online payment or booking engine). Bookings are handled manually by the owner.

## 2. Units

| Unit | Location | Guests | Beds | From (PKR/night) | Notes |
|---|---|---|---|---|---|
| 2 Bedroom Retreat (501) | Top City-1 | 4 | 2 king, 2 baths | 14,000 | Lounge, balcony, full kitchen, free snacks |
| 1 Bedroom Suite | Top City-1 | 2 | 1 queen | 8,400 | Separate lounge, lit marble feature wall, kitchen |
| Studio Retreat 303 | Top City-1 | 2 | 1 king | 7,000 | Marble TV wall, chandelier, kitchenette, balcony |
| Studio 302 | Top City-1 | 2 | 1 queen | 7,000 | Breakfast bar, kitchen, balcony |
| F-11 Terrace Home | F-11 Markaz | 4 | 2 queen, 2 baths | 20,000 | Upper portion, private terrace, car porch; optional breakfast & chauffeur (paid) |

Open questions (ask the owner): is the 1 Bed unit 501 or 402? Is the "Luxury Studio" on Booking.com a separate unit?

**Addresses**
- G-3, Mentmore Plaza, Block A, Top City-1, Islamabad: about 10 min to Islamabad International Airport, near the M1/M2 motorways.
- Street 38, F-11/3, Islamabad: 2–3 min walk to F-11 Markaz.

**House facts:** check-in 2 PM, check-out 12 PM, self check-in, fast Wi-Fi, Smart TV/Netflix, AC, welcome snacks/tea/coffee/water, hotel-style linen, no smoking, no pets. Weekly stays 10% off, monthly 15% off.

## 3. Design (approved)

`design/home.html` is the **approved home page**. Open it in a browser. Match it closely.

- **Colors:** black `#0E0D0B`, card `#16130F`, border `#2A251C`, gold `#D9B45E` (hover `#F1D58F`), cream section `#F3EBDD`, dark-gold text on cream `#8A6A1F`, heading text `#F6EFE2`, body text `#EDE4D3`, muted `#B8AD98`.
- **Fonts (Google):** headings *Cormorant Garamond* 500 (italic gold for accents); body *Jost* 300–600. Use `next/font/google`.
- **Home sections in order:**
  1. Nav: logo, Stays / Experience / Location / Contact, gold "WhatsApp us" pill.
  2. Hero: rounded photo card, ★ 4.83 badge, "Your stay near *Islamabad Airport.*", plus a cream booking bar (apartment / check-in / check-out / guests → "Ask on WhatsApp").
  3. Strip of 4 selling points.
  4. "Five homes, *one standard.*": one wide row per unit (photo, tag, name, description, "from PKR", Enquire).
  5. Cream "Every detail, ready before you arrive": arched photo collage plus 6 numbered perks.
  6. Gold review band.
  7. Location: two addresses plus a Google map embed.
  8. "Tell us your dates." CTA with WhatsApp and Email.
  9. Footer with Airbnb and Booking.com links.

## 4. Build spec

- **Next.js (App Router) + TypeScript + Tailwind CSS**, static (SSG), deploy on **Vercel**.
- **Pages:** `/` (home), `/stays/[slug]` (one per unit: gallery with lightbox, amenities, house rules, price, WhatsApp/Airbnb/Booking buttons), `/about`, `/contact`.
- **Unit data** in one file, `data/units.ts` (name, slug, tag, price, guests, beds, description, amenities, images, airbnbUrl, bookingUrl).
- **Contact config** in `config/site.ts`: `WHATSAPP_NUMBER`, `EMAIL`, social links (placeholders for now).
- **WhatsApp booking bar:** build a link `https://wa.me/<number>?text=` with a pre-filled message, e.g. "Hi Just Move, I'd like to book {unit} from {check-in} to {check-out} for {guests} guests."
- **Floating WhatsApp button** bottom-right on every page (mobile especially).
- **Images:** use `next/image`; photos are in `design/images/`. More full-size photos are in the owner's Google Drive folders: "501 pictures and video", "302 pictures and video", "303 pictures and videos", "f 11 pictures", "apt pictures". The 302 walkthrough video can be the hero video later.
- **SEO:** metadata per page, Open Graph images, `sitemap.xml`, `robots.txt`, and JSON-LD `LodgingBusiness` with `aggregateRating` 4.83/29. Target phrases: "apartment near Islamabad airport", "short stay Top City Islamabad", "F-11 apartment for rent per day".
- **Performance and accessibility:** mobile-first (nav collapses, booking bar stacks), Lighthouse 90+, real `<button>`/`<label>`, alt text on all images.
- **Subtle motion:** fade-up on scroll and image hover zoom. Keep it light.

## 5. Placeholders the owner will fill

WhatsApp number · email · Airbnb listing URLs · Booking.com URL · 3 real guest reviews · Instagram · Google Maps embed links · domain name.
