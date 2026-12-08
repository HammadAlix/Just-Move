"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MenuIcon } from "@/components/Icons/Icons";
import { useSiteData } from "@/components/SiteData/SiteData";
import { formatPKR } from "@/lib/format";
import type { UnitLite } from "@/lib/types";
import { contextMessage, waLink } from "@/lib/whatsapp";
import styles from "./Nav.module.css";

type NavLink = { href: string; label: string; note?: string };
type NavItem = { label: string; href?: string; items?: NavLink[] };

/** Main navigation. Dropdowns hold the stays (from the dashboard) and the location pages. */
const buildNav = (units: UnitLite[]): NavItem[] => [
  {
    label: "Stays",
    items: units.map((u) => ({
      href: `/stays/${u.slug}`,
      label: u.name,
      note: `${u.tag} · from ${formatPKR(u.priceFrom)}`,
    })),
  },
  {
    label: "Locations",
    items: [
      { href: "/islamabad-airport-apartments", label: "Near Islamabad Airport", note: "About 13 minutes from the terminal" },
      { href: "/top-city-1-apartments", label: "Top City-1", note: "Four apartments in Mentmore Plaza" },
      { href: "/f-11-apartments", label: "F-11", note: "Terrace home near F-11 Markaz" },
    ],
  },
  { label: "Long stays", href: "/monthly-rentals-islamabad" },
  { label: "List your property", href: "/list-your-property" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false); // mobile menu
  const [menu, setMenu] = useState<string | null>(null); // open desktop dropdown
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const { units } = useSiteData();
  const NAV = buildNav(units);
  const stay = units.find((u) => pathname === `/stays/${u.slug}`);

  // Close everything when the page changes
  useEffect(() => {
    setOpen(false);
    setMenu(null);
  }, [pathname]);

  // Escape closes menus; a click outside closes the dropdown
  useEffect(() => {
    if (!open && !menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setMenu(null);
      }
    };
    const onDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setMenu(null);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [open, menu]);

  const isActive = (href: string) => pathname === href;
  const groupActive = (item: NavItem) => item.items?.some((l) => isActive(l.href)) ?? false;

  return (
    <nav ref={navRef} aria-label="Main" className={`container ${styles.nav}`}>
      <div className={styles.bar}>
        <Link href="/" className={styles.brand} aria-label="Just Move home">
          <Image src="/images/logo.jpg" alt="Just Move logo" width={56} height={56} priority className={styles.logo} />
          <span className={styles.wordmark}>JUST MOVE</span>
        </Link>

        {/* ── Desktop links ── */}
        <ul className={styles.links}>
          {NAV.map((item) =>
            item.items ? (
              <li
                key={item.label}
                className={styles.hasMenu}
                onMouseEnter={() => setMenu(item.label)}
                onMouseLeave={() => setMenu(null)}
              >
                <button
                  type="button"
                  className={`${styles.link} ${groupActive(item) ? styles.active : ""}`}
                  aria-expanded={menu === item.label}
                  aria-controls={`menu-${item.label}`}
                  onClick={() => setMenu((m) => (m === item.label ? null : item.label))}
                >
                  {item.label}
                  <svg className={styles.caret} viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
                <div id={`menu-${item.label}`} className={styles.dropdown} hidden={menu !== item.label}>
                  <ul>
                    {item.items.map((l) => (
                      <li key={l.href}>
                        <Link
                          href={l.href}
                          className={styles.dropLink}
                          aria-current={isActive(l.href) ? "page" : undefined}
                        >
                          <span className={styles.dropLabel}>{l.label}</span>
                          {l.note && <span className={styles.dropNote}>{l.note}</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ) : (
              <li key={item.label}>
                <Link
                  href={item.href!}
                  className={`${styles.link} ${isActive(item.href!) ? styles.active : ""}`}
                  aria-current={isActive(item.href!) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ),
          )}
        </ul>

        <div className={styles.actions}>
          <a
            href={waLink(contextMessage(stay?.name))}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn btn--gold ${styles.cta}`}
            data-track-label="nav"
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

      {/* ── Mobile menu: same items, groups shown as lists ── */}
      <div id="mobile-menu" hidden={!open} className={styles.mobileMenu}>
        {NAV.map((item) =>
          item.items ? (
            <div key={item.label} className={styles.mobileGroup}>
              <p className={styles.mobileHeading}>{item.label}</p>
              <ul>
                {item.items.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={styles.mobileSub} aria-current={isActive(l.href) ? "page" : undefined}>
                      {l.label}
                      {l.note && <span className={styles.mobileNote}>{l.note}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <Link
              key={item.label}
              href={item.href!}
              className={styles.mobileLink}
              aria-current={isActive(item.href!) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ),
        )}
      </div>
    </nav>
  );
}
