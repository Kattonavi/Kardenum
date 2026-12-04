import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { portfolioCases } from "@/content/cases";
import { recentWork } from "@/content/cases/cards";
import { serviceLines } from "@/content/service-lines";
import type { PortfolioCase, ServiceLineId, ShownCase } from "@/content/types";
import { getPageMeta } from "@/content/pages";
import { locales } from "@/i18n/locales";
import { builtEntries, entriesIn, entryLinks, pathsOfEntry } from "@/lib/entries";
import {
  casePendingKeys,
  clientLabel,
  findCase,
  linesWithoutCases,
  nextCase,
  portfolioLaunchBlockers,
  visibleCases,
} from "@/lib/portfolio";
import { buildSitemapEntries } from "@/lib/seo/sitemap";
import { appPathnames, entryPath, isBuilt } from "@/routes";
import { portfolioPending, type SiteConfig, siteConfig } from "@/site.config";

// docs/specs/005-portafolio-y-casos.md. The cases below are built here: the real ones are not touched.
delete process.env.SITE_URL;

// The entries of a hidden section are only generated on a closed site: these tests describe that one,
// whatever SITE_INDEXABLE the build that runs them has.
const closedSite = { SITE_INDEXABLE: "false" };

const texts = { ownProject: "Proyecto propio", reservedClient: "Cliente reservado" };
const both = (text: string) => ({ es: text, en: text });

/** A published case with every value ready, for the lines given. */
function shown(id: string, lines: readonly ServiceLineId[], visibility: "publico" | "reservado" = "publico"): ShownCase {
  const content = {
    id,
    slug: { es: id, en: `${id}-en` },
    name: both(`Caso ${id}`),
    summary: both(`Resumen ${id}.`),
    cardText: both(`Tarjeta ${id}`),
    lines,
    year: 2026,
    cover: { kind: "mark", alt: both("Logo") },
    hero: { kind: "mark", alt: both("Logo") },
    challenge: both("El reto."),
    work: [both("Una cosa.")],
    result: both("El resultado."),
    pieces: [],
    meta: { title: both(`Título ${id}`), description: both(`Descripción ${id}`) },
  } as const;
  return visibility === "publico" ? { ...content, visibilidad: "publico", client: { kind: "named", name: `Cliente ${id}` } } : { ...content, visibilidad: "reservado", client: { kind: "reserved" } };
}

const privateCase: PortfolioCase = { visibilidad: "privado", id: "secreto", lines: ["video", "discord"], year: 2026 };
const allLines = serviceLines.map((line) => line.id);
const withPortfolio = (on: boolean): SiteConfig => ({ ...siteConfig, features: { ...siteConfig.features, portfolio: on } });

test("RF-4: a reserved case has nowhere to put the client's name, and shows the reserved label", () => {
  const reserved = shown("reservado", ["diseno"], "reservado");
  assert.equal(clientLabel(reserved, texts), "Cliente reservado");
  assert.equal("name" in reserved.client, false);
  // The type rejects a reserved client with a name: tsc fails here if it ever accepts one.
  const named: Extract<PortfolioCase, { visibilidad: "reservado" }>["client"] = {
    kind: "reserved",
    // @ts-expect-error a reserved client has no name
    name: "Acme",
  };
  assert.ok(named);
  assert.equal(clientLabel(shown("publico", ["diseno"]), texts), "Cliente publico");
  assert.equal(clientLabel(portfolioCases.find((item) => item.id === "almario") as ShownCase, texts), "Proyecto propio");
  // A case that goes by its project alone has no client line: not a name, not "own", not "reserved".
  const byProject: ShownCase = { ...shown("proyecto", ["discord"]), visibilidad: "publico", client: { kind: "project" } };
  assert.equal(clientLabel(byProject, texts), null);
  assert.deepEqual(portfolioCases.filter((item) => item.visibilidad !== "privado" && item.client.kind === "project").map((item) => item.id), ["plataforma-minecraft", "sistema-discord"]);
});

test("RF-5: a private case is never published: no case, no entry, no address, no sitemap URL", () => {
  const cases = [shown("uno", ["desarrollo"]), privateCase];
  assert.deepEqual(visibleCases(cases).map((item) => item.id), ["uno"]);
  assert.equal(findCase("es", "secreto", cases), undefined);
  assert.deepEqual(builtEntries(cases, []).map((entry) => entry.id), ["uno"]);
  assert.equal(Object.keys(entryLinks(cases, [], closedSite)).some((key) => key.includes("secreto")), false);
  for (const url of buildSitemapEntries({}, cases).map((entry) => entry.url)) assert.doesNotMatch(url, /secreto/);
  // It counts for no line either.
  assert.ok(linesWithoutCases(cases).includes("video"));
  // The type of a private case takes no content at all.
  const leaky: Extract<PortfolioCase, { visibilidad: "privado" }> = {
    visibilidad: "privado",
    id: "x",
    lines: [],
    year: 2026,
    // @ts-expect-error a private case has no texts
    summary: both("x"),
  };
  assert.ok(leaky);
});

// Spec 014, decision 2: since round 5 the portfolio is on while the site is closed, so a line
// without a case does not stop a build any more: it stops the launch, named.
test("RF-7: with the portfolio on, every line needs a published case before the launch, and the missing ones are named", () => {
  const twoLines = [shown("a", ["desarrollo", "diseno"]), shown("b", ["minecraft"]), privateCase];
  assert.deepEqual(portfolioLaunchBlockers(withPortfolio(true), twoLines), [
    'features.portfolio is on and the service line "excel" has no published case',
    'features.portfolio is on and the service line "video" has no published case',
    'features.portfolio is on and the service line "discord" has no published case',
  ]);
  assert.deepEqual(portfolioLaunchBlockers(withPortfolio(false), twoLines), []);
  assert.deepEqual(portfolioLaunchBlockers(withPortfolio(true), [shown("a", allLines)]), []);
  assert.deepEqual(portfolioLaunchBlockers(withPortfolio(true), allLines.map((line) => shown(line, [line], "reservado"))), []);
  // The real cases today.
  assert.deepEqual(linesWithoutCases(), allLines.filter((line) => !portfolioCases.some((item) => item.visibilidad !== "privado" && item.lines.includes(line))));
});

test("RF-7: pending data of the published cases blocks the launch only with the portfolio on", () => {
  const pending: ShownCase = { ...shown("p", allLines), year: { pending: "sistema-discord.year" }, pieces: [{ kind: "pending", ref: { pending: "menu-la-gran-taquiza.work" } }] };
  assert.deepEqual(casePendingKeys(pending), ["sistema-discord.year", "menu-la-gran-taquiza.work"]);
  assert.deepEqual(portfolioLaunchBlockers(withPortfolio(false), [pending]), []);
  assert.deepEqual(portfolioLaunchBlockers(withPortfolio(true), [pending]), [
    "site.config.ts portfolio.sistema-discord.year is still pending",
    "site.config.ts portfolio.menu-la-gran-taquiza.work is still pending",
  ]);
  assert.deepEqual(portfolioLaunchBlockers(withPortfolio(true), [shown("ready", allLines)]), []);
});

// Spec 014, RF-60 and RF-64: the cards of "Trabajo reciente" are the heads of published cases.
test("every card of the recent work is a published case with a picture, and a reserved one never names its client", () => {
  // The order of the package (docs/handoff/ronda-5/contenido/casos.md).
  assert.deepEqual(recentWork.map((card) => card.id), ["almario", "sistema-excel", "plataforma-minecraft", "menu-la-gran-taquiza", "sistema-discord", "dia-mundial-del-agua"]);
  for (const card of recentWork) {
    const item = visibleCases().find((candidate) => candidate.id === card.id);
    assert.ok(item, `${card.id} is a published case`);
    // The case is its card and the rest: the card cannot say one thing and the page another.
    for (const field of ["slug", "name", "summary", "lines", "cover"] as const) assert.deepEqual(item[field], card[field], `${card.id} ${field}`);
    assert.ok(!("pending" in card.cover) && card.cover.kind === "image", `${card.id} has a picture`);
  }
  // In a reserved case every text and every file name is generic (spec 005): the id is the prefix of its pictures.
  for (const item of visibleCases().filter((candidate) => candidate.visibilidad === "reservado")) {
    const pictures = [item.cover, item.hero, ...item.pieces].flatMap((visual) => ("kind" in visual && visual.kind === "image" ? [visual.image] : []));
    for (const picture of pictures) assert.ok(picture.startsWith(`${item.id}-`), `${item.id}: ${picture}`);
  }
});

test("every pending note of site.config.ts belongs to a case that points to it, and says what is missing in brackets", () => {
  const referenced = visibleCases().flatMap((item) => casePendingKeys(item).map((key) => [key, item.id] as const));
  assert.deepEqual(referenced.map(([key]) => key).sort(), Object.keys(portfolioPending).sort());
  for (const [key, id] of referenced) {
    assert.ok(key.startsWith(`${id}.`), `${key} is used by ${id}`);
    for (const locale of locales) assert.match(portfolioPending[key].placeholder[locale], /^\[.+\]$/, `${key} ${locale}`);
  }
});

test("the published cases have their own slugs, addresses, texts and a next project", () => {
  const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
  const shownCases = visibleCases();
  assert.ok(shownCases.length >= 1);
  for (const item of shownCases) {
    for (const locale of locales) {
      assert.match(item.slug[locale], SLUG, `${item.id} ${locale}`);
      assert.equal(findCase(locale, item.slug[locale])?.id, item.id);
      assert.ok(item.meta.title[locale].length <= 60, `${item.id} ${locale} title`);
      assert.ok(item.meta.description[locale].length >= 110 && item.meta.description[locale].length <= 155, `${item.id} ${locale} description`);
    }
    assert.equal(entryPath("/portafolio/[slug]", item.slug, "es"), `/portafolio/${item.slug.es}`);
    assert.equal(entryPath("/portafolio/[slug]", item.slug, "en"), `/en/work/${item.slug.en}`);
    if (shownCases.length > 1) assert.notEqual(nextCase(item)?.id, item.id);
  }
  // Titles and descriptions are unique across the whole site.
  const pages = appPathnames.filter(isBuilt).map(getPageMeta);
  for (const field of ["title", "description"] as const) {
    const values = [...pages, ...shownCases.map((item) => item.meta)].flatMap((meta) => locales.map((locale) => meta[field][locale]));
    assert.equal(new Set(values).size, values.length, `duplicated ${field}`);
  }
});

test("entries: ES / EN of an entry lead to the same case in the other language, and a slug cannot repeat", () => {
  const cases = [shown("uno", ["desarrollo"])];
  const links = entryLinks(cases, [], closedSite);
  assert.deepEqual(links["es/uno"], { es: "/portafolio/uno", en: "/en/work/uno-en" });
  assert.deepEqual(links["en/uno-en"], links["es/uno"]);
  // The pages in one language get the entries of that language only, with both addresses of each.
  assert.deepEqual(entriesIn("en", links), { "en/uno-en": { es: "/portafolio/uno", en: "/en/work/uno-en" } });
  assert.deepEqual(Object.keys(entriesIn("es", links)), ["es/uno"]);
  const [entry] = builtEntries(cases, []);
  assert.ok(entry);
  assert.deepEqual(pathsOfEntry(entry), { es: "/portafolio/uno", en: "/en/work/uno-en" });
  assert.throws(() => builtEntries([shown("uno", ["video"]), shown("uno", ["discord"])], []), /share a slug/);
  // A slug with an accent, a capital or a space would reach the page encoded and match nothing.
  for (const slug of ["guía", "Caso", "dos palabras", "-inicio", "fin-", "doble--guion"]) {
    const broken = { ...shown("uno", ["video"]), slug: { es: slug, en: "ok" } };
    assert.throws(() => builtEntries([broken], []), /lowercase letters, digits and hyphens/, slug);
  }
});

test("the next project goes round the published cases and skips private ones", () => {
  const cases = [shown("a", ["video"]), privateCase, shown("b", ["video"])];
  const [a, b] = visibleCases(cases);
  assert.ok(a && b);
  assert.equal(nextCase(a, cases)?.id, "b");
  assert.equal(nextCase(b, cases)?.id, "a");
  assert.equal(nextCase(a, [cases[0] as PortfolioCase]), undefined);
});

// The home page has its own short list of covers (it is drawn in the browser and carries only the
// pictures it shows): each one is a file of the registry of case pictures, imported from the same place.
test("every cover of the recent work is a picture of the registry of the cases, the same file", () => {
  const read = (file: string) => readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "components", "portfolio", file), "utf8");
  const importsOf = (source: string) => new Set([...source.matchAll(/^import \w+ from "(@\/assets\/cases\/[^"]+)";$/gm)].map((match) => match[1]));
  const covers = importsOf(read("recent-covers.ts"));
  const registry = importsOf(read("case-images.ts"));
  assert.equal(covers.size, recentWork.length);
  for (const file of covers) assert.ok(registry.has(file), `${file} is in case-images.ts`);
  // And each card names a cover that is in that short list.
  const listed = read("recent-covers.ts");
  for (const card of recentWork) assert.ok(listed.includes(`"${card.cover.image}":`), `${card.cover.image} is in recent-covers.ts`);
});
