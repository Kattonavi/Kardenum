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
// The sub-pages open with the screen of their line since slice 8 (spec 014, RF-71): the same rules.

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

/** The side of the text on the screen of a line: left on the odd lines, right on the even ones. */
const textOnTheRight = (id: string) => serviceLines.findIndex((line) => line.id === id) % 2 === 1;

// Every page that opens with a line screen: the six lines and, since slice 8 (spec 014, RF-71), their
// sub-pages, each one with the screen of its line (the ones this build generates).
const LINE_SCREENS = [
  ...serviceLines.map((line) => ({ pathname: line.pathname, hero: linePages[line.id].hero, textOnTheRight: textOnTheRight(line.id) })),
  ...Object.values(subpages)
    .filter((page) => isGenerated(page.pathname))
    .map((page) => ({ pathname: page.pathname, hero: page.hero, textOnTheRight: textOnTheRight(page.line) })),
];

for (const { pathname, hero, textOnTheRight: onTheRight } of LINE_SCREENS) {
  for (const locale of locales) {
    const path = localizedPath(pathname, locale);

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
        expect(columns.textLeft > columns.sceneLeft, `${width} px: the text is on the ${onTheRight ? "right" : "left"}`).toBe(onTheRight);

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

// Spec 014, decision 30: the scene goes beside the text from 1024 px. Between a tablet and that
// width the text comes first and the scene under it, no wider than 640 px.
test("between 768 and 1023 px the scene of a line screen goes under its text, no wider than 640 px", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "tablet widths, set by hand on the desktop project");
  for (const width of [800, 1023]) {
    await page.setViewportSize({ width, height: 900 });
    for (const pathname of ["/servicios/discord", "/en/services/development", ...(isGenerated("/servicios/minecraft/plugins") ? ["/servicios/minecraft/plugins"] : [])]) {
      await page.goto(pathname);
      const title = page.getByRole("heading", { level: 1 });
      const titleBox = await title.boundingBox();
      const sceneBox = await page.locator("[data-scene]").boundingBox();
      expect(sceneBox?.y ?? 0, `${pathname} at ${width} px: the scene is under the title`).toBeGreaterThan((titleBox?.y ?? 0) + (titleBox?.height ?? 0));
      expect(sceneBox?.width ?? 0, `${pathname} at ${width} px: width of the scene`).toBeLessThanOrEqual(640);
      expect(await title.evaluate((h1) => h1.scrollWidth - h1.clientWidth), `${pathname} at ${width} px: the title fits`).toBeLessThanOrEqual(0);
    }
  }
});
