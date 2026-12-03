import type { Page } from "@playwright/test";
import { linePages } from "../src/content/lines";
import { serviceLines } from "../src/content/service-lines";
import { subpages } from "../src/content/subpages";
import { locales } from "../src/i18n/locales";
import { isGenerated, localizedPath } from "../src/routes";
import { expect, test } from "./helpers";

// The title of a page next to its scene.
//
// On the page of a line the first screen is the line screen (spec 014, RF-41 and RF-45): two
// columns on a wide window, the text 0.9 and the scene 1.1, the text on the left for the odd lines
// and on the right for the even ones. The title keeps the lines written with it at every width,
// on a phone too, because its size follows the width of its column.
//
// The sub-pages keep, until they take the line screen (slice 8 of spec 014), the first screen of
// spec 013 (RF-20 to RF-23): 55 % and 45 %, and a title that is 6.5 % of its column.

/** The words of the title, grouped by the line each one is drawn on. */
async function titleLines(page: Page): Promise<string[][]> {
  return page.evaluate(() => {
    const title = document.querySelector("h1");
    if (!title) return [];
    const walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
    const lines: { top: number; words: string[] }[] = [];
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const text = node.textContent ?? "";
      for (const match of text.matchAll(/\S+/g)) {
        const range = document.createRange();
        range.setStart(node, match.index);
        range.setEnd(node, match.index + match[0].length);
        const top = range.getClientRects()[0]?.top ?? 0;
        const line = lines.find((candidate) => Math.abs(candidate.top - top) < 4);
        if (line) line.words.push(match[0]);
        else lines.push({ top, words: [match[0]] });
      }
    }
    return lines.sort((a, b) => a.top - b.top).map((line) => line.words);
  });
}

/** Whether the words of `accent` are whole lines, the last ones, of the title as drawn. */
function accentStartsLine(lines: string[][], accent: string[]): boolean {
  let fromTheEnd = 0;
  for (const line of [...lines].reverse()) {
    fromTheEnd += line.length;
    if (fromTheEnd >= accent.length) return fromTheEnd === accent.length;
  }
  return false;
}

const LINE_PAGES = serviceLines.map((line, index) => ({ line, hero: linePages[line.id].hero, textOnTheRight: index % 2 === 1 }));

for (const { line, hero, textOnTheRight } of LINE_PAGES) {
  for (const locale of locales) {
    const path = localizedPath(line.pathname, locale);

    test(`${path}: spec 014, RF-41 and RF-45: on a wide window the line screen has two columns, and the title its written lines`, async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== "desktop", "two columns only on a wide window");
      // 1024 px is the narrowest window with the scene beside the text.
      for (const width of [1024, 1280, 1440, 1920]) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(path);
        await page.evaluate(() => document.fonts.ready);
        const title = page.getByRole("heading", { level: 1 });

        const columns = await page.evaluate(() => {
          const text = document.querySelector("h1")?.parentElement?.getBoundingClientRect();
          const scene = document.querySelector(".scene-bracket")?.parentElement?.getBoundingClientRect();
          return text && scene ? { text: text.width, scene: scene.width, textLeft: text.left, sceneLeft: scene.left } : null;
        });
        if (!columns) throw new Error("no line screen on the page");
        // RF-41: the text takes 0.9 and the scene 1.1 (the gap between them is not part of either).
        expect(columns.text / (columns.text + columns.scene), `${width} px: share of the text column`).toBeCloseTo(0.45, 2);
        // The side of the text alternates: left on the odd lines, right on the even ones.
        expect(columns.textLeft > columns.sceneLeft, `${width} px: the text is on the ${textOnTheRight ? "right" : "left"}`).toBe(textOnTheRight);

        // RF-45: one size for every title, 10.2 % of its column, never under 32 px nor over 76 px.
        const size = await title.evaluate((h1) => parseFloat(getComputedStyle(h1).fontSize));
        expect(size, `${width} px: size of the title`).toBeGreaterThanOrEqual(32);
        expect(size, `${width} px: size of the title`).toBeCloseTo(Math.min(76, columns.text * 0.102), 0);

        // The lines are the ones written with the title, and the bronze part is made of whole lines.
        const lines = await titleLines(page);
        const drawn = lines.map((words) => words.join(" "));
        expect(drawn, `${width} px`).toEqual(hero.titleBeside[locale].split(" / "));
        expect(accentStartsLine(lines, hero.titleAccent[locale].split(" ")), `${width} px: "${hero.titleAccent[locale]}" starts a line in "${drawn.join(" / ")}"`).toBe(true);
        // The title fits its column: nothing is cut or pushed under the scene.
        expect(await title.evaluate((h1) => h1.scrollWidth - h1.clientWidth), `${width} px: the title fits its column`).toBeLessThanOrEqual(0);
      }
    });

    test(`${path}: spec 014, RF-41 and RF-45: on a phone the title keeps its written lines, and the scene goes under the text`, async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== "mobile", "phone layout only");
      for (const width of [390, 320]) {
        await page.setViewportSize({ width, height: 844 });
        await page.goto(path);
        await page.evaluate(() => document.fonts.ready);
        const title = page.getByRole("heading", { level: 1 });
        const column = await title.evaluate((h1) => h1.parentElement?.getBoundingClientRect().width ?? 0);
        expect(await title.evaluate((h1) => parseFloat(getComputedStyle(h1).fontSize)), `${width} px: size of the title`).toBeCloseTo(Math.max(28, column * 0.102), 0);
        expect((await titleLines(page)).map((words) => words.join(" ")), `${width} px`).toEqual(hero.titleBeside[locale].split(" / "));
        expect(await title.evaluate((h1) => h1.scrollWidth - h1.clientWidth), `${width} px: the title fits its column`).toBeLessThanOrEqual(0);
        const titleBox = await title.boundingBox();
        const sceneBox = await page.locator("[data-scene]").boundingBox();
        expect(sceneBox?.y ?? 0, `${width} px: the scene is under the title`).toBeGreaterThan((titleBox?.y ?? 0) + (titleBox?.height ?? 0));
      }
    });
  }
}

// ---------------------------------------------------------------------------------------------
// Sub-pages: the first screen of spec 013 until slice 8 of spec 014.
// ---------------------------------------------------------------------------------------------

const SUB_PAGES = Object.values(subpages)
  .map((page) => ({ pathname: page.pathname, hero: page.hero }))
  .filter((page) => isGenerated(page.pathname));

test.describe("sub-pages on a wide window", () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "two columns only on a wide window");
  });

  for (const { pathname, hero } of SUB_PAGES) {
    for (const locale of locales) {
      const path = localizedPath(pathname, locale);

      test(`${path}: spec 013, RF-20 and RF-21: beside its scene the title has one size, its written lines, and the bronze part starts a line`, async ({ page }) => {
        const accent = hero.titleAccent[locale].split(" ");
        // 1216 px is the narrowest window with the scene beside the text; 1215 and below stack them.
        for (const width of [1216, 1280, 1440, 1920]) {
          await page.setViewportSize({ width, height: 900 });
          await page.goto(path);
          await page.evaluate(() => document.fonts.ready);
          const title = page.getByRole("heading", { level: 1 });
          expect(await title.evaluate((h1) => getComputedStyle(h1).getPropertyValue("text-wrap")), `${width} px: text-wrap`).toContain("balance");

          // RF-20: the two columns share the row 55 to 45 (the gap between them is not part of either).
          const columns = await page.evaluate(() => {
            const text = document.querySelector("h1")?.parentElement?.getBoundingClientRect();
            const scene = document.querySelector("[data-scene]")?.parentElement?.getBoundingClientRect();
            return text && scene ? { text: text.width, scene: scene.width, beside: scene.left >= text.right } : null;
          });
          expect(columns?.beside, `${width} px: the scene is beside the text`).toBe(true);
          expect((columns?.text ?? 0) / ((columns?.text ?? 0) + (columns?.scene ?? 1)), `${width} px: share of the text column`).toBeCloseTo(0.55, 2);

          // One size for every title: 6.5 % of the column, 41 px on a 1440 px window, never under 32 px.
          const size = await title.evaluate((h1) => parseFloat(getComputedStyle(h1).fontSize));
          expect(size, `${width} px: size of the title`).toBeGreaterThanOrEqual(32);
          expect(size, `${width} px: size of the title`).toBeCloseTo((columns?.text ?? 0) * 0.065, 0);
          if (width === 1440) expect(Math.round(size), "size of the title on a 1440 px window").toBe(41);

          // RF-21: the lines are the ones written with the title, at every width.
          const lines = await titleLines(page);
          const drawn = lines.map((line) => line.join(" "));
          expect(drawn, `${width} px`).toEqual(hero.titleBeside[locale].split(" / "));
          expect(lines.length, `${width} px: lines of "${drawn.join(" / ")}"`).toBeLessThanOrEqual(4);
          expect(accentStartsLine(lines, accent), `${width} px: "${accent.join(" ")}" starts a line in "${drawn.join(" / ")}"`).toBe(true);
          // The last line is never a short word alone. A word alone there is the whole bronze part, when it is one word.
          const last = lines.at(-1) ?? [];
          if (lines.length > 1 && last.length === 1) {
            expect(accent.length, `${width} px: "${last[0]}" is alone on the last line of "${drawn.join(" / ")}"`).toBe(1);
            expect((last[0] ?? "").length, `${width} px: "${last[0]}" is a short word alone on the last line`).toBeGreaterThan(5);
          }
          // The two buttons under the text share one line.
          const buttonTops = await title.evaluate((h1) => [...(h1.parentElement?.querySelectorAll(":scope > div a") ?? [])].map((button) => Math.round(button.getBoundingClientRect().top)));
          expect(buttonTops.length, `${width} px: buttons under the title`).toBe(2);
          expect(new Set(buttonTops).size, `${width} px: the buttons are on one line`).toBe(1);
          // The title fits its column: nothing is cut or pushed under the scene.
          const overflow = await title.evaluate((h1) => h1.scrollWidth - h1.clientWidth);
          expect(overflow, `${width} px: the title fits its column`).toBeLessThanOrEqual(0);
        }
      });
    }
  }

  test("where the text would not fit beside the scene, the scene goes under it, no wider than 640 px", async ({ page }) => {
    test.skip(SUB_PAGES.length === 0, "the sub-pages are hidden and this is an open site");
    for (const width of [1024, 1215]) {
      await page.setViewportSize({ width, height: 900 });
      for (const pathname of ["/servicios/discord/bots", "/en/services/development/ecommerce"]) {
        await page.goto(pathname);
        const title = page.getByRole("heading", { level: 1 });
        expect(await title.evaluate((h1) => parseFloat(getComputedStyle(h1).fontSize)), `${pathname} at ${width} px`).toBeGreaterThanOrEqual(32);
        const titleBox = await title.boundingBox();
        const sceneBox = await page.locator("[data-scene]").boundingBox();
        expect(sceneBox?.y ?? 0, `${pathname} at ${width} px: the scene is under the title`).toBeGreaterThan((titleBox?.y ?? 0) + (titleBox?.height ?? 0));
        expect(sceneBox?.width ?? 0, `${pathname} at ${width} px: width of the scene`).toBeLessThanOrEqual(640);
        expect(sceneBox?.x, `${pathname} at ${width} px: the scene starts where the text starts`).toBe(titleBox?.x);
      }
    }
  });
});

test("sub-pages on a phone: the title keeps the size of every page title, and the scene goes under the text", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "phone layout only");
  test.skip(SUB_PAGES.length === 0, "the sub-pages are hidden and this is an open site");
  for (const pathname of ["/servicios/desarrollo/tiendas-online", "/en/services/minecraft/plugins"]) {
    await page.goto(pathname);
    const title = page.getByRole("heading", { level: 1 });
    // The title of every page (title-page, spec 014, RF-11): 44 px on a 390 px screen.
    expect(await title.evaluate((h1) => parseFloat(getComputedStyle(h1).fontSize)), pathname).toBeCloseTo(44, 0);
    const titleBox = await title.boundingBox();
    const sceneBox = await page.locator("[data-scene]").boundingBox();
    expect(sceneBox?.y ?? 0, `${pathname}: the scene is under the title`).toBeGreaterThan((titleBox?.y ?? 0) + (titleBox?.height ?? 0));
  }
});
