import { recentWork } from "../src/content/cases/cards";
import { homeFaqIds, homeFaqs, homeLines, homeServices } from "../src/content/home";
import { isListed } from "../src/routes";
import { siteConfig } from "../src/site.config";
import { expect, test } from "./helpers";

// Home page of round 5 (docs/handoff/ronda-5/maquetas; spec 014, RF-50 to RF-58): the site as a
// landing, one idea per screen. The first screen, the six line screens, what the studio can do,
// how it works, four questions and the closing band. The scenes have their own spec.

/** The six lines in the order of the page: the title of each screen and where its buttons lead, in each language. */
const LINES = [
  { id: "desarrollo", title: "Desarrollo web", anchor: "desarrollo", href: "/servicios/desarrollo", view: "Ver desarrollo", quote: "Cotizar proyecto", english: { title: "Web development", anchor: "development", href: "/en/services/development" } },
  { id: "excel", title: "Soluciones en Excel", anchor: "excel", href: "/servicios/excel", view: "Ver Excel", quote: "Cotizar Excel", english: { title: "Excel solutions", anchor: "excel", href: "/en/services/excel" } },
  { id: "diseno", title: "Diseño de marca", anchor: "diseno", href: "/servicios/diseno", view: "Ver diseño", quote: "Cotizar diseño", english: { title: "Brand design", anchor: "design", href: "/en/services/design" } },
  { id: "video", title: "Video y animación", anchor: "video", href: "/servicios/video", view: "Ver video y animación", quote: "Cotizar video", english: { title: "Video and animation", anchor: "video", href: "/en/services/video" } },
  { id: "minecraft", title: homeLines.minecraft.title.es, anchor: "minecraft", href: "/servicios/minecraft", view: homeLines.minecraft.view.es, quote: "Cotizar por Discord", english: { title: homeLines.minecraft.title.en, anchor: "minecraft", href: "/en/services/minecraft" } },
  { id: "discord", title: homeLines.discord.title.es, anchor: "discord", href: "/servicios/discord", view: homeLines.discord.view.es, quote: "Cotizar por Discord", english: { title: homeLines.discord.title.en, anchor: "discord", href: "/en/services/discord" } },
] as const;

/** The lines that are quoted on Discord, like their pages (their kind is "community"). */
const COMMUNITY = new Set<string>(["minecraft", "discord"]);

const INK = "rgb(17, 17, 16)";
const BRONZE = "rgb(184, 146, 58)";
const isWide = (width: number | undefined) => (width ?? 0) >= 1024;

test("RF-51: the first screen is only the title in two lines and a paragraph, centred, with no label and no buttons", async ({ page }) => {
  await page.goto("/");
  const hero = page.getByRole("region", { name: "Software, diseño y video. Un solo estudio." });
  const title = hero.getByRole("heading", { level: 1 });
  expect(await title.evaluate((h1) => h1.textContent)).toBe("Software, diseño y video. Un solo estudio.");
  expect(await hero.evaluate((section) => getComputedStyle(section).textAlign)).toBe("center");
  expect(await hero.evaluate((section) => getComputedStyle(section).backgroundColor)).toBe(INK);
  await expect(hero.getByText("Un estudio para llevar tu proyecto de la idea a algo que puedas mostrar con orgullo. Escuchamos, proponemos y construimos contigo cada parte.")).toBeVisible();

  // Two lines of their own, the second one in the accent and far larger: 24 and 60 px on a phone, 54 and 148 px at 1440.
  const lines = await title.locator("span").evaluateAll((spans) =>
    spans.map((span) => ({ size: Number.parseFloat(getComputedStyle(span).fontSize), color: getComputedStyle(span).color, top: span.getBoundingClientRect().top })),
  );
  expect(lines).toHaveLength(2);
  const [first, second] = lines;
  if (!first || !second) throw new Error("the title has no two lines");
  expect(second.color).toBe(BRONZE);
  expect(second.top).toBeGreaterThan(first.top);
  const width = page.viewportSize()?.width ?? 0;
  // The sizes of the mockups at their two widths, and a straight line between them.
  const expected = (phone: number, desk: number) => Math.min(desk, Math.max(phone, phone + ((desk - phone) * (width - 390)) / (1440 - 390)));
  expect(first.size).toBeCloseTo(expected(24, 54), 0);
  expect(second.size).toBeCloseTo(expected(60, 148), 0);

  // No label over the title and no buttons: the only links are the way down and, on a wide window, the index.
  await expect(hero.locator(".eyebrow, .btn")).toHaveCount(0);
  await expect(hero.getByRole("link", { name: /Cotizar/ })).toHaveCount(0);
});

test("RF-51: \"Desliza para explorar\" leads to the first line screen, and the index of a wide window to each one", async ({ page }) => {
  await page.goto("/");
  const hero = page.getByRole("region", { name: "Software, diseño y video. Un solo estudio." });
  const index = hero.getByRole("navigation", { name: "Líneas de servicio" });
  if (isWide(page.viewportSize()?.width)) {
    // Numeral and name on screen; the name of each link is the line alone.
    await expect(index.getByRole("link")).toHaveText(["IDesarrollo", "IIExcel", "IIIDiseño", "IVVideo y animación", "VMinecraft", "VIDiscord"]);
    for (const name of ["Desarrollo", "Excel", "Diseño", "Video y animación", "Minecraft", "Discord"]) await expect(index.getByRole("link", { name, exact: true })).toHaveCount(1);
    expect(await index.getByRole("link").evaluateAll((links) => links.map((link) => link.getAttribute("href")))).toEqual(LINES.map((line) => `#${line.anchor}`));
    await index.getByRole("link", { name: "Minecraft" }).click();
    await expect(page.locator("#minecraft")).toBeInViewport();
  } else {
    await expect(index).toBeHidden();
  }

  const down = hero.getByRole("link", { name: "Desliza para explorar" });
  await expect(down).toHaveAttribute("href", "#desarrollo");
  expect((await down.boundingBox())?.height ?? 0, "a 44 px target").toBeGreaterThanOrEqual(44);
  await down.click();
  await expect(page).toHaveURL(/#desarrollo$/);
  await expect(page.getByRole("heading", { level: 2, name: "Desarrollo web" })).toBeInViewport();
});

test("RF-52: six line screens in order, each with its h2, its sentence, its chips, its scene and its two actions", async ({ page }) => {
  await page.goto("/");
  const main = page.getByRole("main");
  // The first six h2 of the page are the six lines, in order.
  expect((await main.getByRole("heading", { level: 2 }).allTextContents()).slice(0, 6)).toEqual(LINES.map((line) => line.title));

  for (const [place, line] of LINES.entries()) {
    const screen = page.locator(`section#${line.anchor}`);
    await expect(screen.getByRole("heading", { level: 2 })).toHaveText(line.title);
    await expect(screen.locator(".line-mark")).toHaveText(new RegExp(`^Línea ${["I", "II", "III", "IV", "V", "VI"][place]} · `));
    await expect(screen.getByText(homeLines[line.id].text.es, { exact: true })).toHaveCount(1);
    await expect(screen.locator(`[data-scene="${line.id}"]`)).toHaveCount(1);

    const chips = screen.locator("a.chip");
    await expect(chips).toHaveText(homeLines[line.id].chips.map((chip) => chip.label.es));
    // A chip leads to the page of its service when that page is public and, if not (or when the
    // service has no page), to the services of the page of its line.
    expect(await chips.evaluateAll((links) => links.map((link) => link.getAttribute("href")))).toEqual(
      homeLines[line.id].chips.map((chip) => (chip.subpage && isListed(chip.subpage) ? chip.subpage : `${line.href}#servicios`)),
    );

    // The quote button: the quote form with the line chosen; on a community line, Discord (once the
    // invitation exists) or the channels of the closing band, which is where its own page leads.
    const invite = siteConfig.contact.discordInvite;
    const quoteHref = COMMUNITY.has(line.id) ? (invite.status === "ready" ? invite.value : "#contacto") : `/contacto?linea=${line.id}#cotizador`;
    await expect(screen.getByRole("link", { name: line.quote, exact: true })).toHaveAttribute("href", quoteHref);
    const view = screen.getByRole("link", { name: line.view, exact: true });
    await expect(view).toHaveAttribute("href", line.href);
    await screen.scrollIntoViewIfNeeded();
    for (const link of await screen.getByRole("link").all()) expect((await link.boundingBox())?.height ?? 0, `${line.id}: a 44 px target`).toBeGreaterThanOrEqual(44);
  }
  // One control pauses every scene of the page.
  await expect(main.locator(".motion-toggle")).toHaveCount(1);

  await page.goto("/en");
  expect((await page.getByRole("main").getByRole("heading", { level: 2 }).allTextContents()).slice(0, 6)).toEqual(LINES.map((line) => line.english.title));
  for (const line of LINES) {
    const screen = page.locator(`section#${line.english.anchor}`);
    await expect(screen.getByRole("link", { name: homeLines[line.id].view.en, exact: true })).toHaveAttribute("href", line.english.href);
    const invite = siteConfig.contact.discordInvite;
    const quoteHref = COMMUNITY.has(line.id) ? (invite.status === "ready" ? invite.value : "#contact") : `/en/contact?linea=${line.id}#quote`;
    await expect(screen.getByRole("link", { name: homeLines[line.id].quote.en, exact: true })).toHaveAttribute("href", quoteHref);
  }
});

// The Excel line has no pages of its own for its services: its chips always lead to the services of its page.
test("RF-52: a chip of a line without sub-pages opens the services of the page of its line", async ({ page }) => {
  await page.goto("/");
  await page.locator("section#excel a.chip").first().click();
  await expect(page).toHaveURL(/\/servicios\/excel#servicios$/);
  await expect(page.locator("#servicios")).toBeInViewport();
});

test("RF-64: the recent work, after the line screens: a card per case with its picture in 16:10, its lines, its name, a sentence and its link", async ({ page }) => {
  test.skip(!siteConfig.features.portfolio, "the portfolio is hidden: the home page has no recent work");
  await page.goto("/");
  const work = page.getByRole("region", { name: "Trabajo reciente." });
  // Between the last line screen and what the studio can do.
  const order = await page.evaluate(() => {
    const titles = [...document.querySelectorAll("main h2")].map((title) => title.id);
    return [titles.indexOf("discord-title"), titles.indexOf("work-title"), titles.indexOf("studio-title")];
  });
  expect(order[1]).toBe((order[0] ?? 0) + 1);
  expect(order[2]).toBe((order[1] ?? 0) + 1);
  await expect(work.getByRole("link", { name: "Ver todos los proyectos" })).toHaveAttribute("href", "/portafolio");

  const cards = work.getByRole("article");
  await expect(cards.getByRole("heading", { level: 3 })).toHaveText(recentWork.map((card) => card.name.es));
  // The first one is Almario, the case of the studio's own app.
  await expect(cards.first().getByRole("heading", { level: 3 })).toHaveText("Almario");
  await expect(cards.first()).toContainText("Gestor de contraseñas de escritorio, local y compatible con KeePass.");
  await expect(cards.first().locator("span").first()).toHaveText("Desarrollo · Diseño");

  await cards.first().scrollIntoViewIfNeeded();
  for (const [index, card] of recentWork.entries()) {
    const article = cards.nth(index);
    // Six cards say "Ver proyecto": the name of each link says which, and the whole card is the link.
    const link = article.getByRole("link", { name: `Ver proyecto: ${card.name.es}`, exact: true });
    await expect(link).toHaveAttribute("href", `/portafolio/${card.slug.es}`);
    await expect(link).toHaveText("Ver proyecto");
    const picture = article.locator("img");
    await expect(picture).toHaveAttribute("loading", "lazy");
    await expect(picture).toHaveAttribute("alt", /\S/);
    const box = await picture.locator("xpath=..").boundingBox();
    expect((box?.width ?? 0) / (box?.height ?? 1), `${card.id}: 16:10`).toBeCloseTo(1.6, 1);
    // The optimizer serves the file of each pixel density (it refuses a width it does not know), and the cover loads.
    const files = ((await picture.getAttribute("srcset")) ?? "").split(", ").map((candidate) => candidate.split(" ")[0] ?? "");
    expect(files, `${card.id}: one file at 1x and one at 2x`).toHaveLength(2);
    for (const file of files) expect((await page.request.get(file)).status(), `${card.id}: ${file}`).toBe(200);
    await article.scrollIntoViewIfNeeded();
    await expect.poll(() => picture.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth), `${card.id}: its cover loads`).toBeGreaterThan(0);
    // Declared size: the page does not move while the picture loads.
    expect(Number(await picture.getAttribute("width"))).toBeGreaterThan(0);
    expect(Number(await picture.getAttribute("height"))).toBeGreaterThan(0);
  }
  // The first card is wide on a wide window: its picture beside its text.
  const first = cards.first();
  await first.scrollIntoViewIfNeeded();
  const [picture, text] = await Promise.all([first.locator(":scope > div").first().boundingBox(), first.locator(":scope > div").last().boundingBox()]);
  if (isWide(page.viewportSize()?.width)) expect(Math.abs((picture?.y ?? 0) - (text?.y ?? 99))).toBeLessThan(2);
  else expect(text?.y ?? 0).toBeGreaterThan((picture?.y ?? 0) + 100);

  // A click anywhere on the card opens the case: its link covers the card, picture included.
  await first.locator("img").scrollIntoViewIfNeeded();
  const cover = await first.locator("img").boundingBox();
  if (!cover) throw new Error("the first card has no picture on screen");
  await page.mouse.click(cover.x + cover.width / 2, cover.y + cover.height / 2);
  await expect(page).toHaveURL(/\/portafolio\/almario$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Almario");

  await page.goto("/en");
  const english = page.getByRole("region", { name: "Recent work." });
  await expect(english.getByRole("link", { name: "View all projects" })).toHaveAttribute("href", "/en/work");
  await expect(english.getByRole("article").getByRole("heading", { level: 3 })).toHaveText(recentWork.map((card) => card.name.en));
  await expect(english.getByRole("link", { name: `View project: ${recentWork[1]?.name.en}`, exact: true })).toHaveAttribute("href", `/en/work/${recentWork[1]?.slug.en}`);
});

test("RF-62: no picture of a case is on the first screen of the home page", async ({ page }) => {
  await page.goto("/");
  const fold = page.viewportSize()?.height ?? 0;
  const tops = await page.locator("main img").evaluateAll((all) => all.map((picture) => picture.getBoundingClientRect().top));
  for (const top of tops) expect(top).toBeGreaterThan(fold);
});

test("RF-53: what the studio can do, with its definition as text and its eight services as rows that are links", async ({ page }) => {
  await page.goto("/");
  const studio = page.getByRole("region", { name: "Qué podemos hacer por tu proyecto." });
  await expect(studio.getByText("Kardenum es un estudio independiente de desarrollo web, diseño, video y animación, con soluciones en Excel y servicios para Minecraft y Discord. Trabajamos en español y en inglés, y cada proyecto se cotiza a la medida.")).toBeVisible();
  await expect(studio.getByRole("link", { name: "Explorar todos los servicios" })).toHaveAttribute("href", "/servicios");

  const rows = studio.getByRole("listitem");
  await expect(rows).toHaveCount(8);
  await expect(rows.getByRole("heading", { level: 3 })).toHaveText(homeServices.map((service) => service.title.es));
  await expect(rows.getByRole("heading", { level: 3 })).toHaveText([
    "Sitios web",
    "Tiendas online",
    "Aplicaciones y software a la medida",
    "Soluciones en Excel",
    "Identidad visual y piezas gráficas",
    "Edición de video y animación 2D",
    "Plugins y servidores de Minecraft",
    "Bots y servidores de Discord",
  ]);
  // The whole row is the link: to the page of its service when that page is public and, if not, to the page of its line.
  const hrefs = await rows.evaluateAll((items) => items.map((item) => item.querySelector("a")?.getAttribute("href")));
  expect(hrefs).toEqual(
    homeServices.map((service) => {
      const line = LINES.find((candidate) => candidate.id === service.line);
      return service.subpage && isListed(service.subpage) ? service.subpage : line?.href;
    }),
  );
  // Whatever is public, the first one is the page of the Development line (websites have no page of their own) and the fourth one the Excel line.
  expect(hrefs[0]).toBe("/servicios/desarrollo");
  expect(hrefs[3]).toBe("/servicios/excel");
  await rows.first().scrollIntoViewIfNeeded();
  const row = await rows.first().boundingBox();
  const link = await rows.first().getByRole("link").boundingBox();
  expect(link?.width).toBeCloseTo(row?.width ?? 0, 0);

  // On a wide window the studio stays in place while the list goes by; on a phone it is one column.
  const text = studio.locator(".home-studio > div");
  expect(await text.evaluate((column) => getComputedStyle(column).position)).toBe(isWide(page.viewportSize()?.width) ? "sticky" : "static");
});

test("RF-54: how we work, four steps on ink, in four columns on a wide screen and one on a phone", async ({ page }) => {
  await page.goto("/");
  const process = page.getByRole("region", { name: "Cómo trabajamos." });
  expect(await process.evaluate((section) => getComputedStyle(section).backgroundColor)).toBe(INK);
  const steps = process.getByRole("listitem");
  await expect(steps.getByRole("heading", { level: 3 })).toHaveText(["Nos cuentas", "Cotización", "Producción", "Entrega"]);
  await expect(steps.locator("span")).toHaveText(["Paso 01", "Paso 02", "Paso 03", "Paso 04"]);
  await expect(steps.nth(3)).toContainText("Recibes el proyecto listo para usar y respaldado por 30 días de garantía.");
  // On ink the number is bronze, and each step starts with the bronze square and the line that joins it to the next.
  expect(await steps.first().locator("span").evaluate((number) => getComputedStyle(number).color)).toBe(BRONZE);
  expect(await steps.first().evaluate((step) => getComputedStyle(step, "::before").backgroundImage)).toContain("linear-gradient");

  await steps.first().scrollIntoViewIfNeeded();
  const tops = await steps.evaluateAll((all) => all.map((step) => Math.round(step.getBoundingClientRect().top)));
  const columns = new Set(await steps.evaluateAll((all) => all.map((step) => Math.round(step.getBoundingClientRect().left)))).size;
  if (isWide(page.viewportSize()?.width)) {
    expect(new Set(tops).size, "one row").toBe(1);
    expect(columns).toBe(4);
  } else if ((page.viewportSize()?.width ?? 0) < 640) {
    expect(new Set(tops).size, "one column").toBe(4);
    expect(columns).toBe(1);
  }
});

test("RF-55: four of the general questions, in native details, the first one open, and a link to all of them", async ({ page }) => {
  await page.goto("/");
  const questions = page.getByRole("region", { name: "Preguntas frecuentes." });
  const items = questions.locator("details");
  await expect(items.locator("summary")).toHaveText(["No tengo claro qué necesito. ¿Me pueden ayudar?", "Ya tengo un sitio web. ¿Lo pueden mejorar?", "¿Qué es un software a la medida?", "¿Qué cubre la garantía?"]);
  expect(await items.evaluateAll((all) => all.map((item) => (item as HTMLDetailsElement).open))).toEqual([true, false, false, false]);
  // The answers are the ones of the questions page, whole, and they are in the document even when folded.
  for (const [index, id] of homeFaqIds.entries()) {
    const faq = homeFaqs.find((candidate) => candidate.id === id);
    expect(await items.nth(index).locator("p").evaluate((answer) => answer.textContent)).toBe(faq?.answer.es);
  }
  await items.nth(3).locator("summary").click();
  await expect(items.nth(3).locator("p")).toBeVisible();

  await items.first().scrollIntoViewIfNeeded();
  const columns = new Set(await items.evaluateAll((all) => all.map((item) => Math.round(item.getBoundingClientRect().left)))).size;
  expect(columns).toBe(isWide(page.viewportSize()?.width) ? 2 : 1);

  const all = questions.getByRole("link", { name: "Ver todas las preguntas" });
  await expect(all).toHaveAttribute("href", "/preguntas-frecuentes");
});

test("RF-56: the closing band has two sides, the quote button and the three channels named over their links", async ({ page }) => {
  await page.goto("/");
  const closing = page.getByRole("region", { name: "Hablemos de tu proyecto." });
  const title = closing.getByRole("heading", { level: 2 });
  await expect(title).toHaveText("Hablemos de tu proyecto.");
  await expect(title.locator("span")).toHaveText("tu proyecto.");
  expect(await title.locator("span").evaluate((accent) => getComputedStyle(accent).color)).toBe(BRONZE);
  await expect(closing.getByText("No necesitas tenerlo todo definido. Cuéntanos la idea y te ayudamos a darle forma.")).toBeVisible();
  await expect(closing.getByText("Elige el canal de tu preferencia. Analizamos tu solicitud y respondemos con una cotización a la medida.")).toBeVisible();
  await expect(closing.getByRole("link", { name: "Cotizar proyecto", exact: true })).toHaveAttribute("href", "/contacto#cotizador");

  await closing.scrollIntoViewIfNeeded();
  const sides = await closing.locator(":scope > div").evaluateAll((all) => all.map((side) => Math.round(side.getBoundingClientRect().left)));
  expect(sides).toHaveLength(2);
  expect(new Set(sides).size, "two columns on a wide window, one on a phone").toBe(isWide(page.viewportSize()?.width) ? 2 : 1);

  const channels = closing.getByRole("list", { name: "¿Prefieres conversar primero?" }).getByRole("listitem");
  await expect(channels.locator(":scope > :first-child")).toHaveText(["WhatsApp", "Discord", "Correo"]);
  // WhatsApp leads to the quote form, which writes the message.
  await expect(channels.nth(0).getByRole("link", { name: "Escríbenos por WhatsApp" })).toHaveAttribute("href", "/contacto#cotizador");

  // Discord and e-mail are inert, and without the arrow of a link, while their data is pending in site.config.ts.
  const pending: [number, boolean][] = [
    [1, siteConfig.contact.discordInvite.status === "pending"],
    [2, siteConfig.contact.email.status === "pending"],
  ];
  for (const [index, isPending] of pending) {
    if (!isPending) continue;
    await expect(channels.nth(index).locator("a[href]")).toHaveCount(0);
    expect(await channels.nth(index).locator(":scope > :last-child").evaluate((item) => getComputedStyle(item, "::after").content)).toBe("none");
  }
  if (pending.some(([, isPending]) => isPending)) await expect(closing.getByText("[Canales por activar]")).toBeVisible();
});

test("RF-58: the carousel, its title and the buttons of the first screen are gone", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".carousel, [role=tablist]")).toHaveCount(0);
  await expect(page.getByText("Cinco líneas, un mismo criterio.")).toHaveCount(0);
  await expect(page.getByRole("main").getByRole("link", { name: "Ver servicios", exact: true })).toHaveCount(0);
  // "Trabajo reciente" is not on the page while the portfolio is hidden.
  if (!siteConfig.features.portfolio) await expect(page.getByRole("main").getByRole("link", { name: /portafolio/i })).toHaveCount(0);
});

// The body of the home page is drawn again in the browser (home-main.tsx, spec 014, decision 34):
// what the browser draws has to be what the server wrote, or React throws the page away and starts over.
test("the page the browser rebuilds is the one the server wrote", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error" || /hydrat/i.test(message.text())) problems.push(message.text().slice(0, 300));
  });
  page.on("pageerror", (error) => problems.push(error.message.slice(0, 300)));
  for (const path of ["/", "/en"]) {
    await page.goto(path, { waitUntil: "networkidle" });
    await page.locator("footer").scrollIntoViewIfNeeded();
  }
  expect(problems).toEqual([]);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the home page is whole: its six lines, its services, its questions and its closing band", async ({ page }) => {
    await page.goto("/");
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { level: 2 })).toHaveText([
      ...LINES.map((line) => line.title),
      ...(siteConfig.features.portfolio ? ["Trabajo reciente."] : []),
      "Qué podemos hacer por tu proyecto.",
      "Cómo trabajamos.",
      "Preguntas frecuentes.",
      "Hablemos de tu proyecto.",
    ]);
    // The cards of the recent work are there too, with their pictures.
    if (siteConfig.features.portfolio) await expect(main.locator("article img")).toHaveCount(recentWork.length);
    await expect(main.locator("[data-scene]")).toHaveCount(6);
    await expect(main.locator("details")).toHaveCount(4);
    // A question opens without script: it is a native control.
    await main.locator("details").nth(1).locator("summary").click();
    await expect(main.locator("details").nth(1).locator("p")).toBeVisible();
  });
});
