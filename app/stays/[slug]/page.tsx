import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import StayEnquiry from "@/components/StayEnquiry/StayEnquiry";
import Amenities from "@/components/stay/Amenities/Amenities";
import HouseRules from "@/components/stay/HouseRules/HouseRules";
import MoreStays from "@/components/stay/MoreStays/MoreStays";
import StayHeader from "@/components/stay/StayHeader/StayHeader";
import StayJsonLd from "@/components/stay/StayJsonLd/StayJsonLd";
import StayOverview from "@/components/stay/StayOverview/StayOverview";
import StayWhere from "@/components/stay/StayWhere/StayWhere";
import { getContent, getUnit } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import styles from "./page.module.css";

type Props = { params: Promise<{ slug: string }> };

// Apartments come from the dashboard. New ones get a page on first visit; pages refresh every minute.
export const revalidate = 60;
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getContent()).units.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const u = await getUnit((await params).slug);
  if (!u) return {};
  return pageMetadata({
    title: u.seoTitle,
    description: u.seoDescription,
    path: `/stays/${u.slug}`,
    image: u.images[0],
  });
}

/** Apartment page: each section lives in components/stay/<Section>/. */
export default async function StayPage({ params }: Props) {
  const { slug } = await params;
  const { units, hidden } = await getContent();
  const u = units.find((x) => x.slug === slug);
  if (!u) {
    // Switched off in the dashboard: send visitors (and Google) to the area page instead of a 404
    const off = hidden.find((h) => h.slug === slug);
    if (off) redirect(off.areaPage ? `/${off.areaPage}` : "/");
    notFound();
  }

  return (
    <>
      <StayJsonLd unit={u} />
      <StayHeader unit={u} />

      <div className={`container ${styles.body}`}>
        <div className={styles.main}>
          <StayOverview unit={u} />
          <Amenities items={u.amenities} />
          <HouseRules discounts={u.discounts} />
          <StayWhere unit={u} />
        </div>
        <aside id="enquire" className={styles.aside} aria-label="Enquire">
          <StayEnquiry unit={u} />
        </aside>
      </div>

      <MoreStays current={u} />
    </>
  );
}
