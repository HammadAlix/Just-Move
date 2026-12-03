import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd/JsonLd";
import ContactCta from "@/components/home/ContactCta/ContactCta";
import Experience from "@/components/home/Experience/Experience";
import Hero from "@/components/home/Hero/Hero";
import Highlights from "@/components/home/Highlights/Highlights";
import Location from "@/components/home/Location/Location";
import PlanYourStay from "@/components/home/PlanYourStay/PlanYourStay";
import ReviewBand from "@/components/home/ReviewBand/ReviewBand";
import StaysList from "@/components/home/StaysList/StaysList";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Apartment near Islamabad Airport | Just Move short stays",
  description:
    "Short-stay serviced apartments 10 min from Islamabad Airport in Top City-1, plus an F-11 home. Self check-in, Wi-Fi. From PKR 7,000/night. WhatsApp us.",
  path: "/",
});

/** Home page: each section lives in components/home/<Section>/. */
export default function Home() {
  return (
    <>
      <JsonLd />
      <Hero />
      <Highlights />
      <StaysList />
      <PlanYourStay />
      <Experience />
      <ReviewBand />
      <Location />
      <ContactCta />
    </>
  );
}
