import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, test } from "node:test";
import { pathToFileURL } from "node:url";
import { buildContent, OUTPUTS, PublishedContentError, readPublished, SITE, toPortfolioCase } from "../../scripts/lib/published-content.mjs";
import { serviceLines } from "@/content/service-lines";
import type { PortfolioCase } from "@/content/types";

// docs/specs/015-contenido-publicado-como-datos.md, RF-1 to RF-5, RF-10, RF-13 and RF-30: the step
// that checks the published content and writes the modules of the site. Every test builds its own
// content in a temporary folder, never under src/content/published: one valid set, and one change
// that breaks one rule. The real content is checked by the build itself (scripts/build-content.mjs).

const root = mkdtempSync(path.join(tmpdir(), "published-content-"));
after(() => rmSync(root, { recursive: true, force: true }));

type Json = Record<string, unknown>;
const both = (text: string) => ({ es: text, en: text });
const picture = (image: string) => ({ kind: "image", image, alt: both(`Imagen ${image}`) });
const IDS = ["uno", "dos", "tres", "cuatro", "cinco", "seis", "siete"];

function caseData(id: string): Json {
  return {
    id,
    slug: { es: id, en: `${id}-en` },
    name: both(`Caso ${id}`),
    summary: both(`Resumen del caso ${id}.`),
    lines: ["diseno"],
    client: { kind: "own" },
    cover: picture(`${id}-portada`),
    hero: picture(`${id}-portada`),
    pieces: [picture(`${id}-pieza`)],
    meta: { title: both(`Título ${id}`), description: both(`Caso del portafolio ${id}: `.padEnd(120, "x")) },
  };
}

type Content = { index: Json; cases: Record<string, Json | string>; pictures: string[] };

/** A valid set: seven cases, six of them on the home page, each with its cover and one piece. */
function valid(): Content {
  return {
    index: { portfolio: [...IDS], home: IDS.slice(0, 6) },
    cases: Object.fromEntries(IDS.map((id) => [`${id}.json`, caseData(id)])),
    pictures: IDS.flatMap((id) => [`${id}/${id}-portada.webp`, `${id}/${id}-pieza.webp`]),
  };
}

let count = 0;
/** Writes a set of content in a folder of its own and returns the folders the step reads. */
function write(content: Content) {
  const dir = path.join(root, String((count += 1)));
  const publishedDir = path.join(dir, "published");
  const assetsDir = path.join(dir, "assets");
  mkdirSync(path.join(publishedDir, "cases"), { recursive: true });
  mkdirSync(assetsDir, { recursive: true });
  writeFileSync(path.join(publishedDir, "index.json"), JSON.stringify(content.index));
  for (const [file, data] of Object.entries(content.cases)) writeFileSync(path.join(publishedDir, "cases", file), typeof data === "string" ? data : JSON.stringify(data));
  for (const file of content.pictures) {
    mkdirSync(path.join(assetsDir, path.dirname(file)), { recursive: true });
    writeFileSync(path.join(assetsDir, file), "");
  }
  return { publishedDir, assetsDir, schemaDir: SITE.schemaDir, dir };
}

/** A valid set changed by `change`. */
function variant(change: (content: Content) => void): Content {
  const content = valid();
  change(content);
  return content;
}

const caseOf = (content: Content, id: string) => content.cases[`${id}.json`] as Json;

/** The step stops on this content, and its message says each of these lines. */
function fails(content: Content, ...expected: string[]) {
  assert.throws(
    () => readPublished(write(content)),
    (error: unknown) => {
      assert.ok(error instanceof PublishedContentError, String(error));
      for (const line of expected) assert.ok(error.message.includes(line), `missing "${line}" in:\n${error.message}`);
      return true;
    },
  );
}

test("a valid set builds the four modules, in the order of the index", () => {
  const modules = buildContent(write(valid()));
  assert.deepEqual(Object.keys(modules).sort(), Object.values(OUTPUTS).sort());
  const read = readPublished(write(valid()));
  assert.deepEqual(read.cases.map((item: Json) => item.id), IDS);
  assert.deepEqual(read.home, IDS.slice(0, 6));
  // RF-6: the module of the home page carries only its cards, and its list only their covers.
  assert.doesNotMatch(modules[OUTPUTS.cards], /siete/);
  assert.doesNotMatch(modules[OUTPUTS.covers], /siete|pieza/);
  assert.match(modules[OUTPUTS.images], /^import picture\d+ from "@\/assets\/cases\/siete\/siete-pieza\.webp";$/m);
  assert.match(modules[OUTPUTS.covers], /^ {2}"uno-portada": picture0,$/m);
});

test("RF-3: a file that breaks the schema is named with its field and the rule", () => {
  fails(
    variant((content) => {
      caseOf(content, "uno").summary = { es: "Bien.", en: "x".repeat(141) };
      (caseOf(content, "dos").meta as Json).description = both("Corta.");
      delete caseOf(content, "tres").cover;
      caseOf(content, "cuatro").client = { kind: "reserved", name: "Acme" };
      caseOf(content, "cinco").visibilidad = "privado";
      caseOf(content, "seis").lines = ["diseno", "radio"];
    }),
    "cases/uno.json › summary.en: more than 140 characters (it has 141)",
    "cases/dos.json › meta.description.es: fewer than 110 characters (it has 6)",
    "cases/tres.json › cover: is required",
    // RF-12, RF-13: a reserved case has nowhere to write its client, and a private one cannot be written at all.
    "cases/cuatro.json › client.name: is not allowed here",
    "cases/cinco.json › visibilidad: is not a field of this schema",
    'cases/seis.json › lines[1]: must be one of "desarrollo"',
  );
  fails(variant((content) => void (content.cases["uno.json"] = "{ not json")), "cases/uno.json: not valid JSON");
});

test("RF-3, RF-7: the optional fields may be left out, and a named client needs a name", () => {
  assert.doesNotThrow(() => readPublished(write(valid())));
  const full = variant((content) => {
    Object.assign(caseOf(content, "uno"), { year: 2026, cardText: both("Texto"), label: both("Etiqueta"), challenge: both("Reto."), work: [both("Una cosa.")], result: both("Resultado."), picturesNote: both("Nota.") });
    caseOf(content, "dos").client = { kind: "named", name: "Cliente" };
  });
  assert.doesNotThrow(() => readPublished(write(full)));
  fails(variant((content) => void (caseOf(content, "dos").client = { kind: "named" })), "cases/dos.json › client.name: is required");
});

test("RF-4: the index and the files agree, ids match their files and addresses are not shared", () => {
  fails(variant((content) => void delete content.cases["siete.json"]), 'index.json › portfolio: "siete" has no file cases/siete.json');
  fails(variant((content) => void (content.index.portfolio = IDS.slice(0, 6))), "cases/siete.json: it is not in index.json › portfolio");
  fails(variant((content) => void (caseOf(content, "siete").id = "otro")), 'cases/siete.json › id: "otro" is not the name of its file (siete)');
  fails(variant((content) => void (caseOf(content, "siete").slug = { es: "uno", en: "siete-en" })), 'cases/siete.json › slug.es: "uno" is already the address of cases/uno.json');
});

test("RF-4: the home page names six published cases, no more and no fewer", () => {
  fails(variant((content) => void (content.index.home = [...IDS.slice(0, 5), "ocho"])), 'index.json › home: "ocho" is not a case of index.json › portfolio');
  fails(variant((content) => void (content.index.home = IDS)), "index.json › home: more than 6 items (it has 7)");
  fails(variant((content) => void (content.index.home = IDS.slice(0, 5))), "index.json › home: fewer than 6 items (it has 5)");
  fails(variant((content) => void (content.index.home = [...IDS.slice(0, 5), "uno"])), "index.json › home: items 0 and 5 are the same");
});

test("RF-5: the pictures a case names are in its folder, and every picture there is named", () => {
  fails(variant((content) => void (caseOf(content, "uno").pieces = [picture("uno-falta")])), 'cases/uno.json › pieces[0].image: "uno-falta" is not a picture in src/assets/cases/uno/');
  fails(variant((content) => void (caseOf(content, "uno").pieces = [picture("dos-pieza")])), 'cases/uno.json › pieces[0].image: "dos-pieza" is in src/assets/cases/dos/dos-pieza.webp, the folder of another case');
  fails(variant((content) => void content.pictures.push("uno/uno-sobra.webp")), "src/assets/cases/uno/uno-sobra.webp: no case names this picture");
  fails(variant((content) => void content.pictures.push("dos/uno-pieza.avif")), 'src/assets/cases/dos/uno-pieza.avif and src/assets/cases/uno/uno-pieza.webp share the name "uno-pieza"');
  fails(variant((content) => void content.pictures.push("uno/uno-pieza.avif")), 'share the name "uno-pieza"');
});

test("RF-30: an id or a picture name that is not lowercase letters, digits and hyphens stops the step", () => {
  fails(variant((content) => void (content.cases["Siete Bis.json"] = caseData("siete-bis"))), "cases/Siete Bis.json: a case is a file <id>.json");
  fails(variant((content) => void (caseOf(content, "uno").pieces = [picture('../x";import("y')])), "cases/uno.json › pieces[0].image: only lowercase letters, digits and hyphens");
  fails(variant((content) => void content.pictures.push("uno/Uno Pieza.webp")), "src/assets/cases/uno/Uno Pieza.webp: a picture is a .webp or .avif file");
  fails(variant((content) => void content.pictures.push("uno/uno-pieza.png")), "src/assets/cases/uno/uno-pieza.png: a picture is a .webp or .avif file");
  fails(variant((content) => void (content.index.portfolio = [...IDS, "../fuera"])), "index.json › portfolio[7]: only lowercase letters, digits and hyphens");
});

test("RF-30: a text with quotes, line breaks and ${} reaches the site as text, never as code", async () => {
  const tricky = 'Comillas " y \', salto\nde línea, `${process.exit(1)}` y </script>';
  const content = variant((content) => void (caseOf(content, "uno").summary = both(tricky)));
  const { dir, ...dirs } = write(content);
  const modules = buildContent(dirs);
  const file = path.join(dir, "cases.ts");
  writeFileSync(file, modules[OUTPUTS.cases]);
  const { portfolioCases } = (await import(pathToFileURL(file).href)) as { portfolioCases: readonly PortfolioCase[] };
  const [first] = portfolioCases;
  assert.ok(first && first.visibilidad !== "privado");
  assert.equal(first.summary.es, tricky);
  assert.equal(first.summary.en, tricky);
  assert.equal(readFileSync(file, "utf8").includes("salto\nde"), false);
});

test("the site's case keeps its fields in a fixed order, and its visibility comes from its client", () => {
  const reserved = toPortfolioCase({ ...caseData("uno"), client: { kind: "reserved" }, year: 2026, cardText: both("Texto") });
  assert.equal(reserved.visibilidad, "reservado");
  assert.deepEqual(Object.keys(reserved), ["id", "slug", "name", "summary", "lines", "cover", "visibilidad", "client", "cardText", "year", "hero", "pieces", "meta"]);
  for (const kind of ["own", "project"]) assert.equal(toPortfolioCase({ ...caseData("uno"), client: { kind } }).visibilidad, "publico");
  assert.equal(toPortfolioCase({ ...caseData("uno"), client: { kind: "named", name: "Cliente" } }).visibilidad, "publico");
  // A text written English first still comes out Spanish first.
  assert.deepEqual(Object.keys(toPortfolioCase({ ...caseData("uno"), name: { en: "Case", es: "Caso" } }).name), ["es", "en"]);
});

test("the schema allows the service lines of the site, and nothing else", () => {
  const schema = JSON.parse(readFileSync(path.join(SITE.schemaDir, "case.schema.json"), "utf8")) as { $id: string; properties: { lines: { items: { enum: string[] } } } };
  assert.deepEqual(schema.properties.lines.items.enum, serviceLines.map((line) => line.id));
  // The schema carries its version.
  assert.match(schema.$id, /\/published\/1\/case\.schema\.json$/);
});
