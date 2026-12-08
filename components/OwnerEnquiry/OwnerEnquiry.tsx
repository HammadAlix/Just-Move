"use client";

import { useState, type FormEvent } from "react";
import { WhatsAppIcon } from "@/components/Icons/Icons";
import { track } from "@/lib/analytics";
import { waLink } from "@/lib/whatsapp";
import styles from "./OwnerEnquiry.module.css";

const TYPES = ["Studio", "1 bedroom apartment", "2 bedroom apartment", "3+ bedroom apartment", "House or portion"];

/**
 * Form on /list-your-property for owners: property details → WhatsApp with a pre-filled message.
 * Nothing is sent or stored by the website itself.
 */
export default function OwnerEnquiry() {
  const [city, setCity] = useState("");
  const [area, setArea] = useState("");
  const [type, setType] = useState(TYPES[1]);
  const [furnished, setFurnished] = useState("Fully furnished");
  const [abroad, setAbroad] = useState("In Pakistan");
  const [name, setName] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    track("owner_enquiry_submit", { city, property_type: type, owner_location: abroad });
    const lines = [
      "Hi Just Move, I'd like to list my property with you.",
      `City: ${city.trim() || "-"}`,
      `Area: ${area.trim() || "-"}`,
      `Property: ${type}`,
      `Furnishing: ${furnished}`,
      `I live: ${abroad}`,
      ...(name.trim() ? [`Name: ${name.trim()}`] : []),
    ];
    window.open(waLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} aria-label="Tell us about your property on WhatsApp" className={styles.card}>
      <p className={styles.heading}>Tell us about your property</p>
      <div className={styles.grid}>
        <label className={styles.label}>
          City
          <input className={styles.field} value={city} onChange={(e) => setCity(e.target.value)} placeholder="e.g. Islamabad" required />
        </label>
        <label className={styles.label}>
          Area / society
          <input className={styles.field} value={area} onChange={(e) => setArea(e.target.value)} placeholder="e.g. F-11, DHA Phase 2" />
        </label>
        <label className={styles.label}>
          Property
          <select className={styles.field} value={type} onChange={(e) => setType(e.target.value)}>
            {TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className={styles.label}>
          Furnishing
          <select className={styles.field} value={furnished} onChange={(e) => setFurnished(e.target.value)}>
            <option>Fully furnished</option>
            <option>Partly furnished</option>
          </select>
        </label>
        <label className={styles.label}>
          I live
          <select className={styles.field} value={abroad} onChange={(e) => setAbroad(e.target.value)}>
            <option>In Pakistan</option>
            <option>Abroad (overseas Pakistani)</option>
          </select>
        </label>
        <label className={styles.label}>
          Your name (optional)
          <input className={styles.field} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
        </label>
        <button type="submit" className={`${styles.submit} ${styles.full}`}>
          <WhatsAppIcon className={styles.submitIcon} />
          Send on WhatsApp
        </button>
      </div>
      <p className={styles.note}>Opens WhatsApp with your details filled in. No obligation.</p>
    </form>
  );
}
