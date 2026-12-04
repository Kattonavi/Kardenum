import en from "../messages/en.json";
import es from "../messages/es.json";
import { locales } from "../src/i18n/locales";
import type { ShownCase } from "../src/content/types";
import { getWrittenEmail } from "../src/lib/contact";
import { nextCase, visibleCases } from "../src/lib/portfolio";
import { entryPath, isGenerated, localizedPath } from "../src/routes";
import { expect, test } from "./helpers";

// docs/specs/008-aviso-de-minecraft-por-linea.md in the browser. The smoke test checks the same on
// the server HTML of every page and entry; the unit tests, the rule (src/lib/notices.test.ts).
// The addresses are written by hand on purpose: they are what the founder asked for.

const MESSAGES = { es, en } as const;
const MINECRAFT_PAGES = ["/servicios/minecraft", "/servicios/minecraft/plugins", "/servicios/minecraft/servidores", "/servicios/minecraft/tebex"] as const;
const DISCORD_PAGES = ["/servicios/discord", "/servicios/discord/bots"] as const;
// The Excel line carries the notice about Microsoft (spec 014, RF-23). It has no sub-pages.
const EXCEL_PAGES = ["/servicios/excel"] as const;
const OTHER_PAGES = ["/", "/servicios", "/servicios/desarrollo", "/servicios/desarrollo/tiendas-online", "/nosotros", "/contacto", "/portafolio", "/guias", "/legal/privacidad"] as const;
const CASES = "/portafolio/[slug]";
// A case about Minecraft (it carries the notice) and one that is not.
const platform = { es: "plataforma-minecraft", en: "minecraft-store-platform" };
const menu = { es: "menu-la-gran-taquiza", en: "la-gran-taquiza-menu" };
// The cases have a page in this build (hidden on the open site they are a 404: see playwright.config.ts).
const casesGenerated = isGenerated("/portafolio");

for (const locale of locales) {
  const { minecraftNotice, discordNotice } = MESSAGES[locale].Footer;
  const closing = `#${MESSAGES[locale].ContactCta.id}`;
  const minecraftPaths = [
    ...MINECRAFT_PAGES.filter((pathname) => isGenerated(pathname)).map((pathname) => localizedPath(pathname, locale)),
    ...(casesGenerated ? [entryPath(CASES, platform, locale)] : []),
  ];
  const otherPaths = [
    ...[...OTHER_PAGES, ...DISCORD_PAGES].filter((pathname) => isGenerated(pathname)).map((pathname) => localizedPath(pathname, locale)),
    ...(casesGenerated ? [entryPath(CASES, menu, locale)] : []),
  ];

  for (const path of minecraftPaths) {
    test(`${path} is about Minecraft: the notice in its footer and the e-mail written in its closing (RF-1, RF-5)`, async ({ page }) => {
      await page.goto(path);
      await expect(page.getByRole("contentinfo")).toContainText(minecraftNotice);
      await expect(page.getByRole("contentinfo")).not.toContainText(discordNotice);
      const email = getWrittenEmail();
      await expect(page.locator(closing)).toContainText(email.text);
      // A link only once the address exists: never to an invented one.
      await expect(page.locator(`${closing} a[href^="mailto:"]`).filter({ hasText: email.text })).toHaveCount(email.href ? 1 : 0);
    });
  }

  for (const path of otherPaths) {
    test(`${path} is not about Minecraft: no Minecraft notice on it (RF-2)`, async ({ page }) => {
      await page.goto(path);
      // Footer and content, not <body>: the data Next serializes in its scripts always carries both sentences.
      await expect(page.getByRole("contentinfo")).toBeVisible();
      await expect(page.getByRole("contentinfo")).not.toContainText(minecraftNotice);
      await expect(page.getByRole("main")).not.toContainText(minecraftNotice);
    });
  }

  for (const path of DISCORD_PAGES.filter((pathname) => isGenerated(pathname)).map((pathname) => localizedPath(pathname, locale))) {
    test(`${path} is about Discord: the Discord notice in its footer (RF-6)`, async ({ page }) => {
      await page.goto(path);
      await expect(page.getByRole("contentinfo")).toContainText(discordNotice);
    });
  }
}

for (const locale of locales) {
  const { excelNotice } = MESSAGES[locale].Footer;
  for (const path of EXCEL_PAGES.map((pathname) => localizedPath(pathname, locale))) {
    test(`${path} is about Excel: the notice about Microsoft in its footer, and no other (spec 014, RF-23)`, async ({ page }) => {
      await page.goto(path);
      await expect(page.getByRole("contentinfo")).toContainText(excelNotice);
      await expect(page.getByRole("contentinfo")).not.toContainText(MESSAGES[locale].Footer.minecraftNotice);
      await expect(page.getByRole("contentinfo")).not.toContainText(MESSAGES[locale].Footer.discordNotice);
    });
  }
  for (const path of ["/", "/servicios", "/servicios/desarrollo", "/servicios/minecraft", "/contacto"].map((pathname) => localizedPath(pathname as "/", locale))) {
    test(`${path} is not about Excel: no notice about Microsoft's Excel on it (spec 014, RF-23)`, async ({ page }) => {
      await page.goto(path);
      await expect(page.getByRole("contentinfo")).toBeVisible();
      await expect(page.getByRole("contentinfo")).not.toContainText(excelNotice);
    });
  }
}

test("the 404 page carries no trademark notice (RF-2)", async ({ page }) => {
  const response = await page.goto("/pagina-que-no-existe");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("contentinfo")).toBeVisible();
  await expect(page.getByRole("contentinfo")).not.toContainText(es.Footer.minecraftNotice);
  await expect(page.getByRole("contentinfo")).not.toContainText(es.Footer.discordNotice);
  await expect(page.getByRole("main")).not.toContainText(es.Footer.minecraftNotice);
});

// The footer is in the layout, which is not rendered again on a client-side navigation: the
// notice has to follow the page on screen by itself.
test("the notice comes and goes with the page, without reloading the document (RF-4)", async ({ page }) => {
  const footer = page.getByRole("contentinfo");
  const minecraft = localizedPath("/servicios/minecraft", "es");
  const discord = localizedPath("/servicios/discord", "es");

  await page.goto(minecraft);
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => {
    (window as unknown as { sameDocument?: boolean }).sameDocument = true;
  });
  const documents: string[] = [];
  page.on("request", (request) => {
    if (request.resourceType() === "document") documents.push(request.url());
  });
  await expect(footer).toContainText(es.Footer.minecraftNotice);

  // From the footer to the services page, and from its card to the page of Discord: links of the
  // site at every width, followed without loading a document.
  await footer.getByRole("navigation", { name: es.Footer.label }).locator(`a[href="${localizedPath("/servicios", "es")}"]`).click();
  await expect(page).toHaveURL(new RegExp(`${localizedPath("/servicios", "es")}$`));
  await page.getByRole("main").locator(`a[href="${discord}"]`).first().click();
  await expect(page).toHaveURL(new RegExp(`${discord}$`));
  await expect(footer).toContainText(es.Footer.discordNotice);
  await expect(footer).not.toContainText(es.Footer.minecraftNotice);

  // And back, the way the visitor came.
  await page.goBack();
  await page.goBack();
  await expect(page).toHaveURL(new RegExp(`${minecraft}$`));
  await expect(footer).toContainText(es.Footer.minecraftNotice);
  await expect(footer).not.toContainText(es.Footer.discordNotice);

  expect(documents, "documents requested during the navigation").toEqual([]);
  expect(await page.evaluate(() => (window as unknown as { sameDocument?: boolean }).sameDocument), "the page was not reloaded").toBe(true);
});

// From one case to the next the template is the same and only the slug changes.
test("from a case to the next one, the notice follows the case on screen, without reloading the document (RF-4)", async ({ page }) => {
  test.skip(!casesGenerated, "the portfolio is hidden and this is an open site: the cases are a 404");
  const footer = page.getByRole("contentinfo");
  // The case before the store platform in the order of the portfolio, which is not about Minecraft.
  const platformCase = visibleCases().find((item) => item.id === "plataforma-minecraft") as ShownCase;
  const before = visibleCases().find((item) => nextCase(item)?.id === platformCase.id) as ShownCase;
  if (!before || before.lines.includes("minecraft")) throw new Error("the case before the store platform should be one that is not about Minecraft");
  const toPlatform = entryPath(CASES, platform, "es");

  await page.goto(entryPath(CASES, before.slug, "es"));
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => {
    (window as unknown as { sameDocument?: boolean }).sameDocument = true;
  });
  const documents: string[] = [];
  page.on("request", (request) => {
    if (request.resourceType() === "document") documents.push(request.url());
  });
  await expect(footer).not.toContainText(es.Footer.minecraftNotice);

  // "Siguiente proyecto" goes round the published cases.
  await page.getByRole("main").locator(`a[href="${toPlatform}"]`).click();
  await expect(page).toHaveURL(new RegExp(`${toPlatform}$`));
  await expect(footer).toContainText(es.Footer.minecraftNotice);

  // And on to the one after it, which is not about Minecraft: the notice leaves with the case.
  const after = nextCase(platformCase);
  if (!after || after.lines.includes("minecraft")) throw new Error("the case after the store platform should be one that is not about Minecraft");
  const toNext = entryPath(CASES, after.slug, "es");
  await page.getByRole("main").locator(`a[href="${toNext}"]`).click();
  await expect(page).toHaveURL(new RegExp(`${toNext}$`));
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(after.name.es);
  await expect(footer).not.toContainText(es.Footer.minecraftNotice);

  expect(documents, "documents requested during the navigation").toEqual([]);
  expect(await page.evaluate(() => (window as unknown as { sameDocument?: boolean }).sameDocument), "the page was not reloaded").toBe(true);
});
