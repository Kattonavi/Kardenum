import assert from "node:assert/strict";
import { test } from "node:test";
import { compile, placeSelector, staleFiles } from "../../scripts/build-scenes.mjs";

// The compiled scenes (spec 014, RF-30 to RF-34; scripts/build-scenes.mjs): a scene is written as a
// source with inline styles and its words inside, and the site uses what the compiler makes of it.

test("the generated scenes are the ones their sources give: nobody edited them by hand, nobody forgot to compile", () => {
  assert.deepEqual(staleFiles(), [], "run: node scripts/build-scenes.mjs");
});

const SOURCE = `<!-- a comment is not part of the scene -->
<scene style="aspect-ratio: 16 / 10">
  <div style="position: absolute; inset: 0; animation: k-reveal linear both; animation-timeline: view()">
    <span style="color: #B8923A" en="Order &quot;now&quot;">Pedir "ya"</span>
    <span style="color: #B8923A">120</span>
    <div style="display: flex; animation: k-pulse 4s infinite"><span style="font-weight: 600">=SI</span>(A1; <span>B2</span>)</div>
  </div>
</scene>
`;
const compiled = compile([{ line: "prueba", layout: "wide", file: "scenes/prueba.wide.html", source: SOURCE }]);
const between = (from: string, to: string) => compiled.css.slice(compiled.css.indexOf(from) + from.length, compiled.css.indexOf(to));

test("RF-31: the boxes of a scene reach the page as bare tags, with no words, no style and no attribute", () => {
  assert.match(compiled.ts, /"wide": "<i><i><\/i><i><\/i><i><i><\/i><i><\/i><i><\/i><i><\/i><\/i><\/i>"/);
  assert.doesNotMatch(compiled.ts, /style=|Pedir|class=/);
});

test("RF-31: the words are drawn by the stylesheet, each language in its block, and a quote never ends the string early", () => {
  const spanish = between("/* words: es */", "/* words: en */");
  const english = between("/* words: en */", "/* words: end */");
  const any = between("/* words: any language */", "/* words: es */");
  assert.match(spanish, /\.sv-prueba-wide>i>i:nth-child\(1\)::before \{ content: "Pedir \\22 ya\\22 "; \}/);
  assert.match(english, /:lang\(en\) \.sv-prueba-wide>i>i:nth-child\(1\)::before \{ content: "Order \\22 now\\22 "; \}/);
  // What reads the same in both languages is written once.
  assert.match(any, /::before \{ content: "120"; \}/);
  assert.doesNotMatch(english, /120/);
  // Words next to boxes become boxes of their own, in their order: "=SI", "(A1; ", "B2", ")".
  assert.match(any, /nth-child\(3\)>i:nth-child\(2\)::before \{ content: "\(A1; "; \}/);
  assert.match(any, /nth-child\(3\)>i:nth-child\(4\)::before \{ content: "\)"; \}/);
});

test("RF-3: every animation of a compiled scene is inside the block for visitors without the reduced-motion preference", () => {
  const start = compiled.css.indexOf("@media (prefers-reduced-motion: no-preference)");
  assert.notEqual(start, -1);
  assert.doesNotMatch(compiled.css.slice(0, start), /animation/);
  const moving = compiled.css.slice(start);
  assert.match(moving, /nth-child\(3\) \{ animation: k-pulse 4s infinite; \}/);
  // The entrance that follows the scroll only where the browser knows how; the pause control stops everything.
  assert.match(moving, /@supports \(animation-timeline: view\(\)\) \{\s+\.sv-prueba-wide>i \{ animation: k-reveal linear both; animation-timeline: view\(\); \}/);
  assert.match(moving, /body:has\(\.motion-toggle > input:checked\)[^{]+\{ animation-name: none; \}/);
});

test("boxes that look the same share one rule, found by their place", () => {
  assert.match(compiled.css, /\.sv-prueba-wide>i>i:nth-child\(-n\+2\) \{ display: inline; color: #b8923a; \}/);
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

test("a source that is not one closed <scene> is refused, by name", () => {
  assert.throws(() => compile([{ line: "rota", layout: "wide", file: "scenes/rota.wide.html", source: "<scene><div></scene>" }]), /scenes\/rota\.wide\.html/);
  assert.throws(() => compile([{ line: "rota", layout: "wide", file: "scenes/rota.wide.html", source: '<scene><div en="x"><span>a</span></div></scene>' }]), /"en" is for a box that holds only words/);
});
