"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { MenuIcon } from "./icons";
import { waLink } from "@/lib/whatsapp";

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
    <nav aria-label="Main" className="relative mx-auto max-w-[1400px] px-5 py-4 md:px-10 md:py-5.5">
      <div className="flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3" aria-label="Just Move home">
          <Image
            src="/images/logo.jpg"
            alt=""
            width={56}
            height={56}
            priority
            className="h-10 w-10 rounded-xl object-cover sm:h-12 sm:w-12 md:h-14 md:w-14"
          />
          <span className="whitespace-nowrap font-serif text-lg tracking-[2px] text-gold sm:text-[22px] sm:tracking-[3px] md:text-[26px]">JUST MOVE</span>
        </Link>

        <ul className="hidden gap-8 text-sm uppercase tracking-[2px] lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-body hover:text-gold-hi">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={waLink("Hi Just Move, I'd like to ask about a stay.")}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap rounded-full bg-gold px-4 py-2.5 text-xs font-semibold uppercase tracking-[1.5px] text-ink-2 hover:bg-gold-hi sm:px-5.5 sm:py-3 sm:text-[13px]"
          >
            WhatsApp us
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-line text-body lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <MenuIcon open={open} className="h-5 w-5" />
          </button>
        </div>
      </div>

      <ul
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-5 top-full z-30 mt-1 rounded-2xl border border-line bg-card p-2 shadow-2xl lg:hidden"
      >
        {LINKS.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3.5 text-sm uppercase tracking-[2px] text-body hover:bg-card-2 hover:text-gold-hi"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
