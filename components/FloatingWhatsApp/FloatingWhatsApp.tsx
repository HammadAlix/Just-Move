import { WhatsAppIcon } from "@/components/Icons/Icons";
import { waLink } from "@/lib/whatsapp";
import styles from "./FloatingWhatsApp.module.css";

/** Round gold WhatsApp button fixed to the bottom-right of every page. */
export default function FloatingWhatsApp() {
  return (
    <a
      href={waLink("Hi Just Move, I'd like to ask about a stay.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Just Move on WhatsApp"
      className={styles.button}
    >
      <WhatsAppIcon className={styles.icon} />
    </a>
  );
}
