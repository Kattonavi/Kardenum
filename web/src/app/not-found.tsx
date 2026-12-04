/**
 * Nothing, on purpose. No page of this site calls notFound() while rendering: an address that
 * matches no route gets global-not-found.tsx, with its full HTML (see [locale]/layout.tsx).
 *
 * This file exists because Next sends the not-found of the root with every page under it, and
 * without one it sends its own: a screen with inline styles that weighed some 400 bytes in the
 * document of every page (spec 014, decision 41). The home page needs those bytes for its cards.
 */
export default function NotFound() {
  return null;
}
