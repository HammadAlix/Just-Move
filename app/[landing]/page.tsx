import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LandingPage from "@/components/landing/LandingPage/LandingPage";
import { LANDING_PAGES, getLanding } from "@/data/landing-pages";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ landing: string }> };

// Only the pages in data/landing-pages.ts exist; any other top-level path is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return LANDING_PAGES.map((p) => ({ landing: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getLanding((await params).landing);
  if (!p) return {};
  return pageMetadata({ title: p.seoTitle, description: p.seoDescription, path: `/${p.slug}`, image: p.image });
}

export default async function Page({ params }: Props) {
  const p = getLanding((await params).landing);
  if (!p) notFound();
  return <LandingPage page={p} />;
}
