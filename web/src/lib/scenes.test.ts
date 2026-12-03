import assert from "node:assert/strict";
import { test } from "node:test";
import { compile, minify, placeSelector, staleFiles } from "../../scripts/build-scenes.mjs";

// The compiled scenes (spec 014, RF-30 to RF-34; scripts/build-scenes.mjs): a scene is written as
// two sources with inline styles and its words inside, one per layout, and the site uses what the
// compiler makes of them.

test("the generated scenes are the ones their sources give: nobody edited them by hand, nobody forgot to compile", () => {
  assert.deepEqual(staleFiles(), [], "run: node scripts/build-scenes.mjs");
});

// A scene with two pieces: a main one and a floating one. On a phone the main piece is another
// drawing, and the floating one is the same, somewhere else.
const FLOAT = `<span style="font-weight: 600">=SI</span>(A1; <span>B2</span>)`;
const WIDE = `<!-- a comment is not part of the scene -->
<scene style="aspect-ratio: 16 / 11.5; font-size: 1.7cqw">
  <div style="position: absolute; inset: 0 12% 12% 0; animation: k-reveal linear both; animation-timeline: view()">
    <span style="color: #B8923A" en="Order &quot;now&quot;">Pedir "ya"</span>
    <span style="color: #B8923A">120</span>
    <span style="animation: k-pulse 4s infinite"></span>
  </div>
  <div style="display: flex; position: absolute; left: 4%; top: 60%; width: 40%; animation: k-float 6s infinite">${FLOAT}</div>
</scene>
`;
const NARROW = `<scene style="aspect-ratio: 1 / 1; font-size: 2.7cqw">
  <div style="position: absolute; inset: 0 0 20% 0"><span en="Phone only">Solo en celular</span></div>
  <div style="display: flex; position: absolute; right: 0; bottom: 0; width: 88%; animation: k-float 7s infinite">${FLOAT}</div>
</scene>
`;
const files = compile([
  { line: "prueba", layout: "wide", file: "scenes/prueba.wide.html", source: WIDE },
  { line: "prueba", layout: "narrow", file: "scenes/prueba.narrow.html", source: NARROW },
]);
const css = files["src/app/scenes/prueba.generated.css"] ?? "";
const bodies = files["src/components/scenes/scene-bodies.generated.ts"] ?? "";
const between = (from: string, to: string) => css.slice(css.indexOf(from) + from.length, css.indexOf(to));

const publicSheets = Object.keys(files).filter((file) => file.startsWith("public/scenes/"));

test("each line gets a sheet of its own, there is one with all of them and its small copy for the pages, and its body is among the bodies", () => {
  assert.deepEqual(
    Object.keys(files).filter((file) => !file.startsWith("public/")),
    ["src/app/scenes/prueba.generated.css", "src/app/scenes/all.generated.css", "src/app/scenes/boxes.generated.css", "src/components/scenes/scenes-sheet.generated.ts", "src/components/scenes/scene-bodies.generated.ts"],
  );
});

// Spec 014, decision 35: the sheet of the six scenes is linked from the body of its pages, as a
// static file named after its content.
test("the sheet the pages link is the one with every scene, small, under a name that changes with its content", () => {
  assert.equal(publicSheets.length, 1);
  const [file = ""] = publicSheets;
  assert.match(file, /^public\/scenes\/all\.[0-9a-f]{10}\.css$/);
  assert.equal(files[file], minify(files["src/app/scenes/all.generated.css"] ?? ""));
  assert.ok(files["src/components/scenes/scenes-sheet.generated.ts"]?.includes(`"${file.replace("public", "")}"`), "the address the pages use is the one of the file");
  // Another scene, another name: the browser keeps the file for good.
  const other = compile([{ line: "prueba", layout: "wide", file: "scenes/prueba.wide.html", source: WIDE.replace("120", "121") }]);
  assert.notEqual(Object.keys(other).find((name) => name.startsWith("public/scenes/")), file);
});

test("the small copy drops comments and spaces, and never touches a word or the space of a selector", () => {
  const source = `/* a note */
@layer components {
  .sv :where(i) { display: block; }
  .a > .b::before { content: "Carrito: 2 > 1 ; { /* no */ }"; }
  .c { inset: calc(1em + 2px) 0; color: red; }
  @media (width < 48rem) { .d, .e { margin: 0 auto; } }
}`;
  assert.equal(
    minify(source),
    '@layer components{.sv :where(i){display:block}.a>.b::before{content:"Carrito: 2 > 1 ; { /* no */ }"}.c{inset:calc(1em + 2px) 0;color:red}@media (width < 48rem){.d,.e{margin:0 auto}}}',
  );
});

// A quote inside a comment does not open a string (found in the code review of the round: the words after it lost their spaces).
test("the small copy tells comments from words even when a comment has a quote in it", () => {
  assert.equal(minify('/* say "open */ .x { content: "Carrito: 2"; }'), '.x{content:"Carrito: 2"}');
  assert.equal(minify('.a { /* a note */ color: red; }\n.b::before { content: "a /* b */ c"; }'), '.a{color:red}.b::before{content:"a /* b */ c"}');
});

test("until its sheet lands, each scene keeps the box of its layout and shows nothing", () => {
  const boxes = files["src/app/scenes/boxes.generated.css"] ?? "";
  assert.match(boxes, /\.sv \{ aspect-ratio: 16 \/ 11\.5; content-visibility: hidden; \}/);
  assert.match(boxes, /\.scene-frame \{ aspect-ratio: 16 \/ 10; overflow: hidden; \}/);
  // On a phone the narrow layout has its own proportion: the one its source gives.
  assert.match(boxes, /@media \(width < 48rem\) \{\s+\.sv--fluid\.sv-prueba \{ aspect-ratio: 1 \/ 1; \}/);
});

test("every sheet starts with what all the scenes share, so a page links one sheet for its scenes", () => {
  const withShared = compile([{ line: "prueba", layout: "wide", file: "scenes/prueba.wide.html", source: WIDE }], "/* a note */\n.scene { width: 100%; }\n");
  for (const file of ["src/app/scenes/prueba.generated.css", "src/app/scenes/all.generated.css"]) {
    const sheet = withShared[file] ?? "";
    assert.ok(sheet.indexOf(".scene { width: 100%; }") !== -1 && sheet.indexOf(".scene { width: 100%; }") < sheet.indexOf(".sv-prueba {"), file);
  }
});

test("RF-31: the boxes of a scene reach the page as bare tags, with no words, no style and no attribute", () => {
  // The two pieces of the wide layout, then the piece only the narrow one has. The floating piece is written once.
  assert.match(bodies, /"prueba": "<i><i><\/i><i><\/i><i><\/i><\/i><i><i><\/i><i><\/i><i><\/i><i><\/i><\/i><i><i><\/i><\/i>"/);
  assert.doesNotMatch(bodies, /style=|Pedir|class=|celular/);
});

test("RF-31: the words are drawn by the stylesheet, each language in its block, and a quote never ends the string early", () => {
  const spanish = between("/* words: es */", "/* words: en */");
  const english = between("/* words: en */", "/* words: end */");
  const any = between("/* words: any language */", "/* words: es */");
  assert.match(spanish, /\.sv-prueba>i:nth-child\(1\)>i:nth-child\(1\)::before \{ content: "Pedir \\22 ya\\22 "; \}/);
  assert.match(english, /:lang\(en\) \.sv-prueba>i:nth-child\(1\)>i:nth-child\(1\)::before \{ content: "Order \\22 now\\22 "; \}/);
  // What reads the same in both languages is written once.
  assert.match(any, /::before \{ content: "120"; \}/);
  assert.doesNotMatch(english, /120/);
  // Words next to boxes become boxes of their own, in their order: "=SI", "(A1; ", "B2", ")".
  assert.match(any, /\.sv-prueba>i:nth-child\(2\)>i:nth-child\(2\)::before \{ content: "\(A1; "; \}/);
  assert.match(any, /\.sv-prueba>i:nth-child\(2\)>i:nth-child\(4\)::before \{ content: "\)"; \}/);
});

test("RF-33: on a phone, where the scene is free, the narrow layout takes over: its own pieces show, the others go, the shared ones move", () => {
  const narrow = between("/* narrow layout", "/* movement");
  assert.match(narrow, /@media \(width < 48rem\) \{/);
  assert.match(narrow, /\.sv--fluid\.sv-prueba \{ aspect-ratio: 1 \/ 1; font-size: 2\.7cqw; \}/);
  // The main piece of the wide layout is not part of the narrow one.
  assert.match(narrow, /\.sv--fluid\.sv-prueba>i:nth-child\(1\) \{ display: none; \}/);
  // The floating piece is the same: what the wide look set and the narrow one does not goes back first.
  assert.match(narrow, /\.sv--fluid\.sv-prueba>i:nth-child\(2\) \{ left: initial; top: initial; display: flex; position: absolute; right: 0; bottom: 0; width: 88%; \}/);
  // The piece of the narrow layout is hidden everywhere else.
  assert.match(css, /\.sv-prueba>i:nth-child\(3\) \{ display: none; \}/);
  assert.match(narrow, /\.sv--fluid\.sv-prueba>i:nth-child\(3\) \{ display: block; position: absolute; inset: 0 0 20% 0; \}/);
});

test("RF-3: every animation of a compiled scene is inside the block for visitors without the reduced-motion preference", () => {
  const start = css.indexOf("@media (prefers-reduced-motion: no-preference)");
  assert.notEqual(start, -1);
  assert.doesNotMatch(css.slice(0, start), /animation/);
  const moving = css.slice(start);
  assert.match(moving, /\.sv-prueba>i:nth-child\(1\)>i:nth-child\(3\) \{ animation: k-pulse 4s infinite; \}/);
  assert.match(moving, /\.sv-prueba>i:nth-child\(2\) \{ animation: k-float 6s infinite; \}/);
  // A shared piece that moves differently on a phone says so there.
  assert.match(moving, /@media \(width < 48rem\) \{\s+\.sv--fluid\.sv-prueba>i:nth-child\(2\) \{ animation: k-float 7s infinite; \}/);
  // The entrance that follows the scroll, only where the browser knows how.
  assert.match(moving, /@supports \(animation-timeline: view\(\)\) \{\s+\.sv-prueba>i:nth-child\(1\) \{ animation: k-reveal linear both; animation-timeline: view\(\); \}/);
});

test("boxes that look the same share one rule, found by their place", () => {
  assert.match(css, /\.sv-prueba>i:nth-child\(1\)>i:nth-child\(-n\+2\) \{ display: inline; color: #b8923a; \}/);
  assert.equal(placeSelector([1, 2, 3], 3), ">*");
  assert.equal(placeSelector([1, 2, 3], 3, "i"), ">i");
  assert.equal(placeSelector([4], 9, "i"), ">i:nth-child(4)");
  assert.equal(placeSelector([2, 3], 5), ">:nth-child(n+2):nth-child(-n+3)");
  assert.equal(placeSelector([4, 5], 5), ">:nth-child(n+4)");
  // Every sixth box from the second one (a column of a sheet): to the end, or up to a place.
  assert.equal(placeSelector([2, 8, 14], 18, "i"), ">i:nth-child(6n+2)");
  assert.equal(placeSelector([2, 8], 18, "i"), ">i:nth-child(6n+2):nth-child(-n+8)");
  assert.equal(placeSelector([1, 4, 5], 6, "i"), ">i:is(:nth-child(1),:nth-child(4),:nth-child(5))");
});

test("a source that is not one closed <scene>, or a narrow layout alone, is refused by name", () => {
  const source = (text: string, layout = "wide") => [{ line: "rota", layout, file: `scenes/rota.${layout}.html`, source: text }];
  assert.throws(() => compile(source("<scene><div></scene>")), /scenes\/rota\.wide\.html/);
  assert.throws(() => compile(source('<scene><div en="x"><span>a</span></div></scene>')), /"en" is for a box that holds only words/);
  assert.throws(() => compile(source("<scene></scene>", "narrow")), /scenes\/rota\.narrow\.html has no wide layout beside it/);
});
