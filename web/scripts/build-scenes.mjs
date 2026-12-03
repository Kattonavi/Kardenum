// Compiles the scenes (spec 014, RF-30 to RF-34; decision 18): node scripts/build-scenes.mjs [--check]
//
// A scene is a drawing made of many small boxes. Its source, in web/scenes/<line>.<layout>.html, is
// written the way a drawing is easiest to read and to change: each box with its own inline style
// and its words inside it. That form cannot be published (the content policy of the site blocks
// inline styles, and the words of a scene must not be text of the page), so this script turns
// each source into the two things the site uses:
//
// - src/components/scenes/scene-bodies.generated.ts: the boxes of each scene as one fixed piece of
//   HTML with no attributes at all. Next writes every page twice (the HTML and the data it sends
//   along), and a skeleton of bare tags is what compresses best in both copies.
// - src/app/scenes.generated.css: the style of each box, found by its place in the scene
//   (:nth-child), and its words, drawn by the stylesheet in the language of the page.
//
// Attributes of a box in a source:
//   style   its look. Animations go here too: they are moved to the part of the sheet that only
//           applies to visitors who did not ask for reduced motion.
//   en      its words in English, when they are not the same in both languages.
//
// --check compiles in memory and fails if the generated files are not the ones on disk
// (src/lib/scenes.test.ts runs it in every build): the generated files are never edited by hand.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const webDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = path.join(webDir, "scenes");
const cssFile = path.join(webDir, "src", "app", "scenes.generated.css");
const bodiesFile = path.join(webDir, "src", "components", "scenes", "scene-bodies.generated.ts");

/** The layouts of a scene: the wide one, and the narrow one a phone gets. */
export const LAYOUTS = ["wide", "narrow"];

// ---------------------------------------------------------------------------------------------
// Reading a source
// ---------------------------------------------------------------------------------------------

const ENTITIES = { "&lt;": "<", "&gt;": ">", "&amp;": "&", "&quot;": '"', "&#39;": "'", "&nbsp;": " " };
const decode = (text) => text.replace(/&(?:lt|gt|amp|quot|#39|nbsp);/g, (entity) => ENTITIES[entity]);

function attributesOf(source) {
  const attributes = {};
  for (const match of source.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)) attributes[match[1]] = decode(match[2] ?? "");
  return attributes;
}

/**
 * A source as a tree of boxes. The format is the small part of HTML the scenes need: elements
 * with double-quoted attributes, text and comments. An <svg> is kept whole, as it is written.
 */
export function parse(source, file) {
  const root = { tag: "scene", attributes: {}, children: [] };
  const stack = [root];
  const pattern = /<!--[\s\S]*?-->|<svg\b([^>]*)>[\s\S]*?<\/svg>|<\/([\w-]+)>|<([\w-]+)((?:\s+[\w:-]+(?:="[^"]*")?)*)\s*>|([^<]+)/g;
  for (const match of source.matchAll(pattern)) {
    const parent = stack.at(-1);
    const [whole, svgAttributes, closing, opening, openingAttributes, text] = match;
    if (whole.startsWith("<!--")) continue;
    if (svgAttributes !== undefined) {
      const attributes = attributesOf(svgAttributes);
      // The style of the drawing goes to the sheet like any other; the rest of it is written as is.
      const raw = whole.replace(/\sstyle="[^"]*"/, "").replace(/>\s+</g, "><").replace(/\s+/g, " ");
      parent.children.push({ tag: "svg", attributes, children: [], raw });
    } else if (closing) {
      const open = stack.pop();
      if (!open || open.tag !== closing) throw new Error(`${file}: </${closing}> closes <${open?.tag}>`);
    } else if (opening === "br") {
      // A line break inside a few words: written as it is, it has nothing to close.
      parent.children.push({ tag: "br", attributes: {}, children: [], raw: "<br>" });
    } else if (opening) {
      const node = { tag: opening, attributes: attributesOf(openingAttributes), children: [] };
      parent.children.push(node);
      stack.push(node);
    } else if (text !== undefined) {
      // White space with a line break in it is the indentation of the source, not a word.
      if (text.trim() === "" && text.includes("\n")) continue;
      parent.children.push({ tag: "#text", text: decode(text.replace(/\s*\n\s*/g, " ")) });
    }
  }
  if (stack.length !== 1 || root.children.length !== 1 || root.children[0].tag !== "scene") {
    throw new Error(`${file}: a scene source is one <scene> element, closed`);
  }
  return root.children[0];
}

// ---------------------------------------------------------------------------------------------
// From the tree of the source to boxes with their facets
// ---------------------------------------------------------------------------------------------

const declarationsOf = (style = "") =>
  style
    .split(";")
    .map((declaration) => declaration.trim())
    .filter(Boolean)
    .map((declaration) => {
      const colon = declaration.indexOf(":");
      return [declaration.slice(0, colon).trim().toLowerCase(), declaration.slice(colon + 1).trim().replace(/#[0-9A-Fa-f]{3,8}\b/g, (color) => color.toLowerCase())];
    });

const write = (declarations) => declarations.map(([property, value]) => `${property}: ${value};`).join(" ");

/** Elements that are inline unless their style says otherwise; every box of a scene is a block by default. */
const INLINE_TAGS = new Set(["span", "b", "i", "em", "strong", "#text"]);

/**
 * A box of a scene:
 * - look: its style without the animations,
 * - motion: its animations,
 * - words: what it says, in Spanish and (only when different) in English,
 * - raw: the drawing of an <svg>, written whole,
 * - boxes: the boxes inside it.
 */
function boxOf(node, file) {
  if (node.tag === "#text") return { look: "display: inline;", motion: "", words: { es: node.text }, boxes: [] };

  const declarations = declarationsOf(node.attributes.style);
  const moving = declarations.filter(([property]) => property.startsWith("animation"));
  const still = declarations.filter(([property]) => !property.startsWith("animation"));
  const positioned = still.some(([property, value]) => property === "position" && value === "absolute");
  if (INLINE_TAGS.has(node.tag) && !positioned && !still.some(([property]) => property === "display")) still.unshift(["display", "inline"]);

  const box = { look: write(still), motion: write(moving), boxes: [] };
  if (node.raw) return { ...box, raw: node.raw };

  const texts = node.children.filter((child) => child.tag === "#text");
  if (texts.length === 1 && node.children.length === 1) {
    box.words = { es: texts[0].text, ...(node.attributes.en !== undefined && node.attributes.en !== texts[0].text ? { en: node.attributes.en } : {}) };
    return box;
  }
  if (node.attributes.en !== undefined) throw new Error(`${file}: "en" is for a box that holds only words ("${node.attributes.en}")`);
  box.boxes = node.children.map((child) => boxOf(child, file));
  return box;
}

/** Everything inside a box, as one text: two boxes with the same one are drawn by the same rules. */
const insideOf = (box) => JSON.stringify([box.words ?? null, box.raw ?? null, box.boxes.map((child) => [child.look, child.motion, insideOf(child)])]);

const skeletonOf = (box) => box.raw ?? `<i>${box.boxes.map(skeletonOf).join("")}</i>`;

// ---------------------------------------------------------------------------------------------
// Selectors: a box is found by its place among its siblings
// ---------------------------------------------------------------------------------------------

/** The shortest :nth-child() selector for these places (1-based, in order) among `total` siblings. */
export function placeSelector(places, total, tag = "*") {
  // The name of the tag goes first whenever it is known: a browser files a rule by the last thing
  // its selector names, and a rule that names nothing there is tried on every element of the page.
  const name = tag === "*" ? "" : tag;
  if (places.length === total) return `>${tag}`;
  const [first] = places;
  const last = places.at(-1);
  if (places.length === 1) return `>${name}:nth-child(${first})`;
  const step = places[1] - first;
  const even = places.every((place, index) => index === 0 || place - places[index - 1] === step);
  if (!even) return `>${name}:is(${places.map((place) => `:nth-child(${place})`).join(",")})`;
  const from = step === 1 ? (first === 1 ? "" : `:nth-child(n+${first})`) : `:nth-child(${step}n+${first})`;
  const until = last + step > total ? "" : `:nth-child(-n+${last})`;
  return `>${name}${from}${until}`;
}

/** The tag these boxes are written with, when they all share it (a box is an <i>; a drawing, an <svg>). */
const tagOf = (boxes, places) => {
  const tags = new Set(places.map((place) => (boxes[place - 1].raw ? (boxes[place - 1].raw.startsWith("<svg") ? "svg" : "br") : "i")));
  return tags.size === 1 ? [...tags][0] : "*";
};

/** Groups the places of the boxes by the value `key` gives each one; boxes with no value are left out. */
function groupPlaces(boxes, key) {
  const groups = new Map();
  boxes.forEach((box, index) => {
    const value = key(box);
    if (!value) return;
    if (!groups.has(value)) groups.set(value, []);
    groups.get(value).push(index + 1);
  });
  return groups;
}

/** A word as a CSS string: quotes and backslashes are written as escapes, so the string never holds a bare quote. */
const cssString = (text) => `"${text.replace(/[\\"]/g, (character) => `\\${character.charCodeAt(0).toString(16)} `)}"`;

/**
 * The rules of the boxes inside `box`, found from `selector`. Siblings that look the same share
 * one rule, and siblings that are the same inside are described once.
 */
function rulesOf(box, selector, rules) {
  const total = box.boxes.length;
  const place = (places) => placeSelector(places, total, tagOf(box.boxes, places));
  for (const [look, places] of groupPlaces(box.boxes, (child) => child.look)) rules.look.push(`${selector}${place(places)} { ${look} }`);
  for (const [motion, places] of groupPlaces(box.boxes, (child) => child.motion)) {
    const rule = `${selector}${place(places)} { ${motion} }`;
    (motion.includes("animation-timeline") ? rules.entrance : rules.motion).push(rule);
  }
  for (const [, places] of groupPlaces(box.boxes, insideOf)) {
    const child = box.boxes[places[0] - 1];
    const childSelector = `${selector}${place(places)}`;
    if (child.words) {
      const target = `${childSelector}::before`;
      if (child.words.en === undefined) rules.wordsAny.push(`${target} { content: ${cssString(child.words.es)}; }`);
      else {
        rules.wordsEs.push(`${target} { content: ${cssString(child.words.es)}; }`);
        rules.wordsEn.push(`:lang(en) ${target} { content: ${cssString(child.words.en)}; }`);
      }
    }
    if (child.boxes.length > 0) rulesOf(child, childSelector, rules);
  }
}

// ---------------------------------------------------------------------------------------------
// The two generated files
// ---------------------------------------------------------------------------------------------

const indent = (lines, spaces) => lines.map((line) => `${" ".repeat(spaces)}${line}`);

export function compile(sources) {
  const rules = { frame: [], look: [], motion: [], entrance: [], wordsAny: [], wordsEs: [], wordsEn: [] };
  const bodies = {};

  for (const { line, layout, file, source } of sources) {
    const scene = parse(source, file);
    const root = { boxes: scene.children.map((child) => boxOf(child, file)) };
    const selector = `.sv-${line}-${layout}`;
    if (scene.attributes.style) rules.frame.push(`${selector} { ${write(declarationsOf(scene.attributes.style))} }`);
    rulesOf(root, selector, rules);
    bodies[line] = { ...bodies[line], [layout]: root.boxes.map(skeletonOf).join("") };
  }

  const css = [
    "/*",
    " * GENERATED by scripts/build-scenes.mjs from web/scenes/*.html. Do not edit: change the source of",
    " * the scene and run `node scripts/build-scenes.mjs` (src/lib/scenes.test.ts fails if this file is",
    " * not the one the sources give). What the rules are and why they look like this is explained there.",
    " */",
    "@layer components {",
    "  /* frames: the box of each layout of each scene */",
    ...indent(rules.frame, 2),
    "",
    "  /* looks: each box, found by its place in the scene */",
    ...indent(rules.look, 2),
    "",
    "  /* words: any language */",
    ...indent(rules.wordsAny, 2),
    "",
    "  /* words: es */",
    ...indent(rules.wordsEs, 2),
    "",
    "  /* words: en */",
    ...indent(rules.wordsEn, 2),
    "  /* words: end */",
    "",
    "  /* movement: only for visitors who did not ask for reduced motion (the rest is the finished drawing) */",
    "  @media (prefers-reduced-motion: no-preference) {",
    ...indent(rules.motion, 4),
    "",
    "    /* The pause control of the page: a scene loses its movement and shows its finished drawing. */",
    "    body:has(.motion-toggle > input:checked) .scene-frame i { animation-name: none; }",
    "",
    "    /* The entrance follows the scroll, where the browser knows how. */",
    "    @supports (animation-timeline: view()) {",
    ...indent(rules.entrance, 6),
    "    }",
    "  }",
    "}",
    "",
  ].join("\n");

  const ts = [
    "// GENERATED by scripts/build-scenes.mjs from web/scenes/*.html. Do not edit: change the source of the",
    "// scene and run `node scripts/build-scenes.mjs`.",
    "",
    "/** The boxes of each compiled scene, by layout: bare tags, styled by their place (src/app/scenes.generated.css). */",
    `export const SCENE_BODIES = ${JSON.stringify(bodies, null, 2)} as const;`,
    "",
  ].join("\n");

  return { css, ts };
}

/** The sources on disk: scenes/<line>.<layout>.html. */
export function readSources() {
  return readdirSync(sourceDir)
    .filter((name) => name.endsWith(".html"))
    .sort()
    .map((name) => {
      const [line, layout] = name.split(".");
      if (!LAYOUTS.includes(layout)) throw new Error(`scenes/${name}: the layout of a scene is one of ${LAYOUTS.join(", ")}`);
      return { line, layout, file: `scenes/${name}`, source: readFileSync(path.join(sourceDir, name), "utf8") };
    });
}

/** The generated files that are not what the sources give (none, when everything is up to date). */
export function staleFiles() {
  const { css, ts } = compile(readSources());
  const read = (file) => readFileSync(file, "utf8").replaceAll("\r\n", "\n");
  return [
    [cssFile, css],
    [bodiesFile, ts],
  ]
    .filter(([file, expected]) => read(file) !== expected)
    .map(([file]) => path.relative(webDir, file).replaceAll("\\", "/"));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv.includes("--check")) {
    const stale = staleFiles();
    if (stale.length > 0) {
      console.error(`Out of date: ${stale.join(", ")}. Run: node scripts/build-scenes.mjs`);
      process.exit(1);
    }
    console.log("The generated scenes are up to date.");
  } else {
    const { css, ts } = compile(readSources());
    writeFileSync(cssFile, css);
    writeFileSync(bodiesFile, ts);
    console.log(`scenes: ${cssFile} (${css.length} bytes) and ${bodiesFile} (${ts.length} bytes)`);
  }
}
