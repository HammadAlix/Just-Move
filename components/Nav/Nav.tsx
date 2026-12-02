"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { MenuIcon } from "@/components/Icons/Icons";
import { waLink } from "@/lib/whatsapp";
import styles from "./Nav.module.css";

const LINKS = [
  { href: "/#stays", label: "Stays" },
  { href: "/#why", label: "Experience" },
  { href: "/#location", label: "Location" },
  { href: "/#contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <nav aria-label="Main" className={`container ${styles.nav}`}>
      <div className={styles.bar}>
        <Link href="/" className={styles.brand} aria-label="Just Move home">
          <Image src="/images/logo.jpg" alt="" width={56} height={56} priority className={styles.logo} />
          <span className={styles.wordmark}>JUST MOVE</span>
        </Link>

        <ul className={styles.links}>
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={styles.link}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <a
            href={waLink("Hi Just Move, I'd like to ask about a stay.")}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn btn--gold ${styles.cta}`}
          >
            WhatsApp us
          </a>
          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <MenuIcon open={open} className={styles.menuIcon} />
          </button>
        </div>
      </div>

      <ul id="mobile-menu" hidden={!open} className={styles.mobileMenu}>
        {LINKS.map((l) => (
          <li key={l.href}>
            <Link href={l.href} onClick={() => setOpen(false)} className={styles.mobileLink}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
