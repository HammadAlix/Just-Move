/**
 * Tiny GA4 helper. Safe to call when GA isn't loaded (does nothing).
 * The measurement ID comes from NEXT_PUBLIC_GA_ID (set as the GitHub Actions
 * variable GA_MEASUREMENT_ID; see .github/workflows/deploy.yml).
 */

type Gtag = (command: "event", name: string, params?: Record<string, string | number>) => void;

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";

export function track(name: string, params: Record<string, string | number> = {}) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (gtag) gtag("event", name, params);
}

/** Which event a link click should send, based on where the link goes. */
export function eventForHref(href: string): string | null {
  if (/wa\.me\/|api\.whatsapp\.com/.test(href)) return "whatsapp_click";
  if (href.startsWith("mailto:")) return "email_click";
  if (href.startsWith("tel:")) return "phone_click";
  if (/airbnb\./.test(href)) return "airbnb_click";
  if (/booking\.com/.test(href)) return "booking_click";
  return null;
}
