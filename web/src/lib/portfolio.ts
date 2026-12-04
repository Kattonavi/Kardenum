import { portfolioCases } from "../content/cases";
import { serviceLines } from "../content/service-lines";
import type { PortfolioCase, ServiceLineId, ShownCase } from "../content/types";
import type { AppLocale } from "../i18n/locales";
import { type SiteConfig, siteConfig } from "../site.config";

/**
 * Rules of the portfolio (docs/specs/005-portafolio-y-casos.md). Cases and configuration come in
 * as parameters, so the tests can try private, reserved and incomplete cases without touching
 * the published content. The published cases are data (src/content/published, spec 015).
 */

/** Cases that are published: private ones are dropped here and nowhere else (RF-5). */
export function visibleCases(cases: readonly PortfolioCase[] = portfolioCases): ShownCase[] {
  return cases.filter((candidate): candidate is ShownCase => candidate.visibilidad !== "privado");
}

/** Service lines without a single published case. */
export function linesWithoutCases(cases: readonly PortfolioCase[] = portfolioCases): ServiceLineId[] {
  const covered = new Set(visibleCases(cases).flatMap((item) => item.lines));
  return serviceLines.map((line) => line.id).filter((line) => !covered.has(line));
}

/**
 * RF-7 (spec 005; spec 014, decision 2): what the portfolio still owes before the site can be
 * opened to search engines, named one by one: a piece per line. Since round 5 the portfolio is on
 * while the site is closed, so a line without a case no longer stops a build, it stops the launch.
 * What a case does not have (a year, a challenge, a list, a result) is left out of its page and
 * blocks nothing (spec 015, RF-7). With the portfolio off nobody can reach a case from the site,
 * and nothing blocks.
 */
export function portfolioLaunchBlockers(config: SiteConfig = siteConfig, cases: readonly PortfolioCase[] = portfolioCases): string[] {
  if (!config.features.portfolio) return [];
  return linesWithoutCases(cases).map((line) => `features.portfolio is on and the service line "${line}" has no published case`);
}

/** The case after this one in the order of the index, going round; none when it is the only one. */
export function nextCase(item: ShownCase, cases: readonly PortfolioCase[] = portfolioCases): ShownCase | undefined {
  const shown = visibleCases(cases);
  if (shown.length < 2) return undefined;
  const index = shown.findIndex((candidate) => candidate.id === item.id);
  return shown[(index + 1) % shown.length];
}

/** The published case behind a slug in a language. */
export function findCase(locale: AppLocale, slug: string, cases: readonly PortfolioCase[] = portfolioCases): ShownCase | undefined {
  return visibleCases(cases).find((item) => item.slug[locale] === slug);
}

/**
 * Who the work was for, as the card and the case page say it (RF-4). A reserved case has no name
 * to show; a case that goes by its project alone has no client line at all (null).
 */
export function clientLabel(item: ShownCase, texts: { readonly ownProject: string; readonly reservedClient: string }): string | null {
  switch (item.client.kind) {
    case "project":
      return null;
    case "named":
      return item.client.name;
    case "own":
      return texts.ownProject;
    case "reserved":
      return texts.reservedClient;
  }
}

/** The lines of a case by their short names: "Diseño · Desarrollo". */
export { lineNames } from "../content/service-lines";
