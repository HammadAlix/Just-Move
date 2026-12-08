"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useSiteData } from "@/components/SiteData/SiteData";
import { GA_ID, eventForHref, track } from "@/lib/analytics";

/**
 * Loads GA4 (only when NEXT_PUBLIC_GA_ID is set) and tracks contact clicks site-wide:
 * whatsapp_click, email_click, phone_click, airbnb_click, booking_click.
 * One listener covers every link, so new buttons are tracked automatically.
 * Each event carries the stay name when the click happens on a stay page,
 * or the data-track-label of the link (e.g. "footer", "contact").
 */
export default function Analytics() {
  const pathname = usePathname();
  const { units } = useSiteData();

  useEffect(() => {
    if (!GA_ID) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a) return;
      const name = a.getAttribute("data-track") ?? eventForHref(a.getAttribute("href") ?? "");
      if (!name) return;
      const slug = pathname.startsWith("/stays/") ? pathname.split("/")[2] : "";
      const stay = units.find((u) => u.slug === slug)?.name ?? "";
      track(name, {
        stay_name: stay || a.getAttribute("data-track-label") || "",
        page_path: pathname,
        link_text: (a.textContent ?? "").trim().slice(0, 80),
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [pathname, units]);

  if (!GA_ID) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
