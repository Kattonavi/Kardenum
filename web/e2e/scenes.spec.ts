import type { Locator, Page } from "@playwright/test";
import { subpages } from "../src/content/subpages";
import { isGenerated } from "../src/routes";
import { expect, test } from "./helpers";

// Scenes (docs/specs/014-ronda-5-sitio-en-formato-landing.md, RF-30 to RF-35): what each service
// line delivers, drawn with HTML and CSS and compiled from its source (scripts/build-scenes.mjs).
// These tests open every page that carries scenes.

const LINES = ["desarrollo", "excel", "diseno", "video", "minecraft", "discord"] as const;
/** Every kind of page that carries scenes, with the lines whose scene it shows. */
const PAGES: Record<string, readonly string[]> = {
  "/": LINES,
  "/en": LINES,
  "/servicios": LINES,
  "/en/services": LINES,
  "/servicios/desarrollo": ["desarrollo"],
  "/servicios/excel": ["excel"],
  "/en/services/excel": ["excel"],
  "/servicios/diseno": ["diseno"],
  "/servicios/video": ["video"],
  "/servicios/minecraft": ["minecraft"],
  "/servicios/discord": ["discord"],
  "/en/services/design": ["diseno"],
  // The page of a service carries the scene of its line. They are hidden behind a feature: on an
  // open site with the feature off they are not generated, and there is nothing to open.
  ...Object.fromEntries(
    Object.values(subpages)
      .filter((page) => isGenerated(page.pathname))
      .map((page) => [page.pathname, [page.line]]),
  ),
};

async function openScenes(page: Page, path: string): Promise<Locator> {
  await page.goto(path);
  const scenes = page.locator("[data-scene]");
  await expect(scenes.first()).toBeAttached();
  return scenes;
}

/**
 * Animations running or paused inside the scenes the browser is drawing, by state; `within`
 * narrows it to the scenes inside one element.
 *
 * A scene far from the screen is not rendered (content-visibility: auto) and its animations stay
 * as they were left until it is drawn again: they are not counted. Counting them made this fail
 * on the CI runner, where 63 animations of scenes that had left the screen still said "paused"
 * after the page had resumed (verify-deploy run 44013432702).
 */
/**
 * Pieces of the scenes that are not whole: transparent, or squashed to nothing. A piece left at
 * the first or last keyframe of its animation would be one of them.
 */
function missingPieces(scenes: Locator): Promise<string[]> {
  return scenes.evaluateAll((all) =>
    all.flatMap((scene) =>
      [...scene.querySelectorAll<HTMLElement>("*")]
        .filter((piece) => {
          const style = getComputedStyle(piece);
          return style.opacity !== "1" || /matrix\(0, |, 0, 0, 0\)|scale\(0/.test(style.transform);
        })
        .map((piece) => `${scene.getAttribute("data-scene")}: .${piece.className}`),
    ),
  );
}

function sceneAnimations(page: Page, within = "body"): Promise<{ running: number; paused: number }> {
  return page.evaluate((selector) => {
    const root = document.querySelector(selector);
    const drawn = document.getAnimations().filter((animation) => {
      const target = animation.effect instanceof KeyframeEffect ? animation.effect.target : null;
      return target?.closest("[data-scene]") != null && root?.contains(target) === true && target.checkVisibility({ contentVisibilityAuto: true });
    });
    return {
      running: drawn.filter((animation) => animation.playState === "running").length,
      paused: drawn.filter((animation) => animation.playState === "paused").length,
    };
  }, within);
}

for (const [path, lines] of Object.entries(PAGES)) {
  test.describe(`scenes on ${path}`, () => {
    test("each scene is a picture with a description, and what is inside stays out of the reading order", async ({ page }) => {
      const scenes = await openScenes(page, path);
      for (const scene of await scenes.all()) {
        await expect(scene).toHaveAttribute("role", "img");
        expect((await scene.getAttribute("aria-label"))?.length ?? 0).toBeGreaterThan(20);
        await expect(scene.locator("> *")).toHaveCount(1);
        await expect(scene.locator("> *")).toHaveAttribute("aria-hidden", "true");
      }
      // The lines of the page are all there (the six of them, or the one of a line page), each with its own description.
      for (const line of lines) await expect(page.locator(`[data-scene="${line}"]`).first()).toBeAttached();
      const labels = await scenes.evaluateAll((all) => all.map((scene) => `${scene.getAttribute("data-scene")}|${scene.getAttribute("aria-label")}`));
      expect(new Set(labels).size).toBe(lines.length);
    });

    test("each scene keeps a box of fixed proportion: 16:10 in a frame with its drawing fitted inside, or the drawing itself on a line screen", async ({ page }) => {
      const scenes = await openScenes(page, path);
      const phone = (page.viewportSize()?.width ?? 0) < 768;
      const boxes = await scenes.evaluateAll((all) =>
        all.map((scene) => {
          const first = scene.firstElementChild as HTMLElement;
          const free = first.classList.contains("sv");
          const drawing = free ? first : first.querySelector<HTMLElement>(".sv");
          const outer = first.getBoundingClientRect();
          const inside = drawing?.getBoundingClientRect();
          return {
            line: scene.getAttribute("data-scene"),
            free,
            width: outer.width,
            height: outer.height,
            sceneWidth: scene.getBoundingClientRect().width,
            drawing: inside ? { width: inside.width, height: inside.height, fits: inside.top >= outer.top - 0.5 && inside.bottom <= outer.bottom + 0.5 } : null,
            fontSize: drawing ? parseFloat(getComputedStyle(drawing).fontSize) : 0,
            boxes: drawing?.querySelectorAll("i").length ?? 0,
          };
        }),
      );
      for (const box of boxes.filter((candidate) => candidate.width > 0)) {
        expect(box.drawing, `${box.line} has its drawing`).not.toBeNull();
        expect(box.boxes, `${box.line} is drawn with boxes`).toBeGreaterThan(40);
        if (box.free) {
          // On a line screen the drawing takes the width of its place. Wide, it is 16:11.5 with its text
          // at 1.7 % of its width; on a phone it takes its narrow layout, close to a square, with its text at 2.7 %.
          expect(box.width, `${box.line}: the drawing is as wide as its place`).toBeCloseTo(box.sceneWidth, 0);
          if (phone) {
            const proportion = box.width / box.height;
            expect(proportion > 0.8 && proportion < 1.1, `${box.line}: proportion of the narrow drawing (${proportion.toFixed(2)})`).toBe(true);
            expect(box.fontSize / box.width, `${box.line} at ${box.width}px scales its text`).toBeCloseTo(0.027, 3);
          } else {
            expect(box.width / box.height, `${box.line}: proportion of the drawing`).toBeCloseTo(16 / 11.5, 1);
            expect(box.fontSize / box.width, `${box.line} at ${box.width}px scales its text`).toBeCloseTo(0.017, 3);
          }
          continue;
        }
        // In a frame: the frame is 16:10, and the drawing, 16:11.5, is whole inside it with its text at 1.7 % of its own width.
        expect(box.width / box.height, `${box.line} at ${box.width}px is 16:10`).toBeCloseTo(1.6, 1);
        expect((box.drawing?.width ?? 0) / (box.drawing?.height ?? 1), `${box.line}: proportion of the drawing`).toBeCloseTo(16 / 11.5, 1);
        expect(box.drawing?.fits, `${box.line}: the drawing fits its frame`).toBe(true);
        expect(box.fontSize / (box.drawing?.width ?? 1), `${box.line} at ${box.width}px scales its text`).toBeCloseTo(0.017, 3);
      }
    });

    // Read from the HTML the server sends: the content policy applies to what is written there.
    // (In the browser Next's own route announcer sets a style from a script, which the policy allows.)
    test("the page is served without inline styles", async ({ page }) => {
      await openScenes(page, path);
      const html = await (await page.request.get(path)).text();
      expect(html).toContain("data-scene=");
      expect(html.match(/\sstyle=/g) ?? []).toEqual([]);
      expect(html.match(/<style[\s>]/g) ?? []).toEqual([]);
    });

    test("the scenes move, and the control of the page pauses and resumes all of them", async ({ page }) => {
      const scenes = await openScenes(page, path);
      await expect.poll(async () => (await sceneAnimations(page)).running).toBeGreaterThan(0);

      const pause = page.getByRole("checkbox", { name: path.startsWith("/en") ? "Pause animation" : "Pausar animación" });
      await expect(pause).toHaveCount(1);
      const box = await pause.locator("xpath=..").boundingBox();
      expect(box?.height ?? 0, "a 44 px target").toBeGreaterThanOrEqual(44);

      // With the keyboard, as a native checkbox.
      await pause.focus();
      await page.keyboard.press("Space");
      await expect(pause).toBeChecked();
      // Paused right after arriving, when most pieces have not come in yet: a scene does not
      // freeze half drawn, it shows its complete picture.
      await expect.poll(() => sceneAnimations(page)).toEqual({ running: 0, paused: 0 });
      expect(await missingPieces(scenes)).toEqual([]);

      // A scene further down is only drawn when the visitor gets to it: it arrives still too.
      const last = page.locator("[data-scene]").last();
      await last.evaluate((scene) => scene.setAttribute("data-last-scene", ""));
      await last.scrollIntoViewIfNeeded();
      await expect.poll(() => sceneAnimations(page, "[data-last-scene]")).toEqual({ running: 0, paused: 0 });
      expect(await missingPieces(page.locator("[data-last-scene]"))).toEqual([]);

      // Resumed from where the visitor is (a click on the control, without scrolling back to it):
      // what is on screen moves again at once.
      await pause.dispatchEvent("click");
      await expect(pause).not.toBeChecked();
      await expect.poll(() => sceneAnimations(page, "[data-last-scene]")).toMatchObject({ paused: 0 });
      // Read until it holds, not once: between "none is paused" and this reading a turn of the
      // scene can end, and against a remote server the single reading failed now and then.
      await expect.poll(async () => (await sceneAnimations(page, "[data-last-scene]")).running).toBeGreaterThan(0);
      // And so does everything else that is being drawn.
      await expect.poll(async () => (await sceneAnimations(page)).paused).toBe(0);
    });

    test.describe("with reduced motion", () => {
      test.use({ reducedMotion: "reduce" });

      test("nothing moves, every piece of each scene is drawn and there is nothing to pause", async ({ page }) => {
        const scenes = await openScenes(page, path);
        expect(await sceneAnimations(page)).toEqual({ running: 0, paused: 0 });
        expect(await missingPieces(scenes)).toEqual([]);
        await expect(page.getByRole("checkbox", { name: /Pausar animación|Pause animation/ })).toBeHidden();
      });
    });
  });
}

// The words of a scene are drawn by the stylesheet, in the language of the page (see scene.tsx):
// they are part of the picture. As text of the page they would be a few pixels tall, and a search
// engine would read them as content.
test("the words inside the scenes are translated, and are not text of the page", async ({ page }) => {
  /** Everything the stylesheet draws on the boxes of a scene. */
  const drawn = (line: string) =>
    page
      .locator(`[data-scene="${line}"]`)
      .first()
      .evaluate((scene) =>
        [...scene.querySelectorAll("i")]
          .map((box) => getComputedStyle(box, "::before").content)
          .filter((content) => content.startsWith('"'))
          .map((content) => content.slice(1, -1)),
      );

  const spanish = await openScenes(page, "/servicios");
  expect(await drawn("desarrollo")).toEqual(expect.arrayContaining(["Hecho para tu casa.", "Carrito", "Agregar al carrito", "productos.ts"]));
  expect(await drawn("excel")).toEqual(expect.arrayContaining(["Producto", "Existencia", "Pedir", "Cierre guardado"]));
  expect(await drawn("diseno")).toEqual(expect.arrayContaining(["PALETA", "Bronce"]));
  expect(await drawn("video")).toEqual(expect.arrayContaining(["Exportar", "Tu marca en movimiento."]));
  expect(await drawn("minecraft")).toEqual(expect.arrayContaining(["Consola", "JUGADORES EN LÍNEA", "Bienvenida.java"]));
  expect(await drawn("discord")).toEqual(expect.arrayContaining(["Abrir ticket", "ROLES Y PERMISOS"]));
  await expect(spanish.first()).toHaveAttribute("aria-label", /^Una tienda online /);
  expect((await spanish.allTextContents()).join("").trim(), "no text nodes inside a scene").toBe("");

  const english = await openScenes(page, "/en/services");
  expect(await drawn("desarrollo")).toEqual(expect.arrayContaining(["Made for your home.", "Cart", "Add to cart", "products.ts"]));
  expect(await drawn("excel")).toEqual(expect.arrayContaining(["Product", "Stock", "Reorder", "Closing saved"]));
  expect(await drawn("diseno")).toEqual(expect.arrayContaining(["PALETTE", "Bronze"]));
  expect(await drawn("video")).toEqual(expect.arrayContaining(["Export", "Your brand in motion."]));
  expect(await drawn("minecraft")).toEqual(expect.arrayContaining(["Console", "PLAYERS ONLINE", "Welcome.java"]));
  expect(await drawn("discord")).toEqual(expect.arrayContaining(["Open ticket", "ROLES AND PERMISSIONS"]));
  // Numbers and code read the same in both languages.
  expect(await drawn("excel")).toEqual(expect.arrayContaining(["120", "E5"]));
  await expect(english.first()).toHaveAttribute("aria-label", /^An online store /);
  expect((await english.allTextContents()).join("").trim(), "no text nodes inside a scene").toBe("");
});

// Spec 014, decision 35: the sheet of the six scenes (17 KB) is linked from the body, after the
// first screen of its page, so it does not hold the first paint back; until it lands every scene
// keeps its box and shows nothing.
for (const path of ["/", "/en", "/servicios"]) {
  test(`on ${path} the sheet of the six scenes comes after the first screen, and nothing moves when it lands`, async ({ page }) => {
    await page.goto(path);
    const links = await page.evaluate(() => {
      const sheets = [...document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')];
      const scenes = sheets.filter((link) => new URL(link.href).pathname.startsWith("/scenes/"));
      const [sheet] = scenes;
      const title = document.querySelector("h1");
      const firstScene = document.querySelector("[data-scene]");
      return {
        inHead: sheets.filter((link) => link.closest("head")).length,
        scenes: scenes.length,
        inBody: Boolean(sheet?.closest("body")),
        afterTitle: Boolean(sheet && title && title.compareDocumentPosition(sheet) & Node.DOCUMENT_POSITION_FOLLOWING),
        beforeScenes: Boolean(sheet && firstScene && sheet.compareDocumentPosition(firstScene) & Node.DOCUMENT_POSITION_FOLLOWING),
        name: sheet ? new URL(sheet.href).pathname : "",
      };
    });
    // The head links the sheet of the site alone.
    expect(links).toMatchObject({ inHead: 1, scenes: 1, inBody: true, afterTitle: true, beforeScenes: true });
    expect(links.name).toMatch(/^\/scenes\/all\.[0-9a-f]{10}\.css$/);
    // Named after its content: the browser may keep it for good.
    const response = await page.request.get(links.name);
    expect(response.headers()["cache-control"]).toBe("public, max-age=31536000, immutable");

    /**
     * Each scene brought to the screen (a band far from it is not laid out until then) and measured:
     * the place its drawing takes (its frame on a card, the drawing itself on a line screen) and the
     * block it sits in, a line screen or a card.
     */
    const measure = () =>
      page.evaluate(async () => {
        const sizes: { line: string | null; drawing: number; block: number; shown: string }[] = [];
        for (const scene of document.querySelectorAll<HTMLElement>("[data-scene]")) {
          scene.scrollIntoView({ block: "center", behavior: "instant" });
          await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
          const drawing = scene.querySelector(".sv");
          const block = scene.closest("section, li");
          if (!drawing || !block) throw new Error("a scene without its drawing or its block");
          sizes.push({
            line: scene.dataset.scene ?? null,
            drawing: Math.round((scene.querySelector(".scene-frame") ?? drawing).getBoundingClientRect().height),
            block: Math.round(block.getBoundingClientRect().height),
            shown: getComputedStyle(drawing).contentVisibility,
          });
        }
        return sizes;
      });
    const landed = await measure();
    expect(landed).toHaveLength(6);
    for (const scene of landed) expect(scene.shown, `${scene.line}: its sheet turns the drawing on`).toBe("visible");

    // The same page when the sheet never arrives: every scene keeps the same box, with nothing drawn in it.
    await page.route("**/scenes/all.*.css", (route) => route.abort());
    await page.goto(path);
    const waiting = await measure();
    for (const scene of waiting) {
      expect(scene.drawing, `${scene.line}: the box of the drawing`).toBeGreaterThan(100);
      expect(scene.shown).toBe("hidden");
    }
    expect(waiting.map(({ line, drawing, block }) => ({ line, drawing, block }))).toEqual(landed.map(({ line, drawing, block }) => ({ line, drawing, block })));
  });

  test(`on ${path} the first screen is painted while the sheet of the scenes is still on its way`, async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "the paint timing entries read here are the ones of Chromium");
    const DELAY = 1500;
    await page.route("**/scenes/all.*.css", async (route) => {
      await new Promise((resolve) => setTimeout(resolve, DELAY));
      await route.continue();
    });
    await page.goto(path);
    const timing = await page.evaluate(() => ({
      painted: performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? Number.POSITIVE_INFINITY,
      sheet: (performance.getEntriesByType("resource") as PerformanceResourceTiming[]).find((entry) => new URL(entry.name).pathname.startsWith("/scenes/"))?.responseEnd ?? 0,
    }));
    // The sheet took its 1.5 s, and the page was on screen long before it arrived.
    expect(timing.sheet).toBeGreaterThanOrEqual(DELAY);
    expect(timing.painted).toBeLessThan(DELAY);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
}

test.describe("before any script runs", () => {
  test.use({ javaScriptEnabled: false });

  test("the pause control already works", async ({ page }) => {
    await openScenes(page, "/");
    const scenes = page.locator("[data-scene]");
    const pause = page.getByRole("checkbox", { name: "Pausar animación" });
    await pause.check();
    await expect.poll(() => sceneAnimations(page)).toEqual({ running: 0, paused: 0 });
    expect(await missingPieces(scenes)).toEqual([]);
  });
});
