import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import Analytics from "@/components/Analytics/Analytics";
import FloatingWhatsApp from "@/components/FloatingWhatsApp/FloatingWhatsApp";
import Footer from "@/components/Footer/Footer";
import Nav from "@/components/Nav/Nav";
import Reveal from "@/components/Reveal/Reveal";
import SkipLink from "@/components/SkipLink/SkipLink";
import { SITE, SITE_URL } from "@/config/site";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Apartment near Islamabad Airport | Just Move short stays",
    template: "%s | Just Move",
  },
  description: SITE.description,
  // Preview deployments must not be indexed; production always is.
  robots: process.env.VERCEL_ENV === "preview" ? { index: false, follow: false } : { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_PK",
    url: "/",
    images: [{ url: "/images/hero-2-bedroom-retreat-lounge-top-city-1-islamabad-airport.jpg", width: 2400, height: 1600, alt: "Just Move 2 Bedroom Retreat lounge" }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/images/logo.jpg", apple: "/images/logo.jpg" },
};

export const viewport: Viewport = {
  themeColor: "#0E0D0B",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <SkipLink />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <Reveal />
        <Analytics />
      </body>
    </html>
  );
}
