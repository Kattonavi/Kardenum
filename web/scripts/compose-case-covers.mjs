// The covers of the cases whose card shows several pictures together (round 5 mockups, "Trabajo
// reciente"): two screenshots mounted one over the other, the pages of a piece in a row, or one piece alone, on the
// dark box of the card, 16:10. Each cover is one file, so a card is one picture for the page: the
// home page shows six cards and its document has to fit in the first TCP flight.
//
// Not part of the build: run by hand when a cover changes, and the covers it writes are versioned.
//   node scripts/compose-case-covers.mjs <dir with the pictures of the cases> <out dir>
// The pictures are read by the id of each case, which is the name of its folder in src/assets/cases
// and the prefix of its files. The id of a reserved case never names its client.
// It uses the sharp that Next brings (it is not a dependency of the site): found in the pnpm store.
import { mkdirSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const webDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const store = path.join(webDir, "node_modules", ".pnpm");
const sharp = createRequire(import.meta.url)(path.join(store, readdirSync(store).find((name) => name.startsWith("sharp@")), "node_modules", "sharp"));

const WIDTH = 1600;
const HEIGHT = 1000;
/** Room around the box while composing: a picture or its shadow may go past the edge, and the box cuts it. */
const MARGIN = 400;
const BOX = "#22211f";
const RULE = "#3a3936";

/** A picture at a width, with its shadow under it: what to lay on the canvas, by the corner of the picture. */
async function layer(file, width, { rule = 0, blur = 24, drop = 24 } = {}) {
  let picture = sharp(file).resize({ width: Math.round(width) });
  if (rule > 0) picture = picture.extend({ top: rule, bottom: rule, left: rule, right: rule, background: RULE });
  const { data, info } = await picture.png().toBuffer({ resolveWithObject: true });
  const pad = blur * 3;
  const shadow = await sharp({ create: { width: info.width + pad * 2, height: info.height + pad * 2, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: { create: { width: info.width, height: info.height, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0.5 } } }, left: pad, top: pad }])
    .png()
    .toBuffer()
    .then((buffer) => sharp(buffer).blur(blur).png().toBuffer());
  return { width: info.width, height: info.height, place: (left, top) => [{ input: shadow, left: Math.round(left - pad), top: Math.round(top - pad + drop) }, { input: data, left: Math.round(left), top: Math.round(top) }] };
}

async function write(out, layers) {
  const canvas = await sharp({ create: { width: WIDTH + MARGIN * 2, height: HEIGHT + MARGIN * 2, channels: 4, background: BOX } })
    .composite(layers.map((item) => ({ ...item, left: item.left + MARGIN, top: item.top + MARGIN })))
    .png()
    .toBuffer();
  const info = await sharp(canvas).extract({ left: MARGIN, top: MARGIN, width: WIDTH, height: HEIGHT }).webp({ quality: 84, effort: 6 }).toFile(out);
  console.log(`${path.basename(out)} ${info.width}x${info.height} ${Math.round(info.size / 1024)} KB`);
}

/** Two screenshots: the first at the left, the second over it at the right, lower. */
async function mounted(out, first, second, secondTop) {
  const back = await layer(first, WIDTH * 0.72, { rule: 1 });
  const front = await layer(second, WIDTH * 0.5, { rule: 1 });
  await write(out, [...back.place(WIDTH * 0.06, HEIGHT * 0.09), ...front.place(WIDTH * 0.95 - front.width, HEIGHT * secondTop)]);
}

/** The pages of a piece in a row, centred, one up and one down. */
async function row(out, files, widths, gap, shift) {
  const pages = await Promise.all(files.map((file, index) => layer(file, WIDTH * widths[index], { blur: 20, drop: 20 })));
  const total = pages.reduce((sum, page) => sum + page.width, 0) + WIDTH * gap * (pages.length - 1);
  let left = (WIDTH - total) / 2;
  const layers = [];
  for (const [index, page] of pages.entries()) {
    layers.push(...page.place(left, (HEIGHT - page.height) / 2 + page.height * shift * (index % 2 === 0 ? 1 : -1)));
    left += page.width + WIDTH * gap;
  }
  await write(out, layers);
}

/** One piece alone, centred, at a share of the height of the box. */
async function centred(out, file, share) {
  const { width, height } = await sharp(file).metadata();
  const piece = await layer(file, (HEIGHT * share * width) / height, { blur: 20, drop: 20 });
  await write(out, piece.place((WIDTH - piece.width) / 2, (HEIGHT - piece.height) / 2));
}

const [, , from, to] = process.argv;
if (!from || !to) throw new Error("usage: node scripts/compose-case-covers.mjs <dir with the pictures> <out dir>");
mkdirSync(to, { recursive: true });
const picture = (folder, name) => path.join(from, folder, name);

await mounted(path.join(to, "sistema-excel-portada.webp"), picture("sistema-excel", "sistema-excel-cierre-diario.webp"), picture("sistema-excel", "sistema-excel-cierre-de-mes.webp"), 0.34);
await mounted(path.join(to, "plataforma-minecraft-portada.webp"), picture("plataforma-minecraft", "plataforma-minecraft-web-servidor.webp"), picture("plataforma-minecraft", "plataforma-minecraft-panel-inicio.webp"), 0.36);
await mounted(path.join(to, "sistema-discord-portada.webp"), picture("sistema-discord", "sistema-discord-bienvenida.webp"), picture("sistema-discord", "sistema-discord-tickets.webp"), 0.44);
await row(path.join(to, "menu-la-gran-taquiza-portada.webp"), [1, 2, 3, 4, 5].map((page) => picture("menu-la-gran-taquiza", `menu-la-gran-taquiza-${page}.webp`)), [0.21, 0.21, 0.21, 0.21, 0.21], 0.02, 0.06);
// The four social media pieces are a case each (spec 014, decision 42): the piece alone, centred.
for (const [id, file] of [
  ["feria-de-pensiones", "piezas-redes-feria-pensiones.webp"],
  ["dia-mundial-del-agua", "piezas-redes-dia-del-agua.webp"],
  ["jornada-de-vacunacion", "piezas-redes-vacunacion.webp"],
  ["concurso-de-debate", "piezas-redes-concurso-debate.webp"],
]) {
  await centred(path.join(to, `${id}-portada.webp`), picture(id, file), 0.84);
}
