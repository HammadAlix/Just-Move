import { SITE_URL } from "@/config/site";

export const formatPKR = (n: number) => `PKR ${n.toLocaleString("en-US")}`;

/** Full URL for an image: dashboard photos are already absolute, local ones start with "/". */
export const absUrl = (src: string) => (src.startsWith("http") ? src : `${SITE_URL}${src}`);

/** "2:00 PM" -> "14:00" (for schema.org) */
export function to24h(time: string) {
  const m = time.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*([AaPp][Mm])?$/);
  if (!m) return time;
  let h = Number(m[1]);
  const min = m[2] ?? "00";
  const ap = m[3]?.toUpperCase();
  if (ap === "PM" && h < 12) h += 12;
  if (ap === "AM" && h === 12) h = 0;
  return `${String(h).padStart(2, "0")}:${min}`;
}
