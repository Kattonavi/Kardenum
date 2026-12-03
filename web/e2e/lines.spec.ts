import type { Locator } from "@playwright/test";
import { homeLines } from "../src/content/home";
import { linePages } from "../src/content/lines";
import { serviceLines } from "../src/content/service-lines";
import { subpages } from "../src/content/subpages";
import { visibleCases } from "../src/lib/portfolio";
import { isGenerated, isListed } from "../src/routes";

const chips0 = (row: Locator) => row.locator("a.chip").first();
import { siteConfig } from "../src/site.config";
import { expect, test } from "./helpers";

// Services index and the pages of the six lines after the phase 2 redesign
// (docs/specs/012-fase-2-rediseno-visual.md, RF-50 and RF-51). The scenes themselves are checked
// in scenes.spec.ts; here is where they sit on the page and that no text was lost.

// Spec 014, RF-72: six rows, one per line.
test("the services index shows each line as a row: its scene, its sentence, its chips and a link that names it", async ({ page }) => {
  await page.goto("/servicios");
  const lines = page.getByRole("region", { name: "Líneas de servicio" });
  const cards = lines.locator(":scope > ul > li");
  await expect(cards).toHaveCount(serviceLines.length);
  for (const [index, line] of serviceLines.entries()) {
    const card = cards.nth(index);
    await expect(card.getByRole("heading", { level: 2 })).toHaveText(line.name.es);
    await expect(card.locator(`[data-scene="${line.id}"]`)).toHaveCount(1);
    await expect(card).toContainText(line.summary.es);
    // Its chips are the services of the line: each one leads to its page when it has one, and to the services of the line if not.
    const chips = card.locator("a.chip");
    await expect(chips).toHaveText(homeLines[line.id].chips.map((chip) => chip.label.es));
    for (const [place, chip] of homeLines[line.id].chips.entries()) {
      await expect(chips.nth(place)).toHaveAttribute("href", chip.subpage && isListed(chip.subpage) ? chip.subpage : `${line.pathname}#servicios`);
      expect((await chips.nth(place).boundingBox())?.height ?? 0, `${line.id}: a chip is a 44 px target`).toBeGreaterThanOrEqual(44);
    }
    const button = card.getByRole("link", { name: `Ver ${line.name.es}`, exact: true });
    await expect(button).toHaveAttribute("href", line.pathname);
    expect((await button.boundingBox())?.height ?? 0, `${line.id}: a 44 px target`).toBeGreaterThanOrEqual(44);
  }
  // On a wide window the scene is beside the text, small; on a phone, over it.
  await cards.first().scrollIntoViewIfNeeded();
  const [sceneBox, nameBox] = await Promise.all([cards.first().locator("[data-scene]").boundingBox(), cards.first().getByRole("heading", { level: 2 }).boundingBox()]);
  if ((page.viewportSize()?.width ?? 0) >= 1024) {
    expect(nameBox?.x ?? 0).toBeGreaterThan((sceneBox?.x ?? 0) + (sceneBox?.width ?? 0));
    expect(sceneBox?.width ?? 0, "the scene is small: under half the row").toBeLessThan((page.viewportSize()?.width ?? 0) * 0.45);
  } else {
    expect(nameBox?.y ?? 0).toBeGreaterThan((sceneBox?.y ?? 0) + (sceneBox?.height ?? 0) - 1);
  }

  // A chip is its own link, over the link of the row.
  await chips0(cards.first()).click();
  await expect(page).toHaveURL(new RegExp(`${homeLines.desarrollo.chips[0]?.subpage && isListed(homeLines.desarrollo.chips[0].subpage) ? homeLines.desarrollo.chips[0].subpage : "/servicios/desarrollo#servicios"}$`));
  await page.goto("/servicios");

  // The whole row is the link: a click on its scene opens the line.
  await cards.nth(2).scrollIntoViewIfNeeded();
  const scene = await cards.nth(2).locator("[data-scene]").boundingBox();
  if (!scene) throw new Error("the card has no scene on screen");
  await page.mouse.click(scene.x + 12, scene.y + 12);
  await expect(page).toHaveURL(/\/servicios\/diseno$/);

  await page.goto("/en/services");
  await expect(page.getByRole("region", { name: "Service lines" }).getByRole("link", { name: "View Development", exact: true })).toHaveAttribute("href", "/en/services/development");
});

for (const [index, line] of serviceLines.entries()) {
  test(`${line.pathname}: the first screen is the screen of its line: the text and, beside it or under it, its scene`, async ({ page }) => {
    await page.goto(line.pathname);
    const title = page.getByRole("heading", { level: 1 });
    const scene = page.locator(`[data-scene="${line.id}"]`);
    await expect(scene).toHaveCount(1);
    await expect(page.locator("[data-scene]")).toHaveCount(1);

    const titleBox = await title.boundingBox();
    const sceneBox = await scene.boundingBox();
    if (!titleBox || !sceneBox) throw new Error("title or scene not on the page");
    if ((page.viewportSize()?.width ?? 0) >= 1280) {
      // Two columns, overlapping in height: the scene to the right of the text on the odd lines and
      // to its left on the even ones (spec 014, RF-41).
      if (index % 2 === 0) expect(sceneBox.x, "the scene is to the right of the title").toBeGreaterThan(titleBox.x + titleBox.width - 1);
      else expect(sceneBox.x + sceneBox.width, "the scene is to the left of the title").toBeLessThan(titleBox.x + 1);
      expect(sceneBox.y).toBeLessThan(titleBox.y + titleBox.height);
      expect(sceneBox.y + sceneBox.height).toBeGreaterThan(titleBox.y);
    } else {
      // On a phone the scene goes under the text and its buttons, at the full width of the column.
      const buttons = await page.getByRole("main").getByRole("link", { name: /Cotizar/ }).first().boundingBox();
      expect(sceneBox.y).toBeGreaterThan((buttons?.y ?? 0) + (buttons?.height ?? 0) - 1);
      expect(sceneBox.width).toBeGreaterThan((page.viewportSize()?.width ?? 0) * 0.8);
    }
    // One control pauses it, next to the scene.
    await expect(page.getByRole("checkbox", { name: "Pausar animación" })).toHaveCount(1);
  });

  test(`${line.pathname}: every section and every text of the line is still there`, async ({ page }) => {
    await page.goto(line.pathname);
    const content = linePages[line.id];
    const main = page.getByRole("main");
    await expect(main.getByText(content.hero.text.es, { exact: true })).toBeVisible();
    await expect(main.getByRole("heading", { level: 2, name: content.services.title.es })).toBeVisible();
    for (const service of content.services.items) {
      await expect(main.getByRole("heading", { level: 3, name: service.title.es, exact: true }).first()).toBeAttached();
      await expect(main.getByText(service.text.es, { exact: true }).first()).toBeAttached();
    }
    if (content.chooser) {
      await expect(main.getByRole("heading", { level: 2, name: content.chooser.title.es })).toBeAttached();
      for (const option of content.chooser.options) await expect(main.getByText(option.text.es, { exact: true })).toBeAttached();
    }
    if (content.deliverables) {
      await expect(main.getByRole("heading", { level: 2, name: content.deliverables.title.es })).toBeAttached();
      for (const item of content.deliverables.items) await expect(main.getByText(item.es, { exact: true }).first()).toBeAttached();
    }
    if (content.scope) {
      await expect(main.getByRole("heading", { level: 2, name: content.scope.title.es })).toBeAttached();
      for (const item of [...content.scope.does, ...content.scope.doesNot]) await expect(main.getByText(item.es, { exact: true }).first()).toBeAttached();
    }
    await expect(main.getByRole("heading", { level: 2, name: "Cómo trabajamos" })).toBeAttached();
    await expect(main.getByText(content.processFirstStep.es, { exact: true })).toBeAttached();
    for (const item of content.strip.items.es) await expect(main.getByText(item, { exact: true }).first()).toBeAttached();
  });

  // Spec 014, RF-65: a line with a case that has a picture shows it, with the card of the home page.
  test(`${line.pathname}: the work of the line is shown when the line has a case with a picture, and only then`, async ({ page }) => {
    const works = siteConfig.features.portfolio
      ? visibleCases().filter((item) => item.lines.includes(line.id) && "kind" in item.cover && item.cover.kind === "image")
      : [];
    await page.goto(line.pathname);
    const section = page.getByRole("region", { name: "Trabajo de esta línea." });
    if (works.length === 0) {
      await expect(section).toHaveCount(0);
      return;
    }
    await expect(section.getByRole("article").getByRole("heading", { level: 3 })).toHaveText(works.map((item) => item.name.es));
    for (const item of works) await expect(section.getByRole("link", { name: `Ver proyecto: ${item.name.es}`, exact: true })).toHaveAttribute("href", `/portafolio/${item.slug.es}`);
    await expect(section.getByRole("link", { name: "Ver todo el portafolio" })).toHaveAttribute("href", "/portafolio");
    await expect(section.locator("img").first()).toHaveAttribute("loading", "lazy");
  });
}

// Sub-pages (spec 014, RF-71): public since round 5, each one opens with the screen of its line.
for (const page of Object.values(subpages).filter((candidate) => isGenerated(candidate.pathname))) {
  test(`${page.pathname}: the first screen has the scene of its line, as on the page of the line`, async ({ page: browser }) => {
    await browser.goto(page.pathname);
    const title = browser.getByRole("heading", { level: 1 });
    const scene = browser.locator(`[data-scene="${page.line}"]`);
    await expect(scene).toHaveCount(1);
    await expect(browser.locator("[data-scene]")).toHaveCount(1);
    await expect(browser.getByRole("checkbox", { name: "Pausar animación" })).toHaveCount(1);
    const titleBox = await title.boundingBox();
    const sceneBox = await scene.boundingBox();
    if (!titleBox || !sceneBox) throw new Error("title or scene not on the page");
    // The side of the scene is the one of its line: right of the text on the odd lines, left on the even ones.
    const even = serviceLines.findIndex((line) => line.id === page.line) % 2 === 1;
    if ((browser.viewportSize()?.width ?? 0) >= 1024) {
      if (even) expect(sceneBox.x + sceneBox.width, "the scene is to the left of the title").toBeLessThan(titleBox.x + 1);
      else expect(sceneBox.x, "the scene is to the right of the title").toBeGreaterThan(titleBox.x + titleBox.width - 1);
    } else expect(sceneBox.y, "the scene is under the title").toBeGreaterThan(titleBox.y + titleBox.height - 1);
  });
}

// The entrance while scrolling reaches every inner page through the blocks they share (RF-34, RF-53).
const WITH_BLOCKS = ["/servicios/desarrollo", "/servicios/minecraft", "/nosotros", "/contacto", "/legal/privacidad", "/preguntas-frecuentes"];

for (const path of WITH_BLOCKS) {
  test(`${path}: its blocks come in while scrolling and end in place`, async ({ page }) => {
    await page.goto(path);
    const blocks = page.locator("main .reveal");
    expect(await blocks.count()).toBeGreaterThan(0);
    const supported = await page.evaluate(() => CSS.supports("animation-timeline: view()"));
    test.skip(!supported, "this browser has no scroll-driven animations: the blocks are simply in place");
    // Scrolled to the end, every block the visitor went past is whole.
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await expect
      .poll(() => blocks.evaluateAll((all) => all.filter((block) => block.getBoundingClientRect().bottom < window.innerHeight - 200).every((block) => getComputedStyle(block).opacity === "1")))
      .toBe(true);
  });
}

test.describe("with reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  for (const path of WITH_BLOCKS) {
    test(`${path}: every block is in place from the start`, async ({ page }) => {
      await page.goto(path);
      const states = await page.locator("main .reveal").evaluateAll((all) => all.map((block) => `${getComputedStyle(block).opacity} ${getComputedStyle(block).transform}`));
      expect(states.length).toBeGreaterThan(0);
      expect(new Set(states)).toEqual(new Set(["1 none"]));
    });
  }
});

// Design review on a phone (docs/revisiones/fase-2b-diseno-celular.md, spec 013 RF-51): in the
// numbered list of services the description starts where the name starts, next to the number,
// not back at the margin under it.
test("on a narrow window, each numbered service lines its description up with its name", async ({ page }) => {
  for (const width of [390, 640]) {
    await page.setViewportSize({ width, height: 844 });
    for (const pathname of ["/servicios/desarrollo", "/en/services/minecraft"]) {
      await page.goto(pathname);
      const rows = await page.locator("#services-title").locator("xpath=ancestor::section[1]").locator("ol > li").evaluateAll((items) =>
        items.map((item) => {
          const left = (selector: string) => Math.round(item.querySelector(selector)?.getBoundingClientRect().left ?? -1);
          return { number: left("span"), name: left("h3"), text: left("p") };
        }),
      );
      expect(rows.length, `${pathname} at ${width} px`).toBeGreaterThanOrEqual(4);
      for (const row of rows) {
        expect(row.text, `${pathname} at ${width} px: ${JSON.stringify(row)}`).toBe(row.name);
        expect(row.name).toBeGreaterThan(row.number);
      }
    }
  }
});
