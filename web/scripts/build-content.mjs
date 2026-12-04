// Checks the published content and writes the modules the site imports (scripts/lib/published-content.mjs).
// Runs before every command that reads the cases: build, dev, typecheck, lint, test, smoke, test:e2e.
//   node scripts/build-content.mjs
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildContent, PublishedContentError } from "./lib/published-content.mjs";

const webDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

try {
  const modules = buildContent();
  let written = 0;
  for (const [file, text] of Object.entries(modules)) {
    const target = path.join(webDir, file);
    // Unchanged files are left alone, so a watcher or an incremental type check sees nothing new.
    if (existsSync(target) && readFileSync(target, "utf8") === text) continue;
    mkdirSync(path.dirname(target), { recursive: true });
    writeFileSync(target, text);
    written += 1;
  }
  console.log(`[build-content] published content is valid; ${written} of ${Object.keys(modules).length} generated modules updated`);
} catch (error) {
  if (error instanceof PublishedContentError) console.error(`[build-content] ${error.message}`);
  else console.error(`[build-content] could not generate the modules of the published content:`, error);
  process.exit(1);
}
