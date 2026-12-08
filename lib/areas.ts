import type { Area } from "@/lib/types";

/** "Top City-1 (4 apartments)", or the listing's name when an area has just one. */
export const areaLabel = (a: Area) => (a.units.length > 1 ? `${a.name} (${a.units.length} apartments)` : a.units[0].name);

/** The area guide page if there is one, otherwise the area's (only/first) listing. */
export const areaHref = (a: Area) => (a.page ? `/${a.page}` : `/stays/${a.units[0].slug}`);

/** The area with the most listings: described as the main LodgingBusiness in structured data. */
export const mainArea = (areas: Area[]) => [...areas].sort((x, y) => y.units.length - x.units.length)[0];
