import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";
import { homeClosing, homeFaqIds, homeFaqs, homeLines, homeServices, homeTexts, processSteps } from "@/content/home";
import { linePages } from "@/content/lines";
import { getPageMeta, getPageName, hasPageMeta } from "@/content/pages";
import { sceneLabels } from "@/content/scenes";
import { lineAnchor, serviceLines } from "@/content/service-lines";
import { subpages } from "@/content/subpages";
import { type AppLocale, locales } from "@/i18n/locales";
import { MAX_OG_LINE_LENGTH } from "@/lib/seo/metadata";
import { appPathnames, breadcrumbTrail, isBuilt, routeTable } from "@/routes";

const contentDir = path.dirname(fileURLToPath(import.meta.url));
const webDir = path.join(contentDir, "..", "..");

function collectStrings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((item) => collectStrings(item, out));
  else if (value && typeof value === "object") Object.values(value).forEach((item) => collectStrings(item, out));
  return out;
}

/** Texts in one language inside any value: everything under a `{ es, en }` pair. */
function collectLocalized(value: unknown, locale: AppLocale, out: string[] = [], seen = new Set<unknown>()): string[] {
  if (!value || typeof value !== "object" || seen.has(value)) return out;
  seen.add(value);
  if (!Array.isArray(value) && "es" in value && "en" in value) {
    collectStrings((value as Record<AppLocale, unknown>)[locale], out);
    return out;
  }
  for (const item of Object.values(value)) collectLocalized(item, locale, out, seen);
  return out;
}

function contentFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return contentFiles(full);
    return entry.name.endsWith(".ts") && !entry.name.endsWith(".test.ts") ? [full] : [];
  });
}

// Every module under src/content is loaded, so a new content file is covered without touching this test.
const contentModules = await Promise.all(contentFiles(contentDir).map((file) => import(pathToFileURL(file).href)));

function messages(locale: AppLocale): string[] {
  return collectStrings(JSON.parse(readFileSync(path.join(webDir, "messages", `${locale}.json`), "utf8")));
}

/** Every text a visitor can read in a language: UI messages plus all typed content. */
function allTexts(locale: AppLocale): string[] {
  return [...messages(locale), ...contentModules.flatMap((module) => collectLocalized(module, locale))];
}

// BRIEF.md, "Reglas que no se negocian": never "plan" or "mensualidad", and the country is not mentioned.
// The list is data, in one file (spec 015, RF-9): src/content/rules/forbidden-words.json.
const forbiddenWords = JSON.parse(readFileSync(path.join(contentDir, "rules", "forbidden-words.json"), "utf8")) as { flags: string; patterns: Record<AppLocale, string[]> };
const FORBIDDEN = Object.fromEntries(
  locales.map((locale) => {
    const patterns = forbiddenWords.patterns[locale] ?? [];
    if (patterns.length === 0) throw new Error(`src/content/rules/forbidden-words.json has no forbidden words for "${locale}"`);
    return [locale, patterns.map((pattern) => new RegExp(pattern, forbiddenWords.flags))];
  }),
) as Record<AppLocale, RegExp[]>;

test("the content scan reaches the texts of every content module", () => {
  const es = allTexts("es");
  assert.ok(es.length > 300, `only ${es.length} Spanish texts found`);
  // One text from each kind of module: line pages, home and page meta.
  assert.ok(es.includes(linePages.minecraft.hero.text.es));
  assert.ok(es.includes(homeFaqs[0]?.answer.es ?? ""));
  assert.ok(es.includes(getPageMeta("/").description.es));
});

test('texts never say "plan" or "mensualidad" and never mention the country', () => {
  for (const locale of locales) {
    for (const text of allTexts(locale)) {
      for (const pattern of FORBIDDEN[locale]) {
        assert.doesNotMatch(text, pattern, `${locale}: "${text}"`);
      }
    }
  }
});

test("no pending content in brackets ships inside the texts", () => {
  for (const locale of locales) {
    for (const text of allTexts(locale)) {
      assert.doesNotMatch(text, /\[[^\]]+\]/, `${locale}: "${text}" (pending data belongs in site.config.ts)`);
    }
  }
});

test("every text exists in both languages and is not left empty", () => {
  const es = contentModules.flatMap((module) => collectLocalized(module, "es"));
  const en = contentModules.flatMap((module) => collectLocalized(module, "en"));
  assert.equal(es.length, en.length, "a text has a different number of entries in Spanish and English");
  for (const text of [...es, ...en]) assert.notEqual(text.trim(), "", "empty text in the content");
});

test("the interface messages have the same keys in both languages, none empty", () => {
  const keyPaths = (value: unknown, prefix = ""): string[] =>
    value && typeof value === "object"
      ? Object.entries(value).flatMap(([key, child]) => keyPaths(child, prefix ? `${prefix}.${key}` : key))
      : [prefix];
  const read = (locale: AppLocale): unknown => JSON.parse(readFileSync(path.join(webDir, "messages", `${locale}.json`), "utf8"));

  // A key missing in one language would show its own name on the page instead of failing the build.
  assert.deepEqual(keyPaths(read("en")).sort(), keyPaths(read("es")).sort());
  for (const locale of locales) {
    for (const text of messages(locale)) assert.notEqual(text.trim(), "", `empty message in ${locale}.json`);
  }
});

test("spec 014, RF-21: there are six service lines, numbered I to VI in their order, each pointing to its own route", () => {
  assert.deepEqual(serviceLines.map((line) => line.id), ["desarrollo", "excel", "diseno", "video", "minecraft", "discord"]);
  assert.deepEqual(serviceLines.map((line) => line.numeral), ["I", "II", "III", "IV", "V", "VI"]);
  assert.equal(new Set(serviceLines.map((line) => line.pathname)).size, 6);
  // The social image of each line names it with its number: a line numbered again must say the new one.
  for (const line of serviceLines) {
    for (const locale of locales) assert.ok(linePages[line.id].meta.og[locale].label.startsWith(`${line.numeral} · `), `${line.id} ${locale}: ${linePages[line.id].meta.og[locale].label}`);
  }
  for (const line of serviceLines) {
    assert.ok(line.pathname in routeTable, line.pathname);
    for (const sub of line.subpages) {
      assert.ok(sub.pathname.startsWith(`${line.pathname}/`), `${sub.pathname} is not inside ${line.pathname}`);
    }
  }
});

test("each line page belongs to its line and links only to sub-pages of that line", () => {
  for (const line of serviceLines) {
    const page = linePages[line.id];
    assert.equal(page.line, line.id);
    for (const service of page.services.items) {
      if (service.subpage) assert.ok(service.subpage.startsWith(`${line.pathname}/`), `${service.subpage} in ${line.id}`);
    }
    // Community lines state their scope; service lines say what the client receives.
    assert.equal(Boolean(page.scope), page.kind === "community", `${line.id} scope`);
    assert.equal(Boolean(page.deliverables), page.kind === "service", `${line.id} deliverables`);
    assert.equal(new Set(page.faq.items.map((faq) => faq.id)).size, page.faq.items.length, `${line.id} faq ids`);
  }
});

test("the home page has the seven approved questions and four process steps", () => {
  assert.equal(homeFaqs.length, 7);
  assert.equal(new Set(homeFaqs.map((faq) => faq.id)).size, 7);
  assert.deepEqual(processSteps.map((step) => step.number), ["01", "02", "03", "04"]);
});

// Spec 014, RF-52 to RF-55: what the home page of round 5 shows, and where it leads.
test("the home page has a screen for each of the six lines, eight services and four of the general questions", () => {
  assert.deepEqual(Object.keys(homeLines), serviceLines.map((line) => line.id));
  for (const line of serviceLines) {
    const screen = homeLines[line.id];
    // Three or four chips, the ones of the brief: a row or two under the sentence.
    assert.ok(screen.chips.length === 3 || screen.chips.length === 4, `${line.id}: ${screen.chips.length} chips`);
    // The button of the screen says what the main button of the page of the line says, and leads where it
    // leads: a community line is quoted on Discord, not in the quote form.
    assert.deepEqual(screen.quote, linePages[line.id].hero.cta, `${line.id}: the quote button`);
    assert.equal(screen.community === true, linePages[line.id].kind === "community", `${line.id}: where its quote button leads`);
    // A chip with a page of its own leads to a page of its line.
    for (const chip of screen.chips) if (chip.subpage) assert.ok(chip.subpage.startsWith(`${line.pathname}/`), `${line.id}: ${chip.subpage}`);
    assert.ok(sceneLabels[line.id].es && sceneLabels[line.id].en, `${line.id}: the description of its scene`);
  }
  assert.equal(homeServices.length, 8);
  // Every line has at least one service in the list, and a service with a page of its own belongs to its line.
  assert.deepEqual([...new Set(homeServices.map((service) => service.line))], serviceLines.map((line) => line.id));
  for (const service of homeServices) {
    const line = serviceLines.find((candidate) => candidate.id === service.line);
    if (service.subpage) assert.ok(service.subpage.startsWith(`${line?.pathname}/`), service.subpage);
  }
  assert.deepEqual(homeFaqIds, ["que-necesito", "mejorar-sitio", "software-a-la-medida", "garantia"]);
  for (const id of homeFaqIds) assert.ok(homeFaqs.some((faq) => faq.id === id), `${id} is one of the general questions`);
});

// The home page is drawn by a client component, which cannot read the interface messages: the two
// anchors it needs are written again in its content, and they must be the ones the pages use.
test("the anchors the home page links to are the ones of the pages", () => {
  const messages = (locale: AppLocale) =>
    JSON.parse(readFileSync(path.join(webDir, "messages", `${locale}.json`), "utf8")) as { Sections: { servicesId: string }; ContactPage: { quoteId: string }; ContactCta: Record<string, string>; Channels: Record<string, string> };
  const [es, en] = [messages("es"), messages("en")];
  // The closing band writes the end of its title in the accent: the title has to end with that part, in both languages.
  for (const all of [es, en]) assert.ok(all.ContactCta.title?.endsWith(all.ContactCta.titleAccent ?? " "), `"${all.ContactCta.title}" ends with "${all.ContactCta.titleAccent}"`);
  // The closing band of the home page says what the closing band of every other page says.
  for (const [key, copy] of Object.entries(homeClosing)) {
    const channel = key.match(/^(whatsapp|discord|email)Channel$/)?.[1];
    const read = (all: { ContactCta: Record<string, string>; Channels: Record<string, string> }) => (channel ? all.Channels[channel] : key === "pendingChannels" ? all.Channels.pending : all.ContactCta[key]);
    assert.deepEqual(copy, { es: read(es), en: read(en) }, `homeClosing.${key}`);
  }
  assert.deepEqual(homeTexts.servicesId, { es: es.Sections.servicesId, en: en.Sections.servicesId });
  assert.deepEqual(homeTexts.quoteId, { es: es.ContactPage.quoteId, en: en.ContactPage.quoteId });
  assert.deepEqual(serviceLines.map((line) => lineAnchor(line, "es")), ["desarrollo", "excel", "diseno", "video", "minecraft", "discord"]);
  assert.deepEqual(serviceLines.map((line) => lineAnchor(line, "en")), ["development", "excel", "design", "video", "minecraft", "discord"]);
});

test("every built page has a title and a description in both languages", () => {
  for (const pathname of appPathnames.filter((p) => routeTable[p].built)) {
    assert.ok(hasPageMeta(pathname), `missing page meta for ${pathname}`);
    const meta = getPageMeta(pathname);
    for (const locale of locales) {
      // seo-sitio.md §2.3: title about 60 characters, description about 150.
      assert.ok(meta.title[locale].length <= 60, `${pathname} ${locale} title has ${meta.title[locale].length} characters`);
      assert.ok(meta.description[locale].length >= 110, `${pathname} ${locale} description is too short`);
      assert.ok(meta.description[locale].length <= 155, `${pathname} ${locale} description has ${meta.description[locale].length} characters`);
    }
  }
});

test("titles and descriptions are unique across pages and languages", () => {
  const metas = appPathnames.filter(hasPageMeta).map(getPageMeta);
  for (const field of ["title", "description"] as const) {
    const values = metas.flatMap((meta) => locales.map((locale) => meta[field][locale]));
    assert.equal(new Set(values).size, values.length, `duplicated ${field}`);
  }
});

test("every line of a social image fits in one row", () => {
  // The image never wraps: a longer line would be cut at the edge without warning.
  for (const pathname of appPathnames.filter(hasPageMeta)) {
    for (const locale of locales) {
      const og = getPageMeta(pathname).og[locale];
      for (const line of [...og.lines, og.accent ?? ""]) {
        assert.ok(line.length <= MAX_OG_LINE_LENGTH, `${pathname} ${locale}: "${line}" has ${line.length} characters (max ${MAX_OG_LINE_LENGTH})`);
      }
    }
  }
});

test("every page in a breadcrumb trail has a name", () => {
  for (const pathname of appPathnames.filter((p) => routeTable[p].built)) {
    for (const crumb of breadcrumbTrail(pathname)) {
      for (const locale of locales) assert.notEqual(getPageName(crumb)[locale].trim(), "", `${crumb} ${locale}`);
    }
  }
});

test("each service sub-page is the one its line announces, with the sections of the mockup", () => {
  const announced = serviceLines.flatMap((line) => line.subpages.map((subpage) => subpage.pathname));
  assert.deepEqual(Object.values(subpages).map((page) => page.pathname).sort(), [...announced].sort());

  const faqIds = Object.values(subpages).flatMap((page) => page.faq.items.map((faq) => faq.id));
  assert.equal(new Set(faqIds).size, faqIds.length, "a question id is repeated across sub-pages");

  for (const [id, page] of Object.entries(subpages)) {
    assert.equal(page.id, id);
    const line = serviceLines.find((candidate) => candidate.id === page.line);
    assert.ok(line && page.pathname.startsWith(`${line.pathname}/`), `${id} is not inside its line`);
    assert.equal(page.offer.items.length, 4, `${id}: "what we do" has four items`);
    assert.equal(page.process.length, 4, `${id}: four steps`);
    assert.ok(page.deliverables.items.length >= 3, `${id}: what the client receives`);
    assert.ok(page.faq.items.length >= 3, `${id}: questions`);
    assert.equal(page.related.items.length, 4, `${id}: four related services`);
    for (const related of page.related.items) {
      // spec 004, RF-6: a related service leads to a page that exists, never to this same page.
      assert.ok(isBuilt(related.pathname), `${id}: ${related.pathname} is not built`);
      assert.notEqual(related.pathname, page.pathname, `${id} relates to itself`);
      const owner = serviceLines.find((candidate) => candidate.id === related.line);
      assert.ok(owner && (related.pathname === owner.pathname || related.pathname.startsWith(`${owner.pathname}/`)), `${id}: ${related.pathname} is not in ${related.line}`);
    }
  }
});

test("spec 013, RF-21: next to its scene a title keeps its words, the bronze part starts a line and no short word ends it alone", () => {
  const lineHeroes = new Set<object>(Object.values(linePages).map((page) => page.hero));
  const heroes = [...Object.values(linePages), ...Object.values(subpages)].map((page) => page.hero);
  assert.equal(heroes.length, 12);
  for (const hero of heroes) {
    for (const locale of locales) {
      const accent = hero.titleAccent[locale];
      const title = [...hero.titleLines[locale], accent].join(" ");
      const lines = hero.titleBeside[locale].split(" / ");
      assert.equal(lines.join(" "), title, `the words of "${title}"`);
      // Three lines at most on the Spanish pages of the lines; a long title in English or on a hidden sub-page may take four.
      const most = locale === "es" && lineHeroes.has(hero) ? 3 : 4;
      assert.ok(lines.length >= 1 && lines.length <= most, `"${title}" takes ${lines.length} lines`);
      // The bronze part is made of whole lines, the last ones.
      assert.ok(
        lines.some((_, index) => lines.slice(index).join(" ") === accent),
        `the bronze part of "${lines.join(" / ")}" does not start a line`,
      );
      // A word alone on the last line is only the bronze part itself, when it is one long word.
      const last = lines.at(-1) ?? "";
      if (lines.length > 1 && !last.includes(" ")) assert.ok(last === accent && last.length > 5, `"${lines.join(" / ")}" ends with a short word alone`);
    }
  }
});

test("the question about managing the server names its server wherever it is asked", () => {
  const questions = [...Object.values(linePages), ...Object.values(subpages)].flatMap((page) => page.faq.items.map((faq) => faq.question));
  for (const question of questions) {
    assert.notEqual(question.es, "¿Administran el servidor después de la entrega?");
    assert.notEqual(question.en, "Do you manage the server after delivery?");
  }
});
