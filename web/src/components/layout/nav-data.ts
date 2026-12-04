import { serviceLines } from "@/content/service-lines";
import type { AppLocale } from "@/i18n/locales";
import type { AppPathname } from "@/routes";

export type NavSubpage = { href: AppPathname; label: string };

export type NavLine = {
  numeral: string;
  name: string;
  summary: string;
  href: AppPathname;
  /** Only sub-pages that are public; hidden ones never reach the menu. Left out when the line has none. */
  subpages?: NavSubpage[];
};

/**
 * The six service lines for the menus, in one language. The menus call it themselves, in the
 * browser, with the texts of src/content: sent from the header as a prop, the six lines were
 * written in the document of every page, and neither menu shows them until it opens (spec 014,
 * decision 41). Which sub-pages are public is the one thing the server knows and tells them
 * (`listed`): the flags of site.config.ts never travel to the browser.
 */
export function getNavLines(locale: AppLocale, listed: readonly AppPathname[]): NavLine[] {
  return serviceLines.map((line) => {
    const subpages = line.subpages.filter((subpage) => listed.includes(subpage.pathname)).map((subpage) => ({ href: subpage.pathname, label: subpage.label[locale] }));
    return { numeral: line.numeral, name: line.name[locale], summary: line.summary[locale], href: line.pathname, ...(subpages.length > 0 ? { subpages } : {}) };
  });
}
