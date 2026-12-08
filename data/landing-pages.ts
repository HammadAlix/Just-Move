/**
 * Content for the landing pages (one route each, e.g. /islamabad-airport-apartments).
 * Rendered by app/[landing]/page.tsx with components/landing/LandingPage.
 *
 * Seed data: imported into the Sanity dashboard, and used when no Sanity project is configured.
 * Text can use placeholders that are filled in from the dashboard settings:
 * {weekly} {monthly} {checkIn} {checkOut} {rating} {from} (lowest price) {price:<apartment-slug>}
 *
 * Only facts we know are written here. Anything still to be confirmed by the owner is
 * phrased as "ask us on WhatsApp" on the page and marked with a TODO(owner) comment.
 */

import type { LandingPage } from "@/lib/types";

const TOP_CITY_UNITS = ["2-bedroom-retreat", "1-bedroom-suite", "studio-retreat-303", "studio-302"];

export const SEED_PAGES: LandingPage[] = [
  // ─────────────────────────────────────────────────────────────
  {
    slug: "islamabad-airport-apartments",
    label: "Apartments near Islamabad Airport",
    target: "apartment near Islamabad airport",
    seoTitle: "Apartment near Islamabad Airport, Top City-1 | Just Move",
    seoDescription:
      "Serviced apartments 13 minutes from Islamabad International Airport with self check-in for late-night arrivals. Studios to 2 beds from {from}/night.",
    eyebrow: "Islamabad International Airport",
    h1: "Apartments near Islamabad Airport",
    intro:
      "Landing late, leaving early or stopping over between flights? Our four serviced apartments in Top City-1 are about 13 minutes from Islamabad International Airport, so you can go from the arrivals hall to a quiet, clean apartment without crossing the city. Every stay has self check-in, fast Wi-Fi and a welcome tray waiting for you.",
    image: { src: "/images/stays/studio-302/studio-302-bed-breakfast-bar-top-city-1-islamabad-airport.jpg", alt: "Studio 302 bed and breakfast bar, Top City-1, near Islamabad Airport", width: 1500, height: 2000 },
    sections: [
      {
        heading: "Why stay near the airport instead of in the city",
        paragraphs: [
          "The new Islamabad International Airport sits well outside the city centre, so a hotel in Blue Area or F-sectors can mean a long drive at 3 AM. Top City-1 is next to the airport and close to the M1 and M2 motorways, which makes it a practical base for transit stays, early departures and anyone driving on to Peshawar or Lahore.",
          "The drive from Islamabad International Airport to our building, Mentmore Plaza in Block A, is 8.4 km, about 13 minutes by car. Send us your flight time on WhatsApp and we will share directions and the best pick-up point for your taxi or ride-hailing driver.",
        ],
      },
      {
        heading: "Late-night arrival? Check yourself in",
        paragraphs: [
          "Flights into Islamabad often land after midnight. All our Top City-1 apartments have self check-in, so you never wait for someone to bring a key. We send the entry details on WhatsApp before you land, and our team is a message away if you need anything.",
          "Hungry or need something after a late landing? Health Care Pharmacy nearby is open 24 hours, restaurants such as The Platter House and M61 Restaurant stay open until 1 AM or later, and Top City Mart delivers groceries, food and medicine around the clock.",
          "Standard check-in is from {checkIn} and check-out is by {checkOut}. If your flight lands early in the morning or leaves late at night, ask us about the dates you need and we will tell you what is possible.",
        ],
      },
      {
        heading: "What is waiting in the apartment",
        paragraphs: [
          "After a long flight, the basics matter. Each apartment is cleaned and set up before you arrive, with hotel-style linen and towels, air conditioning, a Smart TV and fast Wi-Fi for messages home or a work call.",
        ],
        bullets: [
          "Welcome tray with tea, coffee, snacks and bottled water",
          "Kitchen or kitchenette, so you can make something at any hour",
          "Fast Wi-Fi and a Smart TV with Netflix",
          "Hotel-style bedding, towels and a welcome kit",
        ],
      },
      {
        heading: "Airport pickup",
        paragraphs: [
          // TODO(owner): confirm whether airport pickup is offered, and the price.
          "If you would like help getting from the terminal to the apartment, message us your flight number on WhatsApp and we will tell you the options for your arrival time.",
        ],
      },
      {
        heading: "Choose your apartment",
        paragraphs: [
          "Solo travellers and couples usually pick one of the two studios, which are ideal for one or two nights. Families and small groups who need more space choose the 2 Bedroom Retreat, with two king bedrooms and two bathrooms. For a longer stopover, the 1 Bedroom Suite gives you a separate lounge.",
        ],
      },
    ],
    stays: TOP_CITY_UNITS,
    related: ["top-city-1-apartments", "overseas-pakistanis", "monthly-rentals-islamabad"],
    whatsapp: "Hi Just Move, I'm flying into Islamabad and need an apartment near the airport.",
    updated: "2026-12-07",
  },

  // ─────────────────────────────────────────────────────────────
  {
    slug: "top-city-1-apartments",
    label: "Top City-1 apartments",
    target: "Top City-1 apartment",
    seoTitle: "Top City-1 Apartments for Short Stay, Islamabad | Just Move",
    seoDescription:
      "Short stay apartments in Top City-1, Islamabad: studios, a 1 bed suite and a 2 bed retreat in Mentmore Plaza, near the airport. From {from}/night.",
    eyebrow: "Top City-1, Islamabad",
    h1: "Short-stay apartments in Top City-1",
    intro:
      "All four of our Top City apartments are in one building: Mentmore Plaza, Block A, Top City-1. It is a modern area right next to Islamabad International Airport and close to the M1 and M2 motorways, which makes it an easy base for both airport stays and trips around the twin cities.",
    image: { src: "/images/stays/1-bedroom-suite/1-bedroom-suite-lounge-top-city-1-islamabad-airport.jpg", alt: "Lounge of the 1 Bedroom Suite in Mentmore Plaza, Top City-1, Islamabad", width: 2000, height: 1333 },
    sections: [
      {
        heading: "About Top City-1",
        paragraphs: [
          "Top City-1 is a planned housing society beside the new airport. Wide roads and a short drive to the terminal make it convenient for travellers and visitors who need to be close to the airport or the motorway network.",
          "Everyday essentials are within a few minutes' walk of Mentmore Plaza, and several places stay open late, which helps after a night flight.",
        ],
        bullets: [
          "Groceries: HM Super Market, next door (about 1 minute), 9 AM to 11:30 PM. Top City Mart delivers groceries, food and medicine 24/7",
          "Pharmacy: MediSign Pharmacy & Clinic, next door (about 1 minute), 8 AM to 11:30 PM; Health Care Pharmacy (about 2 minutes), open 24 hours",
          "Banks and ATMs: HBL (about 1 minute) and Meezan Bank (1–2 minutes)",
          "Food: The Platter House (about 1 minute, open until 1 AM), Thali Ghar (about 1 minute), M61 Restaurant (about 2 minutes, open until 1–2 AM) and Royal Saffron (about 4 minutes)",
          "Mosque: Top City masjid in Block B (about 7 minutes)",
        ],
      },
      {
        heading: "Mentmore Plaza: one building, four apartments",
        paragraphs: [
          "Our apartments are at G-3, Mentmore Plaza, Block A. They share the same standard of finish and the same service, so you can pick by size and budget. Several have balconies with open views across Top City-1.",
        ],
        bullets: [
          "2 Bedroom Retreat: two king bedrooms, two bathrooms, full kitchen and balcony; up to 4 guests",
          "1 Bedroom Suite: separate lounge with a backlit marble wall, queen bedroom and kitchen; up to 2 guests",
          "Studio Retreat 303: king bed, chandelier, marble TV wall and kitchenette; up to 2 guests",
          "Studio 302: queen bed, breakfast bar and kitchen; up to 2 guests",
        ],
      },
      {
        heading: "Security and parking",
        paragraphs: [
          // TODO(owner): building security (guards, CCTV, access control) and parking arrangements at Mentmore Plaza.
          "Every apartment has its own lockable door and self check-in, so only you have access during your stay. For parking and building access details for your dates, message us on WhatsApp.",
        ],
      },
      {
        heading: "Included in every Top City stay",
        paragraphs: [
          "Each apartment is serviced before you arrive and comes with the same essentials, whether you stay one night or a month.",
        ],
        bullets: [
          "Self check-in from {checkIn}, check-out by {checkOut}",
          "Fast Wi-Fi, Smart TV with Netflix and air conditioning",
          "Welcome tray with snacks, tea, coffee and water",
          "Hotel-style linen and towels",
          "{weekly}% off weekly stays and {monthly}% off monthly stays",
        ],
      },
    ],
    stays: TOP_CITY_UNITS,
    related: ["islamabad-airport-apartments", "family-stays-islamabad", "monthly-rentals-islamabad"],
    whatsapp: "Hi Just Move, I'd like to book an apartment in Top City-1.",
    updated: "2026-12-07",
  },

  // ─────────────────────────────────────────────────────────────
  {
    slug: "f-11-apartments",
    label: "F-11 apartment",
    target: "F-11 apartment for rent per day",
    seoTitle: "F-11 Apartment for Rent per Day near F-11 Markaz | Just Move",
    seoDescription:
      "Rent our two-bedroom F-11 home per day: a 2–3 minute walk to F-11 Markaz, private terrace, full kitchen and car porch. Sleeps 4. From {price:f-11-terrace-home}/night.",
    eyebrow: "F-11, Islamabad",
    h1: "F-11 apartment for rent per day",
    intro:
      "If you want to be in the city rather than near the airport, our F-11 Terrace Home puts you a 2–3 minute walk from F-11 Markaz. It is a private two-bedroom upper portion on Street 38, F-11/3, with its own terrace and a car porch, available by the night, week or month.",
    image: { src: "/images/stays/f-11-terrace-home/f-11-terrace-home-terrace-f-11-islamabad.jpg", alt: "Private terrace of the F-11 Terrace Home, Street 38, F-11/3, Islamabad", width: 720, height: 1280 },
    sections: [
      {
        heading: "Living near F-11 Markaz",
        paragraphs: [
          "F-11 is one of Islamabad's established residential sectors, and F-11 Markaz is its commercial centre, with cafés, restaurants, shops, banks and supermarkets. Staying a short walk away means you can step out for breakfast or groceries without needing a car.",
          "The sector is also well placed for the rest of the city. Blue Area, the F-sector markets and the main avenues are a short drive away, which suits business visits, family events and longer stays in Islamabad.",
        ],
      },
      {
        heading: "The F-11 Terrace Home",
        paragraphs: [
          "The home is the full upper portion of the house, so you have the floor to yourselves. There are two bedrooms with queen beds, two bathrooms, a TV lounge with a chandelier, a dining table for four and a full kitchen.",
        ],
        bullets: [
          "Private terrace with rattan seating and a swing",
          "Car porch for off-street parking",
          "Two bathrooms with toiletries, hair dryer and iron",
          "Full kitchen with dinner set, fridge and gas hob",
          "Heater for the winter months, plus air conditioning",
          "Welcome tray with snacks, tea, coffee and water",
        ],
      },
      {
        heading: "Who the F-11 home suits",
        paragraphs: [
          "The F-11 Terrace Home works well for families visiting relatives in the F and E sectors, for guests with meetings in Blue Area, and for anyone who prefers a house-style stay to a high-rise apartment. With two bathrooms, a group of four is not left queueing in the morning. If you need to be close to the airport instead, our Top City-1 apartments are about 13 minutes from the terminal.",
        ],
      },
      {
        heading: "Breakfast and a driver on request",
        paragraphs: [
          "Breakfast and a chauffeur can be arranged at extra cost. Let us know what you need when you book on WhatsApp and we will confirm the price for your dates.",
        ],
      },
      {
        heading: "Daily, weekly or monthly",
        paragraphs: [
          "Rent the F-11 home for a single night or longer. Stays of a week or more get {weekly}% off, and monthly stays get {monthly}% off. Check-in is from {checkIn} and check-out is by {checkOut}, and there is no smoking or pets inside.",
        ],
      },
    ],
    stays: ["f-11-terrace-home"],
    related: ["family-stays-islamabad", "monthly-rentals-islamabad", "overseas-pakistanis"],
    whatsapp: "Hi Just Move, I'd like to rent the F-11 Terrace Home.",
    updated: "2026-12-03",
  },

  // ─────────────────────────────────────────────────────────────
  {
    slug: "monthly-rentals-islamabad",
    label: "Monthly rentals",
    target: "monthly furnished apartment Islamabad",
    seoTitle: "Monthly Furnished Apartment in Islamabad | Just Move",
    seoDescription:
      "Monthly and weekly furnished apartment rentals in Islamabad: {monthly}% off monthly, {weekly}% off weekly. Top City-1 near the airport and F-11. Ask us on WhatsApp.",
    eyebrow: "Weekly & monthly stays",
    h1: "Monthly furnished apartments in Islamabad",
    intro:
      "On a project, relocating, or visiting family for a few weeks? Every Just Move apartment can be rented by the week or the month, fully furnished and ready to live in. Weekly stays get {weekly}% off and monthly stays get {monthly}% off the nightly rate.",
    image: { src: "/images/stays/2-bedroom-retreat/2-bedroom-retreat-living-area-top-city-1-islamabad-airport.jpg", alt: "Open-plan living area of the 2 Bedroom Retreat, Top City-1, Islamabad", width: 2000, height: 1333 },
    sections: [
      {
        heading: "Long-stay discounts",
        paragraphs: [
          "Our discounts apply automatically to longer bookings, so you do not need to negotiate. Tell us your dates on WhatsApp and we will send the exact price.",
        ],
        bullets: [
          "Weekly stays (7 nights or more): {weekly}% off",
          "Monthly stays (28 nights or more): {monthly}% off",
          "Studios from {price:studio-302} per night before discount",
          "2 Bedroom Retreat from {price:2-bedroom-retreat} and F-11 home from {price:f-11-terrace-home} per night before discount",
        ],
      },
      {
        heading: "Furnished for real life, not just a night",
        paragraphs: [
          "A month is a long time in a hotel room. Our apartments have kitchens or kitchenettes, proper seating areas, wardrobes and fast Wi-Fi, so you can cook, work and relax as you would at home.",
          "The 2 Bedroom Retreat and the F-11 Terrace Home each have two bathrooms and a dining table, which makes them comfortable for families or colleagues sharing. The 1 Bedroom Suite has a separate lounge, so you can work in one room and sleep in another.",
        ],
      },
      {
        heading: "What is included",
        paragraphs: [
          // TODO(owner): confirm what monthly rent includes: electricity, gas, internet, cleaning frequency and linen changes.
          "Wi-Fi, Smart TV, air conditioning and the furniture and kitchen equipment are part of every stay. For monthly bookings, ask us on WhatsApp exactly what is included for your dates, such as utilities, cleaning and linen changes, and we will put it in writing before you confirm.",
        ],
      },
      {
        heading: "Agreements for longer stays",
        paragraphs: [
          // TODO(owner): contract/agreement, deposit and payment schedule for monthly rentals.
          "For monthly rentals we agree the dates, price and terms with you before you arrive. Message us to discuss the agreement, any deposit and how payment works for a longer booking.",
        ],
      },
      {
        heading: "Two locations to choose from",
        paragraphs: [
          "Choose Top City-1 if you need to be near Islamabad International Airport and the motorways, or the F-11 Terrace Home if you want to be in the city, a short walk from F-11 Markaz.",
        ],
      },
    ],
    stays: ["2-bedroom-retreat", "1-bedroom-suite", "f-11-terrace-home", "studio-302"],
    related: ["overseas-pakistanis", "family-stays-islamabad", "f-11-apartments"],
    whatsapp: "Hi Just Move, I'm looking for a monthly furnished apartment in Islamabad.",
    updated: "2026-12-03",
  },

  // ─────────────────────────────────────────────────────────────
  {
    slug: "family-stays-islamabad",
    label: "Family stays",
    target: "family apartment Islamabad",
    seoTitle: "Family Apartment in Islamabad, 2 Bedrooms | Just Move",
    seoDescription:
      "Family apartments in Islamabad with two bedrooms, two bathrooms and a full kitchen, near the airport or F-11 Markaz. Sleeps 4. From {price:2-bedroom-retreat}/night.",
    eyebrow: "Travelling with family",
    h1: "Family apartments in Islamabad",
    intro:
      "Hotel rooms get crowded quickly with children, parents or relatives. Our two-bedroom homes give a family of four private bedrooms, two bathrooms, a lounge and a kitchen, in Top City-1 near the airport or in F-11 near the Markaz.",
    image: { src: "/images/stays/2-bedroom-retreat/2-bedroom-retreat-king-bedroom-top-city-1-islamabad-airport.jpg", alt: "King bedroom of the 2 Bedroom Retreat family apartment, Top City-1, Islamabad", width: 2000, height: 1333 },
    sections: [
      {
        heading: "Two family options",
        paragraphs: [
          "The 2 Bedroom Retreat in Top City-1 has two king bedrooms, each with its own bathroom, plus a bright lounge, dining table, full kitchen and balcony. It is about 13 minutes from Islamabad International Airport, which helps after a long flight with children.",
          "The F-11 Terrace Home is a private two-bedroom upper portion a short walk from F-11 Markaz, with a TV lounge, dining area, full kitchen, private terrace and a car porch. It suits families visiting relatives in the city or attending events.",
        ],
      },
      {
        heading: "A kitchen makes family trips easier",
        paragraphs: [
          "Both family homes have a full kitchen with a hob, microwave, kettle, fridge and dinner set, so you can prepare meals for children, warm milk at night or simply avoid eating out every day. A welcome tray with tea, coffee, snacks and water is ready when you arrive.",
        ],
      },
      {
        heading: "Privacy and peace of mind",
        paragraphs: [
          "You have the whole apartment to yourselves, with no shared rooms. Self check-in means the family can go straight in, even late at night. Our team is available on WhatsApp throughout your stay if you need anything.",
          // TODO(owner): building security details (guards, CCTV), cot/extra bedding availability and any child-safety notes.
          "If you need extra bedding, a cot or anything else for children, ask us before you arrive and we will tell you what we can arrange.",
        ],
      },
      {
        heading: "Top City-1 or F-11?",
        paragraphs: [
          "Choose the 2 Bedroom Retreat in Top City-1 if your trip starts or ends with a flight, or if you are driving on the M1 or M2 motorway. Choose the F-11 Terrace Home if your family events, relatives or shopping are in the city and you would rather walk to F-11 Markaz than drive. Both sleep four, and both have two bathrooms and a full kitchen.",
        ],
      },
      {
        heading: "House rules for families",
        paragraphs: [
          "Check-in is from {checkIn} and check-out by {checkOut}. Smoking and pets are not allowed inside. Each family home sleeps up to 4 guests. Stays of a week or more get {weekly}% off, and monthly stays {monthly}% off.",
        ],
      },
    ],
    stays: ["2-bedroom-retreat", "f-11-terrace-home", "1-bedroom-suite"],
    related: ["islamabad-airport-apartments", "f-11-apartments", "overseas-pakistanis"],
    whatsapp: "Hi Just Move, I'm looking for a family apartment in Islamabad.",
    updated: "2026-12-03",
  },

  // ─────────────────────────────────────────────────────────────
  {
    slug: "overseas-pakistanis",
    label: "Overseas Pakistanis",
    target: "overseas Pakistanis stay Islamabad",
    seoTitle: "Stay in Islamabad for Overseas Pakistanis | Just Move",
    seoDescription:
      "Visiting home? Furnished apartments 13 min from Islamabad Airport and in F-11, self check-in for late flights, weekly and monthly rates. WhatsApp us now.",
    eyebrow: "Visiting home",
    h1: "Apartments in Islamabad for overseas Pakistanis",
    intro:
      "Coming home for a wedding, Eid, family matters or paperwork? Many of our guests are overseas Pakistanis who want their own space near family without the cost or formality of a hotel. You can book and ask questions on WhatsApp from anywhere in the world.",
    image: { src: "/images/stays/1-bedroom-suite/1-bedroom-suite-bedroom-marble-wall-top-city-1-islamabad-airport.jpg", alt: "Bedroom with marble feature wall in the 1 Bedroom Suite, Top City-1, Islamabad", width: 2000, height: 1333 },
    sections: [
      {
        heading: "Close to the airport, ready for international flights",
        paragraphs: [
          "Most international flights into Islamabad land late at night or early in the morning. Our Top City-1 apartments are about 13 minutes from Islamabad International Airport, and every apartment has self check-in, so you can arrive at any hour and rest before visiting family.",
        ],
      },
      {
        heading: "Book from abroad on WhatsApp",
        paragraphs: [
          "There is no complicated booking form. Message us on WhatsApp with your dates and number of guests and we will reply with availability and the price, usually within minutes. We confirm everything in writing before you travel.",
          // TODO(owner): accepted payment methods for guests abroad (bank transfer, card, cash on arrival, etc.).
          "Ask us which payment options suit you from abroad, and we will explain how to secure your booking.",
        ],
      },
      {
        heading: "Longer visits cost less",
        paragraphs: [
          "Trips home are often two weeks or more. Stays of a week or longer get {weekly}% off and monthly stays get {monthly}% off, which makes a furnished apartment with a kitchen better value than a hotel for extended visits.",
        ],
      },
      {
        heading: "Before you fly",
        paragraphs: ["A few things make arrival smoother when you are travelling from abroad:"],
        bullets: [
          "Send us your flight number and landing time on WhatsApp",
          "Tell us how many guests, including children, so we suggest the right apartment",
          "Save our number, +92 332 7247248, so you can message us over Wi-Fi when you land",
          "Ask about payment from abroad before you travel",
        ],
      },
      {
        heading: "Space for family to visit you",
        paragraphs: [
          "Relatives often want to visit. Our apartments have proper lounges and seating areas, and the 2 Bedroom Retreat and F-11 Terrace Home each sleep four with two bathrooms. Choose Top City-1 for airport access, or F-11 to stay in the city, a short walk from F-11 Markaz.",
        ],
        bullets: [
          "Self check-in for late or early flights",
          "Fast Wi-Fi to stay in touch with home and work",
          "Kitchens for home-cooked meals",
          "Welcome tray with tea, coffee, snacks and water",
        ],
      },
    ],
    stays: ["2-bedroom-retreat", "1-bedroom-suite", "f-11-terrace-home", "studio-retreat-303"],
    related: ["islamabad-airport-apartments", "monthly-rentals-islamabad", "family-stays-islamabad", "list-your-property"],
    whatsapp: "Hi Just Move, I'm visiting Pakistan and need an apartment in Islamabad.",
    updated: "2026-12-03",
  },

  // ─────────────────────────────────────────────────────────────
  {
    slug: "faq",
    label: "FAQ",
    target: "short stay apartment Islamabad questions",
    seoTitle: "FAQ: Short Stay Apartments in Islamabad | Just Move",
    seoDescription:
      "Answers about our Islamabad short stay apartments: check-in and check-out times, airport distance, discounts, house rules and how to book on WhatsApp.",
    eyebrow: "Questions & answers",
    h1: "Frequently asked questions",
    intro:
      "Everything guests usually ask before booking a Just Move apartment. If your question is not here, message us on WhatsApp and we will answer quickly.",
    image: { src: "/images/stays/studio-retreat-303/studio-retreat-303-bed-welcome-kit-top-city-1-islamabad-airport.jpg", alt: "Hotel-style bed with welcome kit in Studio Retreat 303, Top City-1, Islamabad", width: 1500, height: 2000 },
    sections: [],
    faq: [
      { q: "What are the check-in and check-out times?", a: "Check-in is from {checkIn} and check-out is by {checkOut}. If you have an early arrival or late departure, ask us on WhatsApp and we will tell you what is possible for your dates." },
      { q: "How does check-in work?", a: "All our apartments have self check-in. We send you the entry details on WhatsApp before you arrive, so you can let yourself in at any hour, including after a late-night flight." },
      { q: "How far are the apartments from Islamabad International Airport?", a: "Our four Top City-1 apartments in Mentmore Plaza are 8.4 km from Islamabad International Airport, about 13 minutes by car. The F-11 Terrace Home is in the city, a 2–3 minute walk from F-11 Markaz." },
      { q: "Are there shops and food near the Top City-1 apartments?", a: "Yes. HM Super Market and MediSign Pharmacy are next door, Health Care Pharmacy (about 2 minutes' walk) is open 24 hours, HBL and Meezan Bank are within 1–2 minutes, and restaurants such as The Platter House and M61 Restaurant are open until 1 AM or later. Top City Mart also delivers groceries, food and medicine 24/7." },
      { q: "How do I book?", a: "Message us on WhatsApp at +92 332 7247248 with your dates and number of guests, or email business@justmovellp.co. We reply with availability and the price. Some apartments are also listed on Airbnb and Booking.com." },
      { q: "Do you offer weekly or monthly discounts?", a: "Yes. Stays of 7 nights or more get {weekly}% off, and monthly stays get {monthly}% off." },
      { q: "Can I list my own apartment with Just Move?", a: "Yes. If you own a furnished apartment anywhere in Pakistan, we can manage it for you on Airbnb and Booking.com, and you keep 70% of the net income, paid monthly. See our List your property page or message us on WhatsApp." },
      // TODO(owner): confirm payment methods (cash, bank transfer, card, JazzCash/Easypaisa) and when payment is due.
      { q: "What payment methods do you accept?", a: "Ask us on WhatsApp when you book and we will explain the payment options and when payment is due for your stay." },
      // TODO(owner): cancellation policy for direct bookings.
      { q: "What is the cancellation policy?", a: "For direct bookings, we confirm the cancellation terms with you in writing on WhatsApp before your booking is final. Bookings made on Airbnb or Booking.com follow the policy shown on that platform." },
      // TODO(owner): security deposit amount and how it is returned.
      { q: "Is there a security deposit?", a: "Ask us on WhatsApp for the deposit terms for your dates and apartment. We always confirm them before you arrive." },
      // TODO(owner): ID requirements (CNIC/passport) and policy for couples and families.
      { q: "What ID do I need, and who can stay?", a: "Please ask us on WhatsApp about ID requirements and our guest policy before you book, and we will confirm what is needed for your group." },
      { q: "Are the apartments suitable for families?", a: "Yes. The 2 Bedroom Retreat and the F-11 Terrace Home each sleep 4 guests, with two bedrooms, two bathrooms and a full kitchen." },
      // TODO(owner): parking details at Mentmore Plaza (Top City-1).
      { q: "Is there parking?", a: "The F-11 Terrace Home has its own car porch. For parking at our Top City-1 building, ask us on WhatsApp and we will share the details." },
      // TODO(owner): confirm whether airport pickup is offered and the price.
      { q: "Can you arrange airport pickup?", a: "Send us your flight number and arrival time on WhatsApp and we will tell you the options for getting from the airport to your apartment." },
      { q: "What is included in every stay?", a: "Fast Wi-Fi, a Smart TV with Netflix, air conditioning, hotel-style linen and towels, and a welcome tray with tea, coffee, snacks and bottled water. Most apartments also have a kitchen or kitchenette." },
      { q: "Is smoking or are pets allowed?", a: "No. Smoking is not allowed inside the apartments, and we cannot accept pets." },
      { q: "Is breakfast included?", a: "Breakfast is not included as standard. At the F-11 Terrace Home, breakfast and a chauffeur can be arranged at extra cost. Every apartment has a welcome tray and a kitchen or kitchenette." },
    ],
    stays: ["studio-302", "1-bedroom-suite", "2-bedroom-retreat", "f-11-terrace-home"],
    related: ["islamabad-airport-apartments", "monthly-rentals-islamabad", "family-stays-islamabad", "list-your-property"],
    whatsapp: "Hi Just Move, I have a question about booking an apartment.",
    updated: "2026-12-07",
  },

  // ─────────────────────────────────────────────────────────────
  {
    slug: "property-management",
    label: "Property management",
    target: "property management Islamabad",
    seoTitle: "Property Management Services in Islamabad | Just Move LLP",
    seoDescription:
      "Just Move LLP offers property management, rental management, property sales and legal consultation in Islamabad. Visit our Blue Area office or call us.",
    eyebrow: "Just Move LLP services",
    h1: "Property management in Islamabad",
    intro:
      "Just Move LLP is more than short stays. From our office in Blue Area, Islamabad, we help property owners and buyers with property management, rental management, property sales and legal consultation. Our own serviced apartments are a working example of how we look after a property.",
    image: { src: "/images/stays/studio-retreat-303/studio-retreat-303-entrance-top-city-1-islamabad-airport.jpg", alt: "Studio Retreat 303 managed by Just Move LLP, Top City-1, Islamabad", width: 1500, height: 2000 },
    sections: [
      {
        heading: "Our services",
        paragraphs: [
          // TODO(owner): describe each service in more detail (what is included, who it is for, how fees work).
          "Every property and owner is different, so we start with a conversation about your property and your goals, then agree the right service.",
        ],
        bullets: [
          "Property management: day-to-day care of your property while you are away",
          "Rental management: finding tenants or guests and handling the rental for you",
          "Property sales: help selling or buying property in Islamabad",
          "Legal consultation: guidance on property-related legal matters",
        ],
      },
      {
        heading: "Short-stay rental management",
        paragraphs: [
          "We run our own serviced apartments in Top City-1 and F-11, listed on Airbnb and Booking.com and booked directly on WhatsApp. That means we know what guests expect: spotless cleaning, quick replies, self check-in and well-furnished interiors. Our apartments are rated {rating} out of 5 by guests on Airbnb and are a Guest favourite.",
          "If you own a furnished apartment and want it to earn from short stays, list it with us: you keep 70% of the net income and we run everything. See the list your property page for how it works.",
        ],
      },
      {
        heading: "What to tell us in the first conversation",
        paragraphs: [
          "To give you useful advice quickly, it helps to share a few details about your property and what you want from it. Message us on WhatsApp or call the office with:",
        ],
        bullets: [
          "Where the property is and what type it is (apartment, house, portion or plot)",
          "Whether it is furnished, and its current condition",
          "Whether you want short stays, long-term tenants, a sale or legal advice",
          "Whether you live in Islamabad or abroad, and how involved you want to be",
        ],
      },
      {
        heading: "For overseas owners",
        paragraphs: [
          "Many property owners in Islamabad live abroad. We can be your team on the ground, so you can stay updated on WhatsApp without managing everything yourself from another time zone.",
        ],
      },
      {
        heading: "Visit or call our office",
        paragraphs: [
          "Our office is at 4A, Mezzanine Floor, Adeel Plaza, AKM Fazal ul Haq Road, Block H, Blue Area, G-7/2, Islamabad, open Monday to Saturday, 10:00 to 18:00. Call +92 51 8483248, email business@justmovellp.co or message us on WhatsApp.",
        ],
      },
    ],
    stays: ["2-bedroom-retreat", "studio-retreat-303", "f-11-terrace-home"],
    related: ["list-your-property", "monthly-rentals-islamabad", "overseas-pakistanis"],
    whatsapp: "Hi Just Move, I'd like to ask about your property management services.",
    updated: "2026-12-03",
  },
  // ─────────────────────────────────────────────────────────────
  {
    slug: "list-your-property",
    label: "List your property",
    target: "Airbnb property management Pakistan",
    seoTitle: "Airbnb Management in Pakistan, Owners Keep 70% | Just Move",
    seoDescription:
      "Own a furnished apartment anywhere in Pakistan? We run it on Airbnb and Booking.com: guests, cleaning, laundry. You keep 70% of net income, paid monthly.",
    eyebrow: "For property owners across Pakistan",
    h1: "Airbnb property management. You keep 70%.",
    intro:
      "Own a furnished apartment in Pakistan, or live abroad and own one back home? List it with Just Move and earn from short-term rentals without the work. We manage your apartment on Airbnb and Booking.com, handle the bookings, guest communication, cleaning and laundry, and you receive 70% of the net income every month.",
    image: { src: "/images/stays/1-bedroom-suite/1-bedroom-suite-lounge-top-city-1-islamabad-airport.jpg", alt: "Lounge of an apartment managed by Just Move, Top City-1, Islamabad", width: 2000, height: 1333 },
    sections: [
      {
        heading: "How the 70/30 split works",
        paragraphs: [
          "Each month we add up the booking income from your apartment. The running costs (utility bills, laundry and maintenance) are paid from that income first. What remains is the net income, and it is split 70/30: 70% goes to you and 30% to Just Move for running everything.",
          "You are paid your share every month, on a one-year agreement.",
        ],
        bullets: [
          "You, the owner: 70% of the net income",
          "Just Move: 30% of the net income",
          "Paid first from booking income: utility bills, laundry and maintenance",
          "Paid monthly, with a minimum agreement of one year",
        ],
      },
      {
        heading: "What we handle as your Airbnb manager",
        paragraphs: [
          "You provide a furnished apartment. We take care of everything it takes to turn it into a well-reviewed short-term rental, acting as your co-host and property manager on Airbnb and Booking.com.",
        ],
        bullets: [
          "Marketing: listing your apartment on Airbnb, Booking.com and our own website",
          "Booking management: enquiries, reservations and the booking calendar",
          "Guest communication before, during and after every stay",
          "Cleaning and laundry between stays",
          "Day-to-day management of the apartment",
        ],
      },
      {
        heading: "Who it is for",
        paragraphs: [
          "Furnished apartments often sit empty between tenants or earn less on a long-term lease than they could from short stays. If that sounds like your property, we can run it for you.",
        ],
        bullets: [
          "Landlords and investors with furnished apartments",
          "Business owners with a property they don't have time to manage",
          "Overseas Pakistanis who own an apartment back home",
          "Furnished apartments in any city in Pakistan",
        ],
      },
      {
        heading: "Short-term rental management in any city",
        paragraphs: [
          "We take on furnished apartments anywhere in Pakistan: Islamabad, Rawalpindi, Lahore, Karachi, Peshawar, Faisalabad, Multan, Murree and other cities. Tell us the city and area, and we will tell you how we can run your apartment there.",
          "Short-term rentals usually suit apartments in busy areas: near airports, business districts, hospitals, universities or tourist spots, where guests stay a few nights or a few weeks at a time.",
        ],
      },
      {
        heading: "How to get started",
        paragraphs: ["It starts with a short conversation on WhatsApp."],
        bullets: [
          "1. Tell us about your property using the form on this page or on WhatsApp",
          "2. We review your apartment and agree the terms with you",
          "3. We sign a one-year agreement and get your listing ready",
          "4. Guests start booking, and you are paid your 70% every month",
        ],
      },
      {
        heading: "Why owners choose Just Move",
        paragraphs: [
          "We already run our own serviced apartments in Top City-1 and F-11, Islamabad. Guests rate them {rating} out of 5 on Airbnb, and they are a Guest favourite. Your apartment gets the same standards: spotless cleaning, quick replies and a well-presented listing.",
          "Just Move LLP is a registered company with an office in Blue Area, Islamabad, open Monday to Saturday, 10:00 to 18:00. You can visit us, call +92 51 8483248 or message us on WhatsApp.",
        ],
      },
      {
        heading: "For overseas Pakistanis",
        paragraphs: [
          "If you live abroad, we are your team on the ground. We handle the guests, cleaning and upkeep, keep you updated on WhatsApp, and pay your share every month, so your apartment in Pakistan earns for you without you having to manage it from another time zone.",
        ],
      },
    ],
    stays: ["2-bedroom-retreat", "1-bedroom-suite", "studio-retreat-303", "f-11-terrace-home"],
    related: ["property-management", "overseas-pakistanis", "about"],
    faq: [
      { q: "How much does the owner get?", a: "You get 70% of the net income from your apartment, and Just Move keeps 30%. Net income is the booking income after utility bills, laundry and maintenance have been paid." },
      { q: "Which costs are paid before the split?", a: "Utility bills, laundry and maintenance for your apartment are paid from the booking income first. What remains is split 70% to you and 30% to Just Move." },
      { q: "How often am I paid?", a: "Every month." },
      { q: "How long is the agreement?", a: "The minimum agreement is one year." },
      { q: "Does my apartment need to be furnished?", a: "Yes. We take on furnished apartments that are ready for guests. If yours is only partly furnished, tell us what it has and we will tell you what is needed." },
      { q: "Which cities do you cover?", a: "We take on furnished apartments in any city in Pakistan. Tell us the city and area, and we will take it from there." },
      { q: "I live abroad. Can I still list my apartment?", a: "Yes. We handle everything on the ground and keep you updated on WhatsApp, and your share is paid every month." },
      { q: "Are you an Airbnb co-host?", a: "In effect, yes. We act as your co-host and property manager: we run the Airbnb and Booking.com listings, the bookings, guest communication, cleaning and laundry, and pay you 70% of the net income every month." },
      { q: "Is this better than renting to a long-term tenant?", a: "It depends on your apartment and its location. Furnished apartments in busy areas often earn more from short stays than from a long-term lease. Tell us about your property and we can talk it through." },
    ],
    whatsapp: "Hi Just Move, I'd like to list my property with you.",
    updated: "2026-12-08",
  },
  // ─────────────────────────────────────────────────────────────
  {
    slug: "about",
    label: "About us",
    target: "Just Move LLP Islamabad",
    seoTitle: "About Just Move LLP: Serviced Apartments in Islamabad",
    seoDescription:
      "Just Move LLP runs serviced short-stay apartments near Islamabad Airport and in F-11, plus property services, from our Blue Area office. Rated {rating} on Airbnb.",
    eyebrow: "About us",
    h1: "About Just Move LLP",
    intro:
      "Just Move LLP is an Islamabad company that runs serviced short-stay apartments and helps people with property. Our tagline is simple: helping you make the right move, whether that is a night near the airport, a month in the city, or a property you want looked after.",
    image: { src: "/images/stays/1-bedroom-suite/1-bedroom-suite-welcome-kit-top-city-1-islamabad-airport.jpg", alt: "Just Move welcome box, towels and slippers in the 1 Bedroom Suite, Top City-1, Islamabad", width: 2000, height: 1333 },
    schemaType: "AboutPage",
    sections: [
      {
        heading: "What we do",
        paragraphs: [
          "We host guests in five homes across two parts of Islamabad. Four apartments are in Mentmore Plaza, Top City-1, about 13 minutes from Islamabad International Airport. The fifth is a two-bedroom terrace home on Street 38, F-11/3, a short walk from F-11 Markaz.",
          "Alongside our apartments, we offer property management, rental management, property sales and legal consultation from our office in Blue Area.",
        ],
      },
      {
        heading: "How we host",
        paragraphs: [
          "We want every stay to feel like a good hotel with the privacy of your own home. That means a few standards we keep in every apartment:",
        ],
        bullets: [
          "Cleaned and prepared before every arrival, with hotel-style linen and towels",
          "Self check-in, so you can arrive at any hour",
          "A welcome tray with tea, coffee, snacks and bottled water",
          "Fast Wi-Fi, a Smart TV and air conditioning",
          "Quick replies on WhatsApp, before and during your stay",
        ],
      },
      {
        heading: "What our guests say",
        paragraphs: [
          "Our apartments are rated {rating} out of 5 by guests on Airbnb and are a Guest favourite. Guests most often mention how clean the apartments are, how comfortable they feel and how quickly we respond. One guest called his stay a perfect last-minute find; another said the place was exactly as described and that he would definitely stay again.",
        ],
      },
      {
        heading: "Book directly with us",
        paragraphs: [
          "Our apartments are listed on Airbnb and Booking.com, but you can also book directly on WhatsApp. Send us your dates and number of guests, and we will reply with availability and the price. Weekly stays get {weekly}% off and monthly stays {monthly}% off.",
        ],
      },
      {
        heading: "Visit our office",
        paragraphs: [
          "Our office is at 4A, Mezzanine Floor, Adeel Plaza, AKM Fazal ul Haq Road, Block H, Blue Area, G-7/2, Islamabad, open Monday to Saturday, 10:00 to 18:00. You can call +92 51 8483248, email business@justmovellp.co or message us on WhatsApp at +92 332 7247248.",
        ],
      },
    ],
    stays: ["2-bedroom-retreat", "1-bedroom-suite", "studio-retreat-303", "f-11-terrace-home"],
    related: ["property-management", "faq", "islamabad-airport-apartments"],
    whatsapp: "Hi Just Move, I'd like to know more about your apartments.",
    updated: "2026-12-03",
  },

];

