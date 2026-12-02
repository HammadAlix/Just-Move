import JsonLd from "@/components/JsonLd/JsonLd";
import ContactCta from "@/components/home/ContactCta/ContactCta";
import Experience from "@/components/home/Experience/Experience";
import Hero from "@/components/home/Hero/Hero";
import Highlights from "@/components/home/Highlights/Highlights";
import Location from "@/components/home/Location/Location";
import ReviewBand from "@/components/home/ReviewBand/ReviewBand";
import StaysList from "@/components/home/StaysList/StaysList";

/** Home page: each section lives in components/home/<Section>/. */
export default function Home() {
  return (
    <>
      <JsonLd />
      <Hero />
      <Highlights />
      <StaysList />
      <Experience />
      <ReviewBand />
      <Location />
      <ContactCta />
    </>
  );
}
