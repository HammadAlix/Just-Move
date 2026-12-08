"use client";

import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/Icons/Icons";
import { useSiteData } from "@/components/SiteData/SiteData";
import { contextMessage, waLink } from "@/lib/whatsapp";
import styles from "./FloatingWhatsApp.module.css";

/** Round gold WhatsApp button fixed to the bottom-right of every page (names the stay on stay pages). */
export default function FloatingWhatsApp() {
  const pathname = usePathname();
  const { units } = useSiteData();
  const stay = units.find((u) => pathname === `/stays/${u.slug}`);

  return (
    <a
      href={waLink(contextMessage(stay?.name))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Just Move on WhatsApp"
      className={styles.button}
      data-track-label="floating"
    >
      <WhatsAppIcon className={styles.icon} />
    </a>
  );
}
