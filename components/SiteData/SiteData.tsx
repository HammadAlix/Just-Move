"use client";

import { createContext, useContext } from "react";
import type { Settings, UnitLite } from "@/lib/types";

/**
 * Dashboard content that browser-side components need (navbar, booking bar, WhatsApp button,
 * analytics). The root layout loads it on the server and passes it in here once.
 */
export type SiteData = { units: UnitLite[]; discounts: Settings["discounts"] };

const Ctx = createContext<SiteData>({ units: [], discounts: { weekly: 0, monthly: 0 } });

export function SiteDataProvider({ value, children }: { value: SiteData; children: React.ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useSiteData = () => useContext(Ctx);
