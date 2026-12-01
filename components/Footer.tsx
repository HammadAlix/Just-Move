import { SITE, SOCIAL } from "@/config/site";

export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-[1400px] flex-wrap justify-between gap-3 border-t border-line px-5 py-7.5 pb-24 text-sm text-faint md:px-10 md:pb-7.5">
      <span>
        © {new Date().getFullYear()} {SITE.legalName} · {SITE.tagline}
      </span>
      <span>
        Also on{" "}
        <a href={SOCIAL.airbnb} target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-hi">
          Airbnb
        </a>{" "}
        ·{" "}
        <a href={SOCIAL.booking} target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-hi">
          Booking.com
        </a>
      </span>
    </footer>
  );
}
