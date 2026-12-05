import { LOTE_PAGES } from "./lote1Pages";

/**
 * Routes held for lote 2. A page may link one only when that same page already did,
 * before this deploy. New pages do not gain these links.
 */
export const LOTE2_PATHS = [
  "/services",
  "/brand-strategy",
  "/rebranding-agency",
  "/naming",
  "/packaging-design",
  "/website-design",
  "/fractional-brand-director",
  "/brand-messaging",
  "/brand-architecture",
  "/projects/vyv",
  "/brand-identity",
] as const;

const LOTE2 = new Set<string>(LOTE2_PATHS);

export function lotePageByPath(path: string) {
  const page = LOTE_PAGES.find((entry) => entry.path === path);
  if (!page) throw new Error(`No lote 1 page for ${path}`);
  return page;
}

/** True when this page may render `href` as a link. */
export function loteHrefAllowed(pagePath: string, href: string) {
  const path = href.split(/[?#]/)[0].replace(/\/$/, "") || "/";
  if (!LOTE2.has(path)) return true;
  return lotePageByPath(pagePath).keepLote2.includes(path);
}
