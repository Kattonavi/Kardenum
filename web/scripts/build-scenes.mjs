// Compiles the scenes (spec 014, RF-30 to RF-34; decision 18): node scripts/build-scenes.mjs [--check]
//
// A scene is a drawing made of many small boxes. Its sources, web/scenes/<line>.wide.html and
// web/scenes/<line>.narrow.html, are written the way a drawing is easiest to read and to change:
// each box with its own inline style and its words inside it, as in the approved mockups. That
// form cannot be published (the content policy of the site blocks inline styles, and the words of
// a scene must not be text of the page), so this script turns the sources of each line into the
// two things the site uses:
//
// - its entry in src/components/scenes/scene-bodies.generated.ts: the boxes of the scene as one
//   fixed piece of HTML with no attributes at all. Next writes every page twice (the HTML and the
//   data it sends along), and a skeleton of bare tags is what compresses best in both copies.
// - src/app/scenes/<line>.generated.css: the style of each box, found by its place in the scene
//   (:nth-child), and its words, drawn by the stylesheet in the language of the page. One sheet
//   per line, so a page loads only the scenes it shows, and all.generated.css with the six of
//   them for a page that shows them all. Each sheet starts with a copy of what every scene shares
//   (src/app/scenes.css: the box of a drawing, the keyframes, the rule that pauses them), so a
//   page links one sheet for its scenes: the bundler gives a file of its own to every sheet two
//   pages share, and each sheet a page links is a request and three mentions in its document.
// - public/scenes/all.<hash>.css: the sheet of the six scenes without comments or spaces, which
//   the pages that show them all link from their body, after their first screen (ScenesSheet): 18 KB
//   that would otherwise hold the first paint back. src/components/scenes/scenes-sheet.generated.ts
//   has its address, and src/app/scenes/boxes.generated.css the place each drawing keeps until then.
//
// The two layouts of a scene share one skeleton. Its pieces are the ones of the wide layout,
// followed by the ones only the narrow layout has; a piece that is the same in both (the same
// boxes with the same words) is written once and only moves. The narrow layout applies on a
// phone, and only where the scene is free to take its own shape (the class sv--fluid).
//
// Attributes of a box in a source:
//   style   its look. Animations go here too: they are moved to the part of the sheet that only
//           applies to visitors who did not ask for reduced motion.
//   en      its words in English, when they are not the same in both languages.
//
// --check compiles in memory and fails if the generated files are not the ones on disk
// (src/lib/scenes.test.ts runs it in every build): the generated files are never edited by hand.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const webDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = path.join(webDir, "scenes");
const BODIES_FILE = "src/components/scenes/scene-bodies.generated.ts";
const SHARED_FILE = "src/app/scenes.css";
const BOXES_FILE = "src/app/scenes/boxes.generated.css";
const SHEET_URL_FILE = "src/components/scenes/scenes-sheet.generated.ts";
const sheetFile = (line) => `src/app/scenes/${line}.generated.css`;

/** The layouts of a scene: the wide one, and the narrow one a phone gets. */
export const LAYOUTS = ["wide", "narrow"];
/** Where the narrow layout applies: under the width where a line screen puts the scene beside its text. */
const NARROW = "(width < 48rem)";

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
  const root = { tag: "#root", attributes: {}, children: [] };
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

const emptyRules = () => ({ frame: [], look: [], motion: [], entrance: [], wordsAny: [], wordsEs: [], wordsEn: [], narrowLook: [], narrowMotion: [], narrowEntrance: [] });

/** Rules that give `value(box)` to the boxes inside `box`, one per group of boxes with the same value. */
function facetRules(box, selector, value, add) {
  const total = box.boxes.length;
  for (const [text, places] of groupPlaces(box.boxes, value)) add(text, `${selector}${placeSelector(places, total, tagOf(box.boxes, places))} { ${text} }`);
}

/**
 * The rules of the boxes inside `box`, found from `selector`. Siblings that look the same share
 * one rule, and siblings that are the same inside are described once.
 */
function rulesOf(box, selector, rules) {
  const total = box.boxes.length;
  facetRules(box, selector, (child) => child.look, (_, rule) => rules.look.push(rule));
  facetRules(box, selector, (child) => child.motion, (motion, rule) => (motion.includes("animation-timeline") ? rules.entrance : rules.motion).push(rule));
  for (const [, places] of groupPlaces(box.boxes, insideOf)) {
    const child = box.boxes[places[0] - 1];
    const childSelector = `${selector}${placeSelector(places, total, tagOf(box.boxes, places))}`;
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
// The two layouts of a scene in one skeleton
// ---------------------------------------------------------------------------------------------

/**
 * The look of a piece in the narrow layout, written over its look in the wide one: what the wide
 * look sets and the narrow one does not goes back to its initial value first.
 */
function overLook(wide, narrow) {
  const named = new Set(declarationsOf(narrow).map(([property]) => property));
  const undone = declarationsOf(wide)
    .filter(([property]) => !named.has(property))
    .map(([property]) => [property, "initial"]);
  return write([...undone, ...declarationsOf(narrow)]);
}

const shown = (look) => (declarationsOf(look).some(([property]) => property === "display") ? look : `display: block; ${look}`.trim());

/** The pieces of a line, its two layouts merged, and the rules that tell them apart. */
function sceneOf(line, layouts) {
  const rules = emptyRules();
  const selector = `.sv-${line}`;
  const wide = layouts.wide.scene.children.map((child) => boxOf(child, layouts.wide.file));
  const narrow = layouts.narrow ? layouts.narrow.scene.children.map((child) => boxOf(child, layouts.narrow.file)) : null;

  rules.frame.push(`${selector} { ${write(declarationsOf(layouts.wide.scene.attributes.style))} }`);

  // Each piece of the narrow layout is one of the wide layout (the same inside) or a piece of its own.
  const taken = new Set();
  const pieces = wide.map((box) => ({ box, narrow: null }));
  for (const box of narrow ?? []) {
    const twin = wide.findIndex((candidate, index) => !taken.has(index) && insideOf(candidate) === insideOf(box));
    if (twin === -1) pieces.push({ box: { ...box, look: "display: none;", motion: "" }, narrow: box });
    else {
      taken.add(twin);
      pieces[twin].narrow = box;
    }
  }

  const root = { boxes: pieces.map((piece) => piece.box) };
  rulesOf(root, selector, rules);

  if (narrow) {
    const fluid = `.sv--fluid${selector}`;
    rules.narrowLook.push(`${fluid} { ${write(declarationsOf(layouts.narrow.scene.attributes.style))} }`);
    const there = {
      boxes: pieces.map((piece, index) => {
        if (!piece.narrow) return { raw: piece.box.raw, look: "display: none;", motion: "" };
        const own = index >= wide.length;
        return {
          raw: piece.box.raw,
          look: own ? shown(piece.narrow.look) : piece.narrow.look === piece.box.look ? "" : overLook(piece.box.look, piece.narrow.look),
          motion: own || piece.narrow.motion !== piece.box.motion ? piece.narrow.motion : "",
        };
      }),
    };
    facetRules(there, fluid, (piece) => piece.look, (_, rule) => rules.narrowLook.push(rule));
    facetRules(there, fluid, (piece) => piece.motion, (motion, rule) => (motion.includes("animation-timeline") ? rules.narrowEntrance : rules.narrowMotion).push(rule));
  }

  return { body: root.boxes.map(skeletonOf).join(""), rules };
}

// ---------------------------------------------------------------------------------------------
// The generated files
// ---------------------------------------------------------------------------------------------

const indent = (lines, spaces) => lines.map((line) => `${" ".repeat(spaces)}${line}`);
const block = (open, lines, spaces) => (lines.length > 0 ? [`${" ".repeat(spaces)}${open} {`, ...indent(lines, spaces + 2), `${" ".repeat(spaces)}}`] : []);

/** The rules of the drawing of one line. */
function drawingOf(line, rules) {
  return [
    `/* ---------- drawing: ${line} (web/scenes/${line}.wide.html and .narrow.html) ---------- */`,
    "@layer components {",
    "  /* frame: the box of the scene */",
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
    "  /* narrow layout: on a phone, where the scene is free to take its own shape */",
    ...block(`@media ${NARROW}`, rules.narrowLook, 2),
    "",
    "  /* movement: only for visitors who did not ask for reduced motion (the rest is the finished drawing) */",
    "  @media (prefers-reduced-motion: no-preference) {",
    ...indent(rules.motion, 4),
    ...block(`@media ${NARROW}`, rules.narrowMotion, 4),
    "",
    "    /* The entrance follows the scroll, where the browser knows how. */",
    "    @supports (animation-timeline: view()) {",
    ...indent(rules.entrance, 6),
    ...block(`@media ${NARROW}`, rules.narrowEntrance, 6),
    "    }",
    "  }",
    "}",
    "",
  ].join("\n");
}

/** A sheet a page imports: what every scene shares, then the drawings it is for. */
function sheetOf(shared, drawings) {
  return [
    "/*",
    " * GENERATED by scripts/build-scenes.mjs. Do not edit: change src/app/scenes.css (the shared part) or",
    " * the source of the scene (web/scenes) and run `node scripts/build-scenes.mjs`. src/lib/scenes.test.ts",
    " * fails if this file is not the one they give.",
    " */",
    "/* ---------- shared: a copy of src/app/scenes.css ---------- */",
    shared.replace(/^\/\*[\s\S]*?\*\/\n/, "").trim(),
    "",
    ...drawings,
  ].join("\n");
}

/**
 * A sheet as small as it can be written: no comments, no space that separates nothing. Strings
 * stay as they are (the words of a scene are strings: "Carrito: 2" keeps its space), and so does
 * the space of a selector (".sv :where(i)") and of a calculation.
 */
export function minify(css) {
  // Strings and comments are found in one pass, whichever starts first: a quote inside a comment
  // does not open a string, and what looks like a comment inside a string is part of the word.
  const squeeze = (code) =>
    code
      .replace(/\s+/g, " ")
      .replace(/ ?([{};,>]) ?/g, "$1")
      .replace(/: /g, ":")
      .replace(/;}/g, "}");
  const out = [];
  let code = "";
  for (const [index, part] of css.split(/("(?:[^"\\]|\\.)*"|\/\*[\s\S]*?\*\/)/).entries()) {
    if (index % 2 === 0) code += part;
    // A comment leaves a space where it was; the code around it is squeezed as one piece.
    else if (part.startsWith("/*")) code += " ";
    else {
      out.push(squeeze(code), part);
      code = "";
    }
  }
  out.push(squeeze(code));
  return out.join("").trim();
}

/**
 * The place of each drawing before its sheet arrives (src/app/globals.css imports this): the
 * sheet of the six scenes is linked after the first screen of its page, so it does not hold the
 * first paint back, and until it lands a scene keeps its box, in the proportion of its layout,
 * and shows nothing. The sheet of the drawings turns it on (src/app/scenes.css).
 */
function boxesOf(narrowFrames) {
  return [
    "/*",
    " * GENERATED by scripts/build-scenes.mjs. Do not edit: the proportions come from the sources of the",
    " * scenes (web/scenes). The place of each drawing before the sheet that draws it arrives.",
    " */",
    "@layer components {",
    "  .sv { aspect-ratio: 16 / 11.5; content-visibility: hidden; }",
    "  .scene-frame { aspect-ratio: 16 / 10; overflow: hidden; }",
    ...block(`@media ${NARROW}`, narrowFrames, 2),
    "}",
    "",
  ].join("\n");
}

/** The file the pages link for the six scenes: named after its content, so it can be kept forever by the browser. */
const publicSheet = (content) => `public/scenes/all.${createHash("sha256").update(content).digest("hex").slice(0, 10)}.css`;

/**
 * The generated files, by their path inside web/: one sheet per line, one with all of them (and
 * its small copy, the one the pages link), the place of each drawing, and the bodies. `shared` is
 * the text of src/app/scenes.css.
 */
export function compile(sources, shared = "") {
  const lines = new Map();
  for (const { line, layout, file, source } of sources) lines.set(line, { ...lines.get(line), [layout]: { file, scene: parse(source, file) } });

  /** @type {Record<string, string>} */
  const files = {};
  /** @type {Record<string, string>} */
  const bodies = {};
  /** @type {Record<string, string>} */
  const drawings = {};
  const narrowFrames = [];
  for (const [line, layouts] of [...lines].sort(([a], [b]) => a.localeCompare(b))) {
    if (!layouts.wide) throw new Error(`scenes/${line}.narrow.html has no wide layout beside it`);
    const { body, rules } = sceneOf(line, layouts);
    bodies[line] = body;
    drawings[line] = drawingOf(line, rules);
    files[sheetFile(line)] = sheetOf(shared, [drawings[line]]);
    // The proportion of the narrow layout: the first declaration of its frame.
    const narrowFrame = rules.narrowLook.find((rule) => rule.startsWith(`.sv--fluid.sv-${line} {`));
    const proportion = narrowFrame?.match(/aspect-ratio: [^;]+;/)?.[0];
    if (proportion) narrowFrames.push(`.sv--fluid.sv-${line} { ${proportion} }`);
  }
  const all = sheetOf(shared, Object.values(drawings));
  files[sheetFile("all")] = all;
  const small = minify(all);
  files[publicSheet(small)] = small;
  files[BOXES_FILE] = boxesOf(narrowFrames);
  files[SHEET_URL_FILE] = [
    "// GENERATED by scripts/build-scenes.mjs. Do not edit: run `node scripts/build-scenes.mjs`.",
    "",
    "/** Address of the sheet of the six scenes (public/scenes): src/app/scenes/all.generated.css, without comments or spaces. */",
    `export const ALL_SCENES_SHEET = "${publicSheet(small).replace(/^public/, "")}";`,
    "",
  ].join("\n");
  files[BODIES_FILE] = [
    "// GENERATED by scripts/build-scenes.mjs from web/scenes/*.html. Do not edit: change the source of the",
    "// scene and run `node scripts/build-scenes.mjs`.",
    "",
    "/** The boxes of each scene: bare tags, styled and worded by their place (src/app/scenes/<line>.generated.css). */",
    `export const SCENE_BODIES = ${JSON.stringify(bodies, null, 2)} as const;`,
    "",
  ].join("\n");
  return files;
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

/** What every scene shares, written by hand: the first part of every generated sheet. */
export const readShared = () => readFileSync(path.join(webDir, SHARED_FILE), "utf8").replaceAll("\r\n", "\n");

/** The generated files that are not what the sources give (none, when everything is up to date). */
export function staleFiles() {
  const read = (file) => {
    try {
      return readFileSync(path.join(webDir, file), "utf8").replaceAll("\r\n", "\n");
    } catch {
      return null;
    }
  };
  return Object.entries(compile(readSources(), readShared()))
    .filter(([file, expected]) => read(file) !== expected)
    .map(([file]) => file);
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
    const files = compile(readSources(), readShared());
    for (const [file, content] of Object.entries(files)) {
      mkdirSync(path.dirname(path.join(webDir, file)), { recursive: true });
      writeFileSync(path.join(webDir, file), content);
      console.log(`scenes: ${file} (${content.length} bytes)`);
    }
    // The sheet the pages link is named after its content: the one of the last run is not this one any more.
    const publicDir = path.join(webDir, "public", "scenes");
    for (const name of readdirSync(publicDir)) {
      if (!(`public/scenes/${name}` in files)) {
        rmSync(path.join(publicDir, name));
        console.log(`scenes: removed public/scenes/${name}`);
      }
    }
  }
}
