import { WhatsAppIcon } from "./icons";
import { waLink } from "@/lib/whatsapp";

export default function FloatingWhatsApp() {
  return (
    <a
      href={waLink("Hi Just Move, I'd like to ask about a stay.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Just Move on WhatsApp"
      className="fixed right-4 bottom-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-gold text-ink-2 shadow-[0_12px_32px_rgba(0,0,0,0.5)] ring-1 ring-black/10 transition-transform hover:scale-105 hover:bg-gold-hi md:right-6 md:bottom-6 md:h-16 md:w-16"
    >
      <WhatsAppIcon className="h-7 w-7 md:h-8 md:w-8" />
    </a>
  );
}
