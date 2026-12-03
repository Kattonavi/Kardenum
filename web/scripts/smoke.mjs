// Smoke test against a running server (local or Railway).
//   pnpm smoke <baseUrl> [--expect=noindex|indexable]
// Default expectation is "noindex": the state the site must keep until launch.
// It reads the route registry and the page texts from src/, so every public page is checked
// in both languages without listing URLs here. Exits with code 1 if any check fails.
import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { portfolioCases } from "@/content/cases";
import { guides } from "@/content/guides";
import { faqAnchor, faqGroups } from "@/content/faq";
import { homeFaqIds, homeFaqs, homeLines, homeServices } from "@/content/home";
import { getPageMeta, getPageName } from "@/content/pages";
import { serviceLines } from "@/content/service-lines";
import { subpages } from "@/content/subpages";
import { locales } from "@/i18n/locales";
import { getWrittenEmail } from "@/lib/contact";
import { noticeLines } from "@/lib/notices";
import { generatedEntries, hiddenEntries, isEntryListed, pathsOfEntry, publicEntries, skippedEntries } from "@/lib/entries";
import { securityHeaders } from "@/lib/security-headers";
import { ogImagePath } from "@/lib/seo/metadata";
import { countImages, imageProblems } from "@/lib/html-images";
import { getSiteUrl } from "@/lib/site-url";
import {
  absoluteUrl,
  alternatesOf,
  breadcrumbTrail,
  collectionPathnames,
  collectionTable,
  entryPath,
  generatedPathnames,
  skippedPathnames,
  hiddenPathnames,
  isListed,
  languageAlternates,
  localizedPath,
  publicPathnames,
  routeTable,
  shortLinkRedirects,
} from "@/routes";
import { siteConfig } from "@/site.config";

const args = process.argv.slice(2);
const baseArg = args.find((a) => !a.startsWith("--"));
const expectArg = args.find((a) => a.startsWith("--expect="));
const expectMode = expectArg ? expectArg.split("=")[1] : "noindex";
const siteUrlArg = args.find((a) => a.startsWith("--site-url="));

if (!baseArg || !["noindex", "indexable"].includes(expectMode)) {
  console.error("Usage: pnpm smoke <baseUrl> [--expect=noindex|indexable] [--site-url=<origin>|self]");
  process.exit(2);
}

// The origin the server under test was built with (its SITE_URL). Canonical, hreflang, og:image,
// sitemap and JSON-LD are expected on it. "self" means the address being tested; without the
// flag it is this shell's SITE_URL or the production domain.
if (siteUrlArg) {
  const value = siteUrlArg.slice("--site-url=".length);
  process.env.SITE_URL = value === "self" ? new URL(baseArg).origin : value;
}

const base = new URL(baseArg);
const noindex = expectMode === "noindex";
// What the server under test was built to generate: everything on a closed site; on an open one, a
// section hidden behind its feature is not generated and its addresses answer the brand 404
// (specs 004, 005 and 006, "Páginas ocultas y sitio abierto"; src/routes.ts, isGenerated).
const buildEnv = { SITE_INDEXABLE: noindex ? "false" : "true" };
let failures = 0;
let passes = 0;

function check(name, ok, detail = "") {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? `  (${detail})` : ""}`);
  if (ok) passes += 1;
  else failures += 1;
}

/**
 * Names that must never be served: the client of a reserved case, a private project. The type of a
 * case has no field for them, but an id, a slug, a text or an image file name is free text and one
 * slip puts the name in an address, the sitemap, the structured data and the data of every page.
 * The list is not in the repo (it would be the leak): CONFIDENTIAL_TERMS="acme,otro nombre".
 * Every response this test fetches is searched, address and body, script data included.
 */
const confidentialTerms = (process.env.CONFIDENTIAL_TERMS ?? "")
  .split(",")
  .map((term) => term.trim().toLowerCase())
  .filter(Boolean);
const confidentialHits = new Set();
let responsesSearched = 0;
/**
 * The scripts and the stylesheets the pages load, searched too: a page drawn in the browser (the
 * home page and its cards) carries its texts in its scripts, and the words inside the scenes are
 * drawn by their stylesheets (`content: "…"`).
 */
const scriptsSeen = new Set();
// Every picture of every page fetched: srcset, sizes, width, height and alt (src/lib/html-images.ts).
const pictureProblems = new Set();
let picturesSeen = 0;
/** One address of the optimizer, taken from the srcset of the first picture found. */
let optimizerSample = "";

async function get(pathname, headers = {}) {
  const res = await fetch(new URL(pathname, base), { redirect: "manual", headers });
  const body = await res.text();
  responsesSearched += 1;
  if ((res.headers.get("content-type") ?? "").includes("text/html")) {
    picturesSeen += countImages(body);
    for (const problem of imageProblems(body)) pictureProblems.add(`${pathname} ${problem}`);
    for (const [, src] of body.matchAll(/<script[^>]*src="([^"]+)"/g)) if (src.startsWith("/_next/")) scriptsSeen.add(src);
    for (const [, href] of body.matchAll(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g)) if (href.startsWith("/")) scriptsSeen.add(href);
    if (!optimizerSample) {
      const candidate = body.match(/<img\b[^>]*\bsrcset="([^"]+)"/i)?.[1]?.split(",")[0]?.trim().split(/\s+/)[0] ?? "";
      if (candidate.startsWith("/_next/image?")) optimizerSample = decode(candidate);
    }
  }
  // The same text three ways: as served, with its HTML entities undone (O&#x27;Brien) and with its
  // URL escapes undone (otro%20nombre), so a name is found however the page happens to write it.
  const served = `${pathname}\n${res.headers.get("location") ?? ""}\n${body}`;
  let unescaped = served;
  try {
    unescaped = decodeURIComponent(served.replace(/%(?![0-9a-fA-F]{2})/g, "%25"));
  } catch {
    // a broken escape sequence: the text as served is searched anyway
  }
  const haystack = `${served}\n${decode(served)}\n${unescaped}`.toLowerCase();
  for (const term of confidentialTerms) if (haystack.includes(term)) confidentialHits.add(`${pathname} (term ${confidentialTerms.indexOf(term) + 1})`);
  return { res, body };
}

function robotsHeaderOk(res) {
  const value = (res.headers.get("x-robots-tag") ?? "").toLowerCase();
  return noindex ? value.includes("noindex") : !value.includes("noindex");
}

const ENTITIES = { "&amp;": "&", "&quot;": '"', "&#x27;": "'", "&#39;": "'", "&lt;": "<", "&gt;": ">" };
const decode = (text) => text.replace(/&(amp|quot|#x27|#39|lt|gt);/g, (entity) => ENTITIES[entity]);

/** Attributes of every <link> and <meta> tag of a document, lowercased names. */
function headTags(html) {
  const tags = [];
  for (const [, name, raw] of html.matchAll(/<(link|meta)\b([^>]*)>/gi)) {
    const attrs = {};
    for (const [, key, value] of raw.matchAll(/([a-zA-Z:-]+)="([^"]*)"/g)) attrs[key.toLowerCase()] = decode(value);
    tags.push({ name: name.toLowerCase(), attrs });
  }
  return tags;
}

const count = (html, re) => (html.match(re) ?? []).length;

/** What the visitor gets without JavaScript: the markup, without the data Next serializes in <script>. */
const rendered = (html) => decode(html.replace(/<script\b[\s\S]*?<\/script>/g, ""));

/** The breadcrumb navigation of a page, as HTML (empty when the page has none). */
function breadcrumbNav(html, label) {
  const start = html.indexOf(`<nav aria-label="${label}"`);
  return start === -1 ? "" : html.slice(start, html.indexOf("</nav>", start));
}

/**
 * Shape of a trail: "item" for a page and "sep" for a separator, in order. A well-formed trail
 * alternates them and starts and ends with a page: never two separators together, never one at
 * an end (found on the case pages: "Inicio / Portafolio / / Kardenum").
 */
function trailShape(navHtml) {
  return [...navHtml.matchAll(/<li\b([^>]*)>/g)].map((match) => (/aria-hidden="true"/.test(match[1]) ? "sep" : "item"));
}
const wellFormedTrail = (shape) => shape.length > 0 && shape.length % 2 === 1 && shape.every((kind, index) => kind === (index % 2 === 0 ? "item" : "sep"));

// ---------------------------------------------------------------------------------------------
// 1. Home: 200 in Spanish, no redirect (Railway healthcheck hits "/").
// ---------------------------------------------------------------------------------------------
const home = await get("/");
check("GET / -> 200", home.res.status === 200, `status ${home.res.status}`);
check("GET / has no Location header", !home.res.headers.has("location"));
check('GET / is <html lang="es">', /<html[^>]*\blang="es"/.test(home.body));
check(
  `GET / X-Robots-Tag ${noindex ? "has" : "lacks"} noindex`,
  robotsHeaderOk(home.res),
  home.res.headers.get("x-robots-tag") ?? "no header",
);

// A browser asking for English, or carrying a stale locale cookie, still gets the Spanish root.
const homeEn = await get("/", { "accept-language": "en-US,en;q=0.9" });
check("GET / (Accept-Language: en) -> 200 without redirect", homeEn.res.status === 200 && !homeEn.res.headers.has("location"), `status ${homeEn.res.status}`);
const homeCookie = await get("/", { cookie: "NEXT_LOCALE=en; kardenum_lang=en" });
check("GET / (language cookies set to en) -> 200 without redirect", homeCookie.res.status === 200 && !homeCookie.res.headers.has("location"), `status ${homeCookie.res.status}`);
check("GET / sets no cookie", !home.res.headers.has("set-cookie"), home.res.headers.get("set-cookie") ?? "");

// The Spanish prefix is not a second URL for the same page.
const esPrefixed = await get("/es");
check(
  "GET /es redirects permanently (308) to /",
  esPrefixed.res.status === 308 && new URL(esPrefixed.res.headers.get("location") ?? "x:", base).pathname === "/",
  `status ${esPrefixed.res.status} -> ${esPrefixed.res.headers.get("location")}`,
);
check(`GET /es redirect X-Robots-Tag ${noindex ? "has" : "lacks"} noindex`, robotsHeaderOk(esPrefixed.res));

// ---------------------------------------------------------------------------------------------
// 2. Every built page, in both languages: structure and technical SEO (seo-sitio.md §2).
//    A page behind a feature that is off is built but hidden: it answers at its address with
//    noindex even on the open site, it is not in the sitemap and no public page links to it.
// ---------------------------------------------------------------------------------------------
const seenTitles = new Set();
const seenDescriptions = new Set();
const hiddenPaths = new Set([
  ...hiddenPathnames().flatMap((pathname) => locales.map((locale) => localizedPath(pathname, locale))),
  // Entries of a hidden collection (portfolio cases while the portfolio is off).
  ...hiddenEntries().flatMap((entry) => Object.values(pathsOfEntry(entry))),
]);

for (const pathname of generatedPathnames(buildEnv)) {
  const alternates = languageAlternates(pathname);
  const hidden = !isListed(pathname);
  for (const locale of locales) {
    const path = localizedPath(pathname, locale);
    const label = `[${locale}] ${path}`;
    const page = path === "/" ? home : await get(path);
    const tags = headTags(page.body);
    const meta = getPageMeta(pathname);
    const link = (rel, extra = () => true) => tags.filter((t) => t.name === "link" && t.attrs.rel === rel && extra(t.attrs));
    const metaTag = (key, value) => tags.find((t) => t.name === "meta" && t.attrs[key] === value)?.attrs.content;

    check(`${label} -> 200 without redirect`, page.res.status === 200 && !page.res.headers.has("location"), `status ${page.res.status}`);
    check(`${label} is <html lang="${locale}">`, new RegExp(`<html[^>]*\\blang="${locale}"`).test(page.body));
    check(`${label} X-Robots-Tag ${noindex ? "has" : "lacks"} noindex`, robotsHeaderOk(page.res));

    const structure = {
      header: count(page.body, /<header[\s>]/g),
      main: count(page.body, /<main[\s>]/g),
      footer: count(page.body, /<footer[\s>]/g),
      h1: count(page.body, /<h1[\s>]/g),
    };
    check(`${label} has one header, main, footer and h1`, Object.values(structure).every((n) => n === 1), JSON.stringify(structure));

    const title = decode(page.body.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
    check(`${label} title is the page's own`, title === meta.title[locale], title);
    const description = metaTag("name", "description") ?? "";
    check(`${label} description is the page's own`, description === meta.description[locale], `${description.length} chars`);
    check(`${label} title and description are unique on the site`, !seenTitles.has(title) && !seenDescriptions.has(description));
    seenTitles.add(title);
    seenDescriptions.add(description);

    const robotsMeta = (metaTag("name", "robots") ?? "").toLowerCase();
    const pageNoindex = noindex || hidden;
    check(`${label} meta robots ${pageNoindex ? "has" : "lacks"} noindex${hidden ? " (hidden page)" : ""}`, robotsMeta.includes("noindex") === pageNoindex, robotsMeta || "no tag");
    if (!hidden) {
      const linksToHidden = [...rendered(page.body).matchAll(/<a\b[^>]*\bhref="([^"#?]*)/g)].map((match) => match[1]).filter((href) => hiddenPaths.has(href));
      check(`${label} links to no hidden page`, linksToHidden.length === 0, [...new Set(linksToHidden)].join(", "));
    }

    const canonicals = link("canonical");
    check(`${label} has exactly one canonical, pointing to itself`, canonicals.length === 1 && canonicals[0].attrs.href === alternates[locale], canonicals.map((c) => c.attrs.href).join(", ") || "none");

    const hreflang = Object.fromEntries(link("alternate", (a) => "hreflang" in a).map((t) => [t.attrs.hreflang, t.attrs.href]));
    check(
      `${label} hreflang es, en and x-default (English)`,
      Object.keys(hreflang).length === 3 && hreflang.es === alternates.es && hreflang.en === alternates.en && hreflang["x-default"] === alternates.en,
      JSON.stringify(hreflang),
    );

    // ES / EN and the language bar link to the same page at its final address (no /es prefix, no home page).
    // React writes the attribute as hrefLang: HTML attribute names are case-insensitive.
    const languageLinks = [...page.body.matchAll(/<a\b[^>]*\bhreflang="(es|en)"[^>]*>/gi)].map(([tag, language]) => ({
      language,
      href: decode(tag.match(/\bhref="([^"]*)"/)?.[1] ?? ""),
    }));
    const wrongLinks = languageLinks.filter((link) => link.href !== localizedPath(pathname, link.language));
    check(
      `${label} language links go to this page in each language, without redirect`,
      wrongLinks.length === 0 && locales.every((language) => languageLinks.some((link) => link.language === language)),
      wrongLinks.length > 0 ? wrongLinks.map((link) => `${link.language}: ${link.href}`).join(", ") : `${languageLinks.length} links`,
    );

    check(`${label} og:url is the canonical`, metaTag("property", "og:url") === alternates[locale], metaTag("property", "og:url") ?? "none");
    check(`${label} og:site_name and twitter card`, metaTag("property", "og:site_name") === siteConfig.name && metaTag("name", "twitter:card") === "summary_large_image");

    const imagePath = ogImagePath(pathname, locale);
    check(`${label} og:image is the page's social image`, metaTag("property", "og:image") === absoluteUrl(imagePath), metaTag("property", "og:image") ?? "none");
    // The image is requested from the server under test, not from the production origin.
    const image = await fetch(new URL(imagePath, base));
    const bytes = (await image.arrayBuffer()).byteLength;
    check(`${label} social image ${imagePath} -> 200 image/png`, image.status === 200 && image.headers.get("content-type") === "image/png" && bytes > 10_000, `status ${image.status}, ${bytes} bytes`);

    check(`${label} theme-color and manifest are declared`, Boolean(metaTag("name", "theme-color")) && link("manifest").length === 1);
  }
}

// ---------------------------------------------------------------------------------------------
// 2b. Every built entry of a collection (portfolio cases), in both languages: the same checks as
//     a page, with the entry's own slug in each language. An entry of a hidden collection answers
//     with noindex even on the open site, and no public page links to it.
// ---------------------------------------------------------------------------------------------
const guideById = new Map(guides.map(({ meta }) => [meta.id, meta]));
const entryMessages = Object.fromEntries(
  locales.map((locale) => [locale, JSON.parse(readFileSync(new URL(`../messages/${locale}.json`, import.meta.url), "utf8"))]),
);
for (const entry of generatedEntries(buildEnv)) {
  const paths = pathsOfEntry(entry);
  const alternates = alternatesOf(paths);
  const hidden = !isEntryListed(entry);
  const index = collectionTable[entry.collection].index;
  for (const locale of locales) {
    const path = paths[locale];
    const label = `[${locale}] ${path}`;
    const page = await get(path);
    const tags = headTags(page.body);
    const link = (rel, extra = () => true) => tags.filter((t) => t.name === "link" && t.attrs.rel === rel && extra(t.attrs));
    const metaTag = (key, value) => tags.find((t) => t.name === "meta" && t.attrs[key] === value)?.attrs.content;
    const html = rendered(page.body);

    check(`${label} -> 200 without redirect`, page.res.status === 200 && !page.res.headers.has("location"), `status ${page.res.status}`);
    check(`${label} is <html lang="${locale}">`, new RegExp(`<html[^>]*\\blang="${locale}"`).test(page.body));
    check(`${label} X-Robots-Tag ${noindex ? "has" : "lacks"} noindex`, robotsHeaderOk(page.res));
    const structure = {
      header: count(page.body, /<header[\s>]/g),
      main: count(page.body, /<main[\s>]/g),
      footer: count(page.body, /<footer[\s>]/g),
      h1: count(page.body, /<h1[\s>]/g),
    };
    check(`${label} has one header, main, footer and h1`, Object.values(structure).every((n) => n === 1), JSON.stringify(structure));

    const title = decode(page.body.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
    check(`${label} title is the entry's own`, title === entry.meta.title[locale], title);
    const description = metaTag("name", "description") ?? "";
    check(`${label} description is the entry's own`, description === entry.meta.description[locale], `${description.length} chars`);
    check(`${label} title and description are unique on the site`, !seenTitles.has(title) && !seenDescriptions.has(description));
    seenTitles.add(title);
    seenDescriptions.add(description);

    const robotsMeta = (metaTag("name", "robots") ?? "").toLowerCase();
    const pageNoindex = noindex || hidden;
    check(`${label} meta robots ${pageNoindex ? "has" : "lacks"} noindex${hidden ? " (hidden entry)" : ""}`, robotsMeta.includes("noindex") === pageNoindex, robotsMeta || "no tag");
    if (!hidden) {
      const linksToHidden = [...html.matchAll(/<a\b[^>]*\bhref="([^"#?]*)/g)].map((match) => match[1]).filter((href) => hiddenPaths.has(href));
      check(`${label} links to no hidden page`, linksToHidden.length === 0, [...new Set(linksToHidden)].join(", "));
    }

    const canonicals = link("canonical");
    check(`${label} has exactly one canonical, pointing to itself`, canonicals.length === 1 && canonicals[0].attrs.href === alternates[locale], canonicals.map((c) => c.attrs.href).join(", ") || "none");
    const hreflang = Object.fromEntries(link("alternate", (a) => "hreflang" in a).map((t) => [t.attrs.hreflang, t.attrs.href]));
    check(
      `${label} hreflang es, en and x-default (English), with the slug of each language`,
      Object.keys(hreflang).length === 3 && hreflang.es === alternates.es && hreflang.en === alternates.en && hreflang["x-default"] === alternates.en,
      JSON.stringify(hreflang),
    );
    const languageLinks = [...page.body.matchAll(/<a\b[^>]*\bhreflang="(es|en)"[^>]*>/gi)].map(([tag, language]) => ({
      language,
      href: decode(tag.match(/\bhref="([^"]*)"/)?.[1] ?? ""),
    }));
    const wrongLinks = languageLinks.filter((item) => item.href !== paths[item.language]);
    check(
      `${label} language links go to this entry in each language, without redirect`,
      wrongLinks.length === 0 && locales.every((language) => languageLinks.some((item) => item.language === language)),
      wrongLinks.length > 0 ? wrongLinks.map((item) => `${item.language}: ${item.href}`).join(", ") : `${languageLinks.length} links`,
    );
    check(`${label} og:url is the canonical`, metaTag("property", "og:url") === alternates[locale], metaTag("property", "og:url") ?? "none");
    check(`${label} og:image is the social image of its index`, metaTag("property", "og:image") === absoluteUrl(ogImagePath(index, locale)), metaTag("property", "og:image") ?? "none");

    // Visible trail (Home › index › entry) and its BreadcrumbList, saying the same.
    const scripts = [...page.body.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
    let graph = [];
    try {
      graph = scripts.flatMap((script) => JSON.parse(script)["@graph"] ?? []);
    } catch {
      check(`${label} JSON-LD parses`, false);
    }
    const items = graph.find((node) => node["@type"] === "BreadcrumbList")?.itemListElement ?? [];
    const expected = [
      ...breadcrumbTrail(index).map((crumb) => ({ name: getPageName(crumb)[locale], item: absoluteUrl(localizedPath(crumb, locale)) })),
      { name: entry.name[locale], item: absoluteUrl(path) },
    ];
    const navHtml = breadcrumbNav(html, entryMessages[locale].Sections.breadcrumb);
    const shape = trailShape(navHtml);
    check(`${label} breadcrumb: one separator between pages, none repeated or left at an end`, wellFormedTrail(shape), shape.join(" "));
    const visible = [...navHtml.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((match) => match[1].replace(/<[^>]+>/g, "").trim()).filter(Boolean);
    check(
      `${label} breadcrumb: visible trail and BreadcrumbList, both present and saying the same`,
      items.length === expected.length &&
        expected.every((crumb, position) => items[position]?.position === position + 1 && items[position]?.name === crumb.name && items[position]?.item === crumb.item) &&
        visible.length === expected.length &&
        expected.every((crumb, position) => visible[position] === crumb.name),
      `${items.map((item) => item.name).join(" > ")} | visible: ${visible.join(" > ")}`,
    );
    check(`${label} JSON-LD has no bracketed placeholders`, !scripts.some((script) => /"\[[^"]*\]"/.test(script)));
    if (entry.collection === "/portafolio/[slug]") {
      // seo-sitio.md §2.5: a case is a CreativeWork: name, year, creator -> the organization, image.
      const work = graph.find((node) => node["@type"] === "CreativeWork");
      check(
        `${label} CreativeWork: the case, made by the organization, with an image and a year only when it is known`,
        work?.name === entry.name[locale] &&
          work?.url === absoluteUrl(path) &&
          work?.description === entry.meta.description[locale] &&
          work?.creator?.["@id"] === absoluteUrl("/#organization") &&
          typeof work?.image === "string" &&
          work.image.startsWith(absoluteUrl("/og/")) &&
          (work.dateCreated === undefined || /^\d{4}$/.test(work.dateCreated)),
        work ? `${work.name} ${work.dateCreated ?? "(no year)"}` : "no CreativeWork node",
      );
    }
    const guide = guideById.get(entry.id);
    if (entry.collection === "/guias/[slug]" && guide) {
      // spec 006, RF-5: a guide is an Article, written and published by the organization.
      const article = graph.find((node) => node["@type"] === "Article");
      const organization = absoluteUrl("/#organization");
      check(
        `${label} Article: title, author and publisher (the organization), dates, image and the canonical`,
        article?.headline === guide.title[locale] &&
          article?.url === alternates[locale] &&
          article?.author?.["@id"] === organization &&
          article?.publisher?.["@id"] === organization &&
          article?.datePublished === guide.publishedAt &&
          article?.dateModified === guide.updatedAt &&
          article?.image === absoluteUrl(ogImagePath(index, locale)),
        article ? `${article.headline} ${article.datePublished} / ${article.dateModified}` : "no Article node",
      );
      const times = [...html.matchAll(/<time\b[^>]*\bdatetime="([^"]*)"/gi)].map((match) => match[1]);
      check(`${label} publication and update dates are visible in <time datetime>`, times.includes(guide.publishedAt) && times.includes(guide.updatedAt), times.join(", ") || "no <time>");
      // The body comes from MDX: no inline style (content policy) and no obsolete align attribute.
      const articleHtml = page.body.match(/<article\b[\s\S]*?<\/article>/)?.[0] ?? "";
      const inline = (articleHtml.match(/\s(style|align)="/g) ?? []).length;
      check(`${label} the article carries no style or align attributes`, articleHtml !== "" && inline === 0, articleHtml === "" ? "no <article>" : `${inline} found`);
    }
  }
}

// ---------------------------------------------------------------------------------------------
// 3. Structured data on the home page: Organization and WebSite, without placeholders.
// ---------------------------------------------------------------------------------------------
for (const locale of locales) {
  const page = locale === "es" ? home : await get(localizedPath("/", locale));
  const scripts = [...page.body.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  let graph = [];
  let valid = scripts.length === 1;
  try {
    graph = JSON.parse(scripts[0] ?? "")["@graph"] ?? [];
  } catch {
    valid = false;
  }
  const byType = Object.fromEntries(graph.map((node) => [node["@type"], node]));
  check(`[${locale}] JSON-LD is one valid document with Organization and WebSite`, valid && Boolean(byType.Organization) && Boolean(byType.WebSite), `types: ${Object.keys(byType).join(", ") || "none"}`);
  check(`[${locale}] Organization: name, url and fixed logo URL`, byType.Organization?.name === siteConfig.name && byType.Organization?.url === absoluteUrl("/") && byType.Organization?.logo === absoluteUrl("/logo.png"));
  check(
    `[${locale}] WebSite: one node for both languages`,
    byType.WebSite?.name === siteConfig.name && byType.WebSite?.["@id"] === absoluteUrl("/#website") && locales.every((language) => byType.WebSite?.inLanguage?.includes(language)),
  );
  check(`[${locale}] JSON-LD has no bracketed placeholders`, !/"\[[^"]*\]"/.test(scripts[0] ?? ""));

  // The content is in the server HTML: nothing a visitor or a crawler reads depends on JavaScript.
  const html = decode(page.body);
  // The six lines, each one with its screen (spec 014, RF-52): its title, its sentence and its chips are text of the page.
  const missingLines = serviceLines.filter((line) => !html.includes(homeLines[line.id].title[locale]) || !html.includes(homeLines[line.id].text[locale]) || homeLines[line.id].chips.some((chip) => !html.includes(chip.label[locale])));
  check(`[${locale}] the six lines of the home page are in the HTML, with their sentences and their chips`, missingLines.length === 0, missingLines.map((line) => line.id).join(", "));
  // The document of the home page fits in the first TCP flight (spec 012, decision 20; spec 014,
  // RF-8): 14,600 bytes with the response headers, which take about 1,040. Over that, Lighthouse
  // counts one more round trip (150 ms of simulated LCP) and the performance of the open build
  // falls under its minimum. Measured the same way on any server: the body as written, gzip at the default level.
  const documentBytes = gzipSync(Buffer.from(page.body)).length;
  check(`[${locale}] the document of the home page fits in the first TCP flight (${documentBytes} of 13560 bytes, gzip)`, documentBytes <= 13560, documentBytes <= 13560 ? "" : `${documentBytes - 13560} bytes over`);
  // Four of the general questions are on the home page, with their answers (spec 014, RF-55); the other three, only on the questions page.
  const shownFaqs = homeFaqs.filter((faq) => html.includes(faq.question[locale]));
  check(`[${locale}] the home page carries its four questions, with their answers`, shownFaqs.map((faq) => faq.id).sort().join() === [...homeFaqIds].sort().join() && shownFaqs.every((faq) => html.includes(faq.answer[locale])), shownFaqs.map((faq) => faq.id).join(", "));
  // What the studio is and its eight services are text of the page too (RF-53).
  const missingServices = homeServices.filter((service) => !html.includes(service.title[locale]) || !html.includes(service.text[locale]));
  check(`[${locale}] the eight services of the home page are in the HTML`, missingServices.length === 0, missingServices.map((service) => service.title.es).join(", "));
  // The scenes of the lines and the pause control arrive in the server HTML, with no inline style.
  const scenes = new Set([...html.matchAll(/data-scene="([a-z]+)"/g)].map((match) => match[1]));
  check(`[${locale}] the scenes of the six lines are in the HTML`, serviceLines.every((line) => scenes.has(line.id)), [...scenes].join(", "));
  check(`[${locale}] the page has its pause control and no inline style`, html.includes('class="motion-toggle') && !/\sstyle="/.test(page.body) && !/<style[\s>]/.test(page.body));
}
const logo = await fetch(new URL("/logo.png", base));
check("GET /logo.png -> 200 image/png", logo.status === 200 && logo.headers.get("content-type") === "image/png", `status ${logo.status}`);
const manifest = await get("/manifest.webmanifest");
let manifestName = "";
try {
  manifestName = JSON.parse(manifest.body).name;
} catch {
  // reported by the check below
}
check("GET /manifest.webmanifest -> 200 with the site name", manifest.res.status === 200 && manifestName === siteConfig.name, `status ${manifest.res.status}`);

// ---------------------------------------------------------------------------------------------
// 3b. Inner pages: breadcrumbs and Service data, trademark notices, translated addresses.
// ---------------------------------------------------------------------------------------------
const messages = Object.fromEntries(
  locales.map((locale) => [locale, JSON.parse(readFileSync(new URL(`../messages/${locale}.json`, import.meta.url), "utf8"))]),
);
const lineByPathname = new Map(serviceLines.map((line) => [line.pathname, line]));
const subpageByPathname = new Map(Object.values(subpages).map((page) => [page.pathname, page]));

for (const pathname of generatedPathnames(buildEnv).filter((candidate) => candidate !== "/")) {
  for (const locale of locales) {
    const path = localizedPath(pathname, locale);
    const label = `[${locale}] ${path}`;
    const page = await get(path);
    const html = rendered(page.body);
    const scripts = [...page.body.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
    let graph = [];
    try {
      graph = scripts.flatMap((script) => JSON.parse(script)["@graph"] ?? []);
    } catch {
      check(`${label} JSON-LD parses`, false);
    }
    const breadcrumb = graph.find((node) => node["@type"] === "BreadcrumbList");

    // The visible trail and its structured data go together: both or neither, and the same pages.
    const trail = breadcrumbTrail(pathname);
    const visibleTrail = html.includes(`<nav aria-label="${messages[locale].Sections.breadcrumb}"`);
    const shape = trailShape(breadcrumbNav(html, messages[locale].Sections.breadcrumb));
    check(`${label} breadcrumb: one separator between pages, none repeated or left at an end`, wellFormedTrail(shape), shape.join(" "));
    const items = breadcrumb?.itemListElement ?? [];
    check(
      `${label} breadcrumb: visible trail and BreadcrumbList, both present and saying the same`,
      visibleTrail &&
        Boolean(breadcrumb) &&
        (items.length === trail.length &&
            trail.every((crumb, index) => items[index]?.position === index + 1 && items[index]?.item === absoluteUrl(localizedPath(crumb, locale)) && items[index]?.name === getPageName(crumb)[locale])),
      breadcrumb ? items.map((item) => item.name).join(" > ") : "no breadcrumb",
    );

    const line = lineByPathname.get(pathname);
    if (line) {
      const service = graph.find((node) => node["@type"] === "Service");
      check(
        `${label} Service: name, url and description of the line`,
        service?.name === line.name[locale] && service?.url === absoluteUrl(path) && service?.description === getPageMeta(pathname).description[locale],
        service ? service.name : "no Service node",
      );
    }
    const subpage = subpageByPathname.get(pathname);
    if (subpage) {
      const service = graph.find((node) => node["@type"] === "Service");
      const h1 = decode((page.body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? "").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
      const title = [...subpage.hero.titleLines[locale], subpage.hero.titleAccent[locale]].join(" ");
      check(`${label} h1 is the title of the service`, h1 === title, h1);
      check(
        `${label} Service: named as the h1, with its url and description`,
        service?.name === title.replace(/\.$/, "") && service?.url === absoluteUrl(path) && service?.description === getPageMeta(pathname).description[locale],
        service ? service.name : "no Service node",
      );
    }
    check(`${label} JSON-LD has no bracketed placeholders`, !scripts.some((script) => /"\[[^"]*\]"/.test(script)));

    // The other language's slug under this language's prefix is not a second URL for the page.
    const foreign = locale === "en" ? `/en${pathname}` : routeTable[pathname].en;
    if (foreign !== path) {
      const redirected = await get(foreign);
      check(
        `GET ${foreign} redirects permanently (308) to ${path}`,
        redirected.res.status === 308 && new URL(redirected.res.headers.get("location") ?? "x:", base).pathname === path,
        `status ${redirected.res.status} -> ${redirected.res.headers.get("location")}`,
      );
    }
  }
}

// ---------------------------------------------------------------------------------------------
// 3c. Trademark notices by line and the written e-mail (docs/specs/008): every generated page
//     and entry, in both languages (the 404 follows in section 5). A page about Minecraft carries
//     the Minecraft notice in its footer and writes the contact e-mail out in its closing; on any
//     other page the notice is nowhere. The same for Discord and its notice.
//     What a page is about is read here from the content itself (the line of a line page, of a
//     sub-page, of a guide; the lines of a case), not from the function the footer uses.
// ---------------------------------------------------------------------------------------------
const textOf = (html) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
const writtenEmail = getWrittenEmail().text;
const caseById = new Map(portfolioCases.map((item) => [item.id, item]));
let minecraftPagesSeen = 0;

function checkNotices(label, body, locale, lines) {
  const html = rendered(body);
  const footer = textOf(html.match(/<footer\b[\s\S]*<\/footer>/)?.[0] ?? "");
  for (const notice of noticeLines) {
    const text = messages[locale].Footer[`${notice}Notice`];
    if (lines.includes(notice)) check(`${label} is about ${notice}: its footer carries the ${notice} notice`, footer.includes(text));
    else check(`${label} is not about ${notice}: the ${notice} notice is not on the page`, !textOf(html).includes(text));
  }
  if (lines.includes("minecraft")) {
    minecraftPagesSeen += 1;
    const closing = html.match(new RegExp(`<section id="${messages[locale].ContactCta.id}"[\\s\\S]*?</section>`))?.[0] ?? "";
    check(`${label} is about minecraft: its closing writes the contact e-mail out`, textOf(closing).includes(writtenEmail), closing ? `"${writtenEmail}" is not in the closing` : "no closing");
  }
}

for (const pathname of generatedPathnames(buildEnv)) {
  const line = lineByPathname.get(pathname)?.id ?? subpageByPathname.get(pathname)?.line;
  for (const locale of locales) {
    const path = localizedPath(pathname, locale);
    checkNotices(`[${locale}] ${path}`, (await get(path)).body, locale, line ? [line] : []);
  }
}
for (const entry of generatedEntries(buildEnv)) {
  const guideLine = entry.collection === "/guias/[slug]" ? guideById.get(entry.id)?.line : undefined;
  const lines = guideLine ? [guideLine] : (caseById.get(entry.id)?.lines ?? []);
  for (const locale of locales) {
    const path = pathsOfEntry(entry)[locale];
    checkNotices(`[${locale}] ${path}`, (await get(path)).body, locale, lines);
  }
}
// The page of the Minecraft line is always generated: both languages, at least.
check("pages about Minecraft were found and checked", minecraftPagesSeen >= locales.length, `${minecraftPagesSeen} pages`);

// ---------------------------------------------------------------------------------------------
// 3d. Questions page and the links to it (docs/specs/012, RF-40 to RF-43). Every question of the
//     site is on /preguntas-frecuentes, question and answer in the server HTML, folded or not.
//     The pages of the lines no longer carry theirs. Every generated page links to the questions
//     page from its footer and from its closing band; on the page of a line or of one of its
//     services, the closing band leads to the group of that line.
// ---------------------------------------------------------------------------------------------
const FAQ_PATHNAME = "/preguntas-frecuentes";
for (const locale of locales) {
  const faqPath = localizedPath(FAQ_PATHNAME, locale);
  const faqPage = await get(faqPath);
  const faqHtml = rendered(faqPage.body);
  // The longest document of the site fits in the first TCP flight too (spec 013, RF-42), measured
  // as the one of the home page: the body as written, gzip at the default level, 13,560 bytes.
  const faqBytes = gzipSync(Buffer.from(faqPage.body)).length;
  check(`[${locale}] the document of ${faqPath} fits in the first TCP flight (${faqBytes} of 13560 bytes, gzip)`, faqBytes <= 13560, faqBytes <= 13560 ? "" : `${faqBytes - 13560} bytes over`);
  const all = faqGroups.flatMap((group) => group.items);
  const missing = all.filter((faq) => !faqHtml.includes(faq.question[locale]) || !faqHtml.includes(faq.answer[locale]));
  check(`[${locale}] ${faqPath} has every question and answer of the site (${all.length})`, all.length >= 20 && missing.length === 0, missing.map((faq) => faq.id).join(", "));
  check(`[${locale}] ${faqPath} has ${all.length} folded answers, one of them open`, (faqHtml.match(/<details\b/g) ?? []).length === all.length && (faqHtml.match(/<details\b[^>]*\bopen\b/g) ?? []).length === 1);
  const anchors = serviceLines.map((line) => faqAnchor(line, locale));
  check(`[${locale}] ${faqPath} has one group per line, with its anchor`, anchors.every((anchor) => faqHtml.includes(`<section id="${anchor}"`)), anchors.join(", "));
  // Read on the home page: on the questions page itself the header names it in the language links.
  const homeHeader = rendered((await get(localizedPath("/", locale))).body).match(/<header\b[\s\S]*?<\/header>/)?.[0] ?? "";
  check(`[${locale}] ${faqPath} is not in the menu`, homeHeader !== "" && !homeHeader.includes(`href="${faqPath}"`));

  for (const pathname of generatedPathnames(buildEnv)) {
    const path = localizedPath(pathname, locale);
    const html = rendered((await get(path)).body);
    const footer = html.match(/<footer\b[\s\S]*<\/footer>/)?.[0] ?? "";
    check(`[${locale}] ${path} links to the questions page from its footer`, footer.includes(`href="${faqPath}"`));
    // The content policy blocks inline styles: one that slipped in would simply not apply (spec 012, RF-1).
    check(`[${locale}] ${path} is served without inline styles`, !/\sstyle="/.test(html) && !/<style[\s>]/.test(html));
    // The page of a line shows the scene of that line, and the services index all of them (RF-50, RF-51).
    const scenesOnPage = new Set([...html.matchAll(/data-scene="([a-z]+)"/g)].map((match) => match[1]));
    // The same for the page of a service inside a line (RF-52).
    const sceneLine = lineByPathname.get(pathname)?.id ?? subpageByPathname.get(pathname)?.line;
    if (sceneLine) check(`[${locale}] ${path} carries the scene of its line`, scenesOnPage.size === 1 && scenesOnPage.has(sceneLine), [...scenesOnPage].join(", "));
    if (pathname === "/servicios") check(`[${locale}] ${path} carries the scenes of the lines`, serviceLines.every((candidate) => scenesOnPage.has(candidate.id)), [...scenesOnPage].join(", "));
    if (scenesOnPage.size > 0) check(`[${locale}] ${path} has scenes, so it has the control that pauses them`, (html.match(/class="motion-toggle[ "]/g) ?? []).length === 1);
    // The line a page belongs to: its own, or the one of a sub-page (which keeps its own questions).
    const line = lineByPathname.get(pathname) ?? serviceLines.find((candidate) => candidate.id === subpageByPathname.get(pathname)?.line);
    if (lineByPathname.has(pathname) && line) {
      const own = faqGroups.find((group) => group.line?.id === line.id)?.items ?? [];
      const shown = own.filter((faq) => html.includes(faq.question[locale]));
      check(`[${locale}] ${path} no longer carries the questions of its line`, own.length > 0 && shown.length === 0, shown.map((faq) => faq.id).join(", "));
    }
    const closing = html.match(new RegExp(`<section id="${messages[locale].ContactCta.id}"[\\s\\S]*?</section>`))?.[0];
    if (closing === undefined) continue; // Contact has its own form instead of the closing band.
    const target = pathname === FAQ_PATHNAME ? null : `${faqPath}${line ? `#${faqAnchor(line, locale)}` : ""}`;
    const linked = [...closing.matchAll(/<a\b[^>]*data-faq-link[^>]*>/g)].map((tag) => tag[0].match(/href="([^"]*)"/)?.[1]);
    check(`[${locale}] ${path} closing band ${target ? `leads to ${target}` : "does not link to its own page"}`, target ? linked.length === 1 && linked[0] === target : linked.length === 0, linked.join(", "));
  }
}

for (const { source, destination, permanent } of shortLinkRedirects()) {
  const short = await get(source);
  const location = short.res.headers.get("location") ?? "";
  // To a page of the site (permanent) or to an address outside it, such as the Discord invitation (temporary).
  const arrives = destination.startsWith("/") ? new URL(location || "x:", base).pathname === destination : location === destination;
  const status = permanent ? 308 : 307;
  check(`GET ${source} redirects (${status}) to ${destination}`, short.res.status === status && arrives, `status ${short.res.status} -> ${location}`);
}
if (siteConfig.contact.discordInvite.status === "pending") {
  const discord = await get("/discord");
  check("GET /discord -> 404 until the invitation exists (it never redirects to an invented address)", discord.res.status === 404, `status ${discord.res.status}`);
}

// The quote form is in the server HTML with its five fields and says, literally, that it stores nothing.
for (const locale of locales) {
  const contact = await get(localizedPath("/contacto", locale));
  const html = rendered(contact.body);
  const text = messages[locale].ContactPage;
  const fields = [text.fieldLine, text.fieldType, text.fieldIdea, text.fieldDeadline, text.fieldName];
  check(`[${locale}] quote form: five labelled fields in the HTML`, count(contact.body, /<label[\s>]/g) === 5 && fields.every((field) => html.includes(field)), `${count(contact.body, /<label[\s>]/g)} labels`);
  check(`[${locale}] quote form says it does not store the data`, html.includes(text.submitNote));
  // Before its script runs, the browser could send the form by itself: nothing to send, and no way to send it.
  const formHtml = contact.body.match(/<form\b[\s\S]*?<\/form>/)?.[0] ?? "";
  const namedFields = [...formHtml.matchAll(/<(?:input|select|textarea)\b[^>]*\sname="([^"]*)"/gi)].map((match) => match[1]);
  const isOff = (tag) => /\sdisabled(=""|[\s>/])/i.test(tag);
  const controls = [...formHtml.matchAll(/<(?:input|select|textarea)\b[^>]*>/gi)].map((match) => match[0]);
  const submitButton = formHtml.match(/<button\b[^>]*type="submit"[^>]*>/i)?.[0] ?? "";
  check(
    `[${locale}] quote form cannot be sent by the browser alone (no field names, send button off)`,
    formHtml !== "" && namedFields.length === 0 && isOff(submitButton),
    namedFields.length > 0 ? `named fields: ${namedFields.join(", ")}` : submitButton || "no form",
  );
  // The fields wait for the script too: what is typed before it runs would be erased, and without it the form says why it is off.
  check(
    `[${locale}] quote form fields are off until the script runs, with a note for no JavaScript`,
    controls.length === 5 && controls.every(isOff) && /<noscript>[\s\S]*<\/noscript>/.test(formHtml) && decode(formHtml).includes(text.noScript),
    `${controls.filter(isOff).length} of ${controls.length} fields off`,
  );
  check(`[${locale}] contact page links to no invented WhatsApp number`, siteConfig.contact.whatsapp.status === "ready" || !contact.body.includes("wa.me/"));
}

// ---------------------------------------------------------------------------------------------
// 4. robots.txt and sitemap follow the indexing guard.
// ---------------------------------------------------------------------------------------------
const robots = await get("/robots.txt");
check("GET /robots.txt -> 200", robots.res.status === 200, `status ${robots.res.status}`);
const robotsOneLine = robots.body.trim().replace(/\n/g, " | ");
const sitemap = await get("/sitemap.xml");
if (noindex) {
  check("robots.txt disallows everything", /^Disallow:\s*\/\s*$/im.test(robots.body), robotsOneLine);
  check("robots.txt does not announce a sitemap", !/^Sitemap:/im.test(robots.body), robotsOneLine);
  check("GET /sitemap.xml -> 404 while not indexable", sitemap.res.status === 404, `status ${sitemap.res.status}`);
} else {
  check("robots.txt does not disallow everything", !/^Disallow:\s*\/\s*$/im.test(robots.body), robotsOneLine);
  check("robots.txt points to the sitemap", robots.body.includes(`Sitemap: ${absoluteUrl("/sitemap.xml")}`), robotsOneLine);
  check("GET /sitemap.xml -> 200 XML", sitemap.res.status === 200 && (sitemap.res.headers.get("content-type") ?? "").includes("xml"), `status ${sitemap.res.status}`);
  const locs = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => decode(m[1]));
  const expected = [
    ...publicPathnames().flatMap((pathname) => locales.map((locale) => absoluteUrl(localizedPath(pathname, locale)))),
    ...publicEntries().flatMap((entry) => Object.values(pathsOfEntry(entry)).map((path) => absoluteUrl(path))),
  ];
  check("sitemap lists exactly the public pages and entries in both languages", locs.length === expected.length && expected.every((url) => locs.includes(url)), `${locs.length} urls`);
  const xDefault = count(sitemap.body, /hreflang="x-default"/g);
  check("sitemap entries carry es, en and x-default alternatives", xDefault === expected.length && count(sitemap.body, /hreflang="es"/g) === expected.length, `${xDefault} x-default links`);
}
check(`robots.txt X-Robots-Tag ${noindex ? "has" : "lacks"} noindex`, robotsHeaderOk(robots.res));

// ---------------------------------------------------------------------------------------------
// 5. Unknown routes: real 404 status AND the brand 404 page in the server HTML
//    (not Next's empty "__next_error__" shell that only renders with JavaScript).
// ---------------------------------------------------------------------------------------------
const notFoundText = messages.es.NotFound;
const brand404 = (body) => {
  const html = rendered(body);
  return (
    !body.includes("__next_error__") &&
    [/<header[\s>]/g, /<main[\s>]/g, /<footer[\s>]/g, /<h1[\s>]/g].every((landmark) => count(html, landmark) === 1) &&
    [notFoundText.label, notFoundText.titleLine, notFoundText.titleAccent, notFoundText.home].every((text) => html.includes(text)) &&
    // A way out in each language.
    /<a\b[^>]*\bhref="\/"/.test(html) &&
    /<a\b[^>]*\bhref="\/en"/.test(html)
  );
};
// Every link of the 404 page leads to a page that exists.
const notFoundPage = await get("/ruta-que-no-existe-smoke");
// The 404 is about no line: no trademark notice in it (spec 008, RF-2).
checkNotices("[404] /ruta-que-no-existe-smoke", notFoundPage.body, "es", []);
const notFoundLinks = [...new Set([...rendered(notFoundPage.body).matchAll(/<a\b[^>]*\bhref="(\/[^"#]*)"/g)].map((match) => match[1]))];
const deadLinks = [];
for (const link of notFoundLinks) {
  const target = await get(link);
  if (target.res.status !== 200) deadLinks.push(`${link} -> ${target.res.status}`);
}
check("the 404 page links only to pages that exist", notFoundLinks.length >= 2 && deadLinks.length === 0, deadLinks.join(", ") || `${notFoundLinks.length} links`);
// A slug that does not exist in a collection, and the slug of one language under the other
// prefix (skipped for an entry whose slug is the same in both languages: it is the same page).
const unknownSlug = { es: "no-existe-smoke", en: "no-existe-smoke" };
const entryProbes = [
  ...collectionPathnames.flatMap((collection) => locales.map((locale) => entryPath(collection, unknownSlug, locale))),
  ...generatedEntries(buildEnv)
    .filter((entry) => entry.slug.es !== entry.slug.en)
    .flatMap((entry) => locales.map((locale) => entryPath(entry.collection, { es: entry.slug.en, en: entry.slug.es }, locale))),
];
for (const pathname of ["/ruta-que-no-existe-smoke", "/en/ruta-que-no-existe-smoke", "/en/a/b", "/de", "/no-existe-smoke.txt", "/og/es/no-existe.png", ...entryProbes]) {
  const missing = await get(pathname);
  check(`GET ${pathname} -> 404 with the brand page in HTML`, missing.res.status === 404 && brand404(missing.body), `status ${missing.res.status}`);
  if (pathname === "/ruta-que-no-existe-smoke") {
    check(`unknown route X-Robots-Tag ${noindex ? "has" : "lacks"} noindex`, robotsHeaderOk(missing.res));
  }
}

// Other spellings of an address that a server could take for the same page: its last letter
// percent-encoded, the same escape encoded again, capitals and a trailing slash.
function otherSpellings(pathname) {
  const last = pathname.slice(-1);
  const escape = `%${last.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0")}`;
  const head = pathname.slice(0, -1);
  return [
    ["encoded letter", `${head}${escape}`],
    ["double encoding", `${head}%25${escape.slice(1)}`],
    ["upper case", pathname.toUpperCase()],
    ["trailing slash", `${pathname}/`],
  ];
}

// The answer at the end of the redirects of an address (on this site only), and how many there were.
async function settle(pathname, headers = {}) {
  let answer = await get(pathname, headers);
  let hops = 0;
  while (hops < 5 && answer.res.status >= 300 && answer.res.status < 400 && answer.res.headers.has("location")) {
    const next = new URL(answer.res.headers.get("location") ?? "", new URL(pathname, base));
    if (next.origin !== new URL(base).origin) break;
    answer = await get(`${next.pathname}${next.search}`, headers);
    hops += 1;
  }
  return { ...answer, hops };
}

// Pages and entries hidden behind a feature that is off, on the open site: not generated, so their
// addresses (in both languages) are the brand 404 with the headers of every response.
const skippedPaths = [
  ...skippedPathnames(buildEnv).flatMap((pathname) => locales.map((locale) => localizedPath(pathname, locale))),
  ...skippedEntries(buildEnv).flatMap((entry) => Object.values(pathsOfEntry(entry))),
];
for (const pathname of skippedPaths) {
  const missing = await get(pathname);
  check(
    `GET ${pathname} -> 404 with the brand page and its headers (hidden, open site)`,
    missing.res.status === 404 && brand404(missing.body) && missing.res.headers.has("content-security-policy") && missing.res.headers.has("strict-transport-security"),
    `status ${missing.res.status}`,
  );
  // Its RSC data (what a client-side navigation asks for) is refused the same way. If Next first
  // redirects to add its cache-busting parameter, the final answer is the one that counts.
  let data = await get(pathname, { RSC: "1" });
  if (data.res.status >= 300 && data.res.status < 400 && data.res.headers.has("location")) {
    const next = new URL(data.res.headers.get("location") ?? "", base);
    data = await get(`${next.pathname}${next.search}`, { RSC: "1" });
  }
  check(`GET ${pathname} (RSC: 1) -> 404 (hidden, open site)`, data.res.status === 404, `status ${data.res.status}`);

  // The same address spelled another way is the same hidden page: none of its spellings answers,
  // as a document or as RSC data. Redirects are followed: the answer at the end is the one that counts.
  for (const [spelling, variant] of otherSpellings(pathname)) {
    const page = await settle(variant);
    check(
      `GET ${variant} -> 404 with the brand page (hidden, open site; ${spelling})`,
      page.res.status === 404 && brand404(page.body),
      `status ${page.res.status} after ${page.hops} redirect(s)`,
    );
    const rsc = await settle(variant, { RSC: "1" });
    check(`GET ${variant} (RSC: 1) -> 404 (hidden, open site; ${spelling})`, rsc.res.status === 404, `status ${rsc.res.status} after ${rsc.hops} redirect(s)`);
  }
}
// The social images of hidden pages are not made on the open site either.
for (const pathname of skippedPathnames(buildEnv)) {
  for (const locale of locales) {
    const image = await fetch(new URL(ogImagePath(pathname, locale), base));
    check(`GET ${ogImagePath(pathname, locale)} -> 404 (hidden, open site)`, image.status === 404, `status ${image.status}`);
  }
}
if (noindex) check("a closed site generates every page it has, hidden ones included", skippedPaths.length === 0, skippedPaths.join(", "));

// ---------------------------------------------------------------------------------------------
// 6. A static asset referenced by the home page is served (standalone copy worked) with the header.
// ---------------------------------------------------------------------------------------------
const assetPath = home.body.match(/\/_next\/static\/[^"'\s)]+/)?.[0];
check("home references a /_next/static asset", Boolean(assetPath));
if (assetPath) {
  const asset = await get(assetPath);
  check(`GET ${assetPath} -> 200`, asset.res.status === 200, `status ${asset.res.status}`);
  check(`static asset X-Robots-Tag ${noindex ? "has" : "lacks"} noindex`, robotsHeaderOk(asset.res));
}

// ---------------------------------------------------------------------------------------------
// 7. Security headers on every kind of response, whatever the indexing state (seo-sitio.md §2.7).
// ---------------------------------------------------------------------------------------------
// The analytics script is loaded only when the server was built with both of its variables; the
// content policy must then allow that origin, and no other origin otherwise. Read from the page
// itself, so this works whatever the variables of the shell running the test.
const analyticsTag = home.body.match(/<script\b[^>]*\bdata-website-id="([^"]*)"[^>]*>/);
const analyticsSrc = analyticsTag?.[0].match(/\bsrc="([^"]*)"/)?.[1];
const expectedHeaders = securityHeaders({
  NODE_ENV: "production",
  ...(analyticsTag && analyticsSrc ? { UMAMI_SRC: decode(analyticsSrc), UMAMI_WEBSITE_ID: analyticsTag[1] } : {}),
});
check(`analytics: ${analyticsTag ? `loads ${analyticsSrc}` : "not configured, nothing is loaded"}`, !analyticsTag || Boolean(analyticsSrc?.startsWith("https://")));
const responses = [
  ["page /", home.res],
  ["page /en/services/minecraft", (await get("/en/services/minecraft")).res],
  ["404", notFoundPage.res],
  ["redirect /es", esPrefixed.res],
  ...(await Promise.all(shortLinkRedirects().map(async ({ source }) => [`short link ${source}`, (await get(source)).res]))),
  ["robots.txt", robots.res],
  ["social image", await fetch(new URL(ogImagePath("/", "es"), base))],
  ...(assetPath ? [["static asset", (await get(assetPath)).res]] : []),
];
for (const [label, res] of responses) {
  const wrong = expectedHeaders.filter((header) => res.headers.get(header.key) !== header.value).map((header) => `${header.key}: ${res.headers.get(header.key) ?? "missing"}`);
  check(`${label}: security headers (${expectedHeaders.length})`, wrong.length === 0, wrong.join(" | "));
  check(`${label}: does not say what it is built with`, !res.headers.has("x-powered-by"), res.headers.get("x-powered-by") ?? "");
}

check(
  `every picture has srcset, sizes, width, height and alt, and is lazy unless it is the main one (${picturesSeen} pictures in the pages fetched)`,
  pictureProblems.size === 0,
  [...pictureProblems].slice(0, 6).join(" | "),
);

// The optimizer must really convert. When its image library fails to load, Next hands back the
// original file with a 200 and says nothing (seen on 2026-11-15 in the standalone build).
if (optimizerSample) {
  const converted = await fetch(new URL(optimizerSample, base), { headers: { Accept: "image/avif,image/webp,*/*" } });
  const bytes = (await converted.arrayBuffer()).byteLength;
  const type = converted.headers.get("content-type") ?? "";
  check("the image optimizer converts a picture of the site to AVIF for a browser that accepts it", converted.status === 200 && type === "image/avif" && bytes > 0, `status ${converted.status}, ${type}, ${bytes} bytes`);
} else {
  console.log("INFO  image optimizer: no picture on the site yet, so its conversion could not be exercised");
}

// The image optimizer only makes the widths of next.config.ts (deviceSizes and imageSizes): any
// other width is refused before a file is read. With a picture on the site its own address is
// used, so the 400 can only come from the width.
{
  const sample = optimizerSample ? new URL(optimizerSample, base) : new URL("/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fno-existe.webp&w=640&q=75", base);
  sample.searchParams.set("w", "999");
  const answer = await get(`${sample.pathname}${sample.search}`);
  check(
    "the image optimizer refuses a width outside its list (999 px)",
    answer.res.status === 400 && /width/i.test(answer.body),
    `status ${answer.res.status}: ${answer.body.slice(0, 80)}`,
  );
}

// The image optimizer only serves the site's own imported images, at the one quality the site uses.
for (const [what, query] of [
  ["a file of the site that is not an imported image", "url=%2Ffavicon.ico&w=640&q=75"],
  ["an address outside the site", "url=https%3A%2F%2Fexample.com%2Fa.png&w=640&q=75"],
  ["an address outside the site, without its scheme", "url=%2F%2Fexample.com%2Fa.png&w=640&q=75"],
]) {
  const answer = await get(`/_next/image?${query}`);
  check(`the image optimizer refuses ${what}`, answer.res.status === 400, `status ${answer.res.status}`);
}

// The terms themselves are never printed: this output ends up in logs and evidence files.
if (confidentialTerms.length > 0) {
  // What a page draws in the browser arrives in its scripts, and the words of its scenes in its stylesheets, not in
  // its HTML: the same search, on each of those files once.
  for (const src of scriptsSeen) {
    const script = (await (await fetch(new URL(src, base))).text()).toLowerCase();
    responsesSearched += 1;
    for (const term of confidentialTerms) if (script.includes(term)) confidentialHits.add(`${src.split("/").pop()} (term ${confidentialTerms.indexOf(term) + 1})`);
  }
  check(
    `none of the ${confidentialTerms.length} confidential terms is served (${responsesSearched} responses searched)`,
    confidentialHits.size === 0,
    [...confidentialHits].slice(0, 8).join(", "),
  );
} else {
  // With a reserved or a private case in the repo the list stops being optional: without it this
  // test cannot say that the name stayed out, so it says so by failing.
  const guarded = portfolioCases.filter((item) => item.visibilidad !== "publico").length;
  if (guarded > 0) {
    check(`CONFIDENTIAL_TERMS is set: the portfolio has ${guarded} reserved or private cases whose names must not be served`, false, "run the smoke test with the list of names");
  } else {
    console.log("INFO  confidential terms: none configured (CONFIDENTIAL_TERMS), and no case is reserved or private");
  }
}

console.log(`\nSite origin expected in canonical, hreflang, sitemap and JSON-LD: ${getSiteUrl()}`);
console.log(
  failures === 0
    ? `OK: all ${passes} checks passed (${expectMode}) on ${base.origin}`
    : `${failures} of ${passes + failures} checks failed on ${base.origin}`,
);
process.exit(failures === 0 ? 0 : 1);
