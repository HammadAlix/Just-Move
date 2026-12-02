import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StayEnquiry from "@/components/StayEnquiry/StayEnquiry";
import Amenities from "@/components/stay/Amenities/Amenities";
import HouseRules from "@/components/stay/HouseRules/HouseRules";
import MoreStays from "@/components/stay/MoreStays/MoreStays";
import StayHeader from "@/components/stay/StayHeader/StayHeader";
import StayJsonLd from "@/components/stay/StayJsonLd/StayJsonLd";
import StayOverview from "@/components/stay/StayOverview/StayOverview";
import StayWhere from "@/components/stay/StayWhere/StayWhere";
import { UNITS, formatPKR, getUnit } from "@/data/units";
import styles from "./page.module.css";

type Props = { params: Promise<{ slug: string }> };

// Only the apartments in data/units.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return UNITS.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const u = getUnit((await params).slug);
  if (!u) return {};
  const where = u.location === "f11" ? "F-11 Islamabad" : "near Islamabad Airport";
  const title = `${u.name}: short-stay apartment ${where}`;
  const description = `${u.name} in ${u.tag}, Islamabad. ${u.guests} guests, ${u.beds}, from ${formatPKR(u.priceFrom)} per night. ${u.summary} Book on WhatsApp.`;
  const cover = u.images[0];
  return {
    title,
    description,
    alternates: { canonical: `/stays/${u.slug}` },
    openGraph: {
      title,
      description,
      url: `/stays/${u.slug}`,
      images: [{ url: cover.src, width: cover.width, height: cover.height, alt: cover.alt }],
    },
  };
}

/** Apartment page: each section lives in components/stay/<Section>/. */
export default async function StayPage({ params }: Props) {
  const u = getUnit((await params).slug);
  if (!u) notFound();

  return (
    <>
      <StayJsonLd unit={u} />
      <StayHeader unit={u} />

      <div className={`container ${styles.body}`}>
        <div className={styles.main}>
          <StayOverview unit={u} />
          <Amenities items={u.amenities} />
          <HouseRules />
          <StayWhere location={u.location} />
        </div>
        <aside id="enquire" className={styles.aside} aria-label="Enquire">
          <StayEnquiry unit={u} />
        </aside>
      </div>

      <MoreStays current={u.slug} />
    </>
  );
}
