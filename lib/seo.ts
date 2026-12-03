import type { Metadata } from "next";

type Image = { src: string; width: number; height: number; alt: string };

const DEFAULT_IMAGE: Image = {
  src: "/images/hero-2-bedroom-retreat-lounge-top-city-1-islamabad-airport.jpg",
  width: 2400,
  height: 1600,
  alt: "Lounge of the Just Move 2 Bedroom Retreat near Islamabad Airport",
};

/**
 * Builds the metadata every page needs, in one consistent shape:
 * an absolute <title> (no template suffix added, so the 50–60 character length is exact),
 * meta description, self-referencing canonical, Open Graph and Twitter tags.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_IMAGE,
}: {
  title: string;
  description: string;
  path: string;
  image?: Image;
}): Metadata {
  const img = { url: image.src, width: image.width, height: image.height, alt: image.alt };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Just Move",
      locale: "en_PK",
      title,
      description,
      url: path,
      images: [img],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [img.url],
    },
  };
}
