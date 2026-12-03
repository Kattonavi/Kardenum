import { ALL_SCENES_SHEET } from "./scenes-sheet.generated";

/**
 * The sheet of the six scenes, linked where it is written: after the first screen of the page,
 * before its first scene (spec 014, decision 35). A sheet linked from the head holds the first
 * paint of the whole page back; one linked from the body only holds back what comes after it, so
 * the first screen is painted without waiting for 18 KB of drawings that are further down.
 *
 * A stylesheet link without `precedence` stays where React writes it. Until the sheet lands, each
 * scene keeps its box and shows nothing (src/app/scenes/boxes.generated.css), so nothing moves
 * when it does. The file is static and named after its content (scripts/build-scenes.mjs).
 *
 * A page with one scene imports the sheet of its line instead: it is small, and its scene is on the first screen.
 */
export function ScenesSheet() {
  return <link rel="stylesheet" href={ALL_SCENES_SHEET} />;
}
