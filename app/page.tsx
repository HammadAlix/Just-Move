import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd/JsonLd";
import ContactCta from "@/components/home/ContactCta/ContactCta";
import Experience from "@/components/home/Experience/Experience";
import Hero from "@/components/home/Hero/Hero";
import Highlights from "@/components/home/Highlights/Highlights";
import Location from "@/components/home/Location/Location";
import OwnerBand from "@/components/home/OwnerBand/OwnerBand";
import PlanYourStay from "@/components/home/PlanYourStay/PlanYourStay";
import ReviewBand from "@/components/home/ReviewBand/ReviewBand";
import StaysList from "@/components/home/StaysList/StaysList";
import { getContent } from "@/lib/content";
import { formatPKR } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

// Content comes from the Sanity dashboard; the page refreshes at most once a minute.
export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const { units } = await getContent();
  const from = formatPKR(Math.min(...units.map((u) => u.priceFrom)));
  return pageMetadata({
    title: "Apartment near Islamabad Airport | Just Move short stays",
    description: `Short-stay serviced apartments 13 min from Islamabad Airport in Top City-1, plus an F-11 home. Self check-in, Wi-Fi. From ${from}/night. WhatsApp us.`,
    path: "/",
  });
}

/** Home page: each section lives in components/home/<Section>/. */
export default async function Home() {
  const { settings, reviews } = await getContent();
  return (
    <>
      <JsonLd />
      <Hero slides={settings.heroSlides} />
      <Highlights />
      <StaysList />
      <PlanYourStay />
      <Experience />
      <ReviewBand reviews={reviews} rating={settings.rating} />
      <Location />
      <OwnerBand />
      <ContactCta />
    </>
  );
}
