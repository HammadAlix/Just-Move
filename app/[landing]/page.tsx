import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LandingPage from "@/components/landing/LandingPage/LandingPage";
import { getContent, getLanding } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ landing: string }> };

// Page text comes from the dashboard and refreshes every minute.
// Only pages that exist at build time are served; any other top-level path is a 404.
export const revalidate = 60;
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getContent()).pages.map((p) => ({ landing: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getLanding((await params).landing);
  if (!p) return {};
  return pageMetadata({ title: p.seoTitle, description: p.seoDescription, path: `/${p.slug}`, image: p.image });
}

export default async function Page({ params }: Props) {
  const p = await getLanding((await params).landing);
  if (!p) notFound();
  return <LandingPage page={p} />;
}
