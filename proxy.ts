import { NextResponse, type NextRequest } from "next/server";
import { CONTENT_REVALIDATE, SANITY } from "@/config/sanity";

/**
 * Apartments switched off in the dashboard ("Show on website" off): /stays/<slug> redirects
 * to the listing's area guide page (or the home page), so old links and Google results still land somewhere useful.
 *
 * Done here rather than in the page because a cached page can't send a proper redirect.
 * The list of hidden apartments is kept in memory for CONTENT_REVALIDATE seconds, so this
 * adds at most one small Sanity request per minute. If Sanity can't be reached, the request
 * simply continues to the page as normal.
 */

type Hidden = Map<string, string>; // slug -> area page
let cache: { at: number; hidden: Hidden } | null = null;

async function hiddenApartments(): Promise<Hidden> {
  if (cache && Date.now() - cache.at < CONTENT_REVALIDATE * 1000) return cache.hidden;
  const query = `*[_type == "apartment" && visible == false && !(_id in path("drafts.**"))]{ "slug": slug.current, "page": areaPage->slug.current }`;
  const url = `https://${SANITY.projectId}.apicdn.sanity.io/v${SANITY.apiVersion}/data/query/${SANITY.dataset}?query=${encodeURIComponent(query)}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(2000) });
  if (!res.ok) throw new Error(`Sanity ${res.status}`);
  const { result } = (await res.json()) as { result: { slug: string; page: string | null }[] };
  const hidden: Hidden = new Map(
    result.filter((h) => h.slug).map((h) => [h.slug, h.page ? `/${h.page}` : "/"]),
  );
  cache = { at: Date.now(), hidden };
  return hidden;
}

export async function proxy(request: NextRequest) {
  if (!SANITY.projectId) return NextResponse.next();
  const slug = request.nextUrl.pathname.split("/")[2];
  try {
    const target = slug ? (await hiddenApartments()).get(slug) : undefined;
    if (target) return NextResponse.redirect(new URL(target, request.url), 307);
  } catch {
    // Sanity unreachable: fall through to the page
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/stays/:slug",
};
