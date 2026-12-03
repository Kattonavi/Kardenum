import { useLocale } from "next-intl";
import { sceneLabels } from "@/content/scenes";
import type { ServiceLineId } from "@/content/types";
import { isAppLocale } from "@/i18n/locales";
import { SCENE_BODIES } from "./scene-bodies.generated";

/**
 * A scene: what a service line delivers, drawn with HTML and CSS (spec 014, RF-30 to RF-35). It
 * is a picture, so the container is role="img" with a translated description and everything
 * inside is hidden from screen readers.
 *
 * No script of its own: it is drawn on the server, and again in the browser only where a client
 * component draws it (the home page). Its description comes from the content (content/scenes.ts),
 * not from the interface messages, which never reach the browser. Limits of what a scene may show: no client names, no result
 * figures, no official Minecraft art, and neither the logo nor the exact interface of Discord or
 * of Excel.
 *
 * The drawing is compiled from its source (web/scenes/<line>.wide.html and .narrow.html, by
 * scripts/build-scenes.mjs). Two things about it are shaped by the weight of the page, as they
 * were when the scenes were written by hand (spec 012, decisions 11 and 20):
 *
 * - The words inside a scene are not in the document: the stylesheet draws them, in the language
 *   of the page. They are part of the picture. As text of the page, a few pixels tall, every
 *   audit would count them as illegible, and a search engine would read "Carrito, Pagar" as content.
 * - What is inside a scene is one fixed piece of HTML per line, a skeleton of bare tags, and not
 *   a tree of React elements: Next writes every element of a page twice (the HTML and the data it
 *   sends along).
 *
 * This component imports no styles. A page that draws one scene imports the sheet of its line,
 * src/app/scenes/<line>.generated.css; a page that draws the six links their sheet after its first
 * screen (ScenesSheet). Only the pages with a scene load a sheet for them, each page one, and the
 * sheet every page loads stays inside the first TCP flight (spec 013, RF-40).
 */

type SceneProps = {
  line: ServiceLineId;
  /**
   * Free, on a line screen: the drawing sits on the colour of the screen, as wide as its place, and
   * takes its narrow layout on a phone. Without it the drawing goes in a 16:10 frame of the colour
   * of its line (a card), always in its wide layout.
   */
  fluid?: boolean;
  /** Without its own border, for a card that already draws one. */
  bare?: boolean;
  className?: string;
};

export function Scene({ line, fluid = false, bare = false, className }: SceneProps) {
  const locale = useLocale();
  const label = sceneLabels[line][isAppLocale(locale) ? locale : "es"];

  if (fluid) {
    return (
      <div role="img" aria-label={label} data-scene={line} className={className ? `scene ${className}` : "scene"}>
        <div aria-hidden="true" className={`sv sv--fluid sv-${line}`} dangerouslySetInnerHTML={{ __html: SCENE_BODIES[line] }} />
      </div>
    );
  }

  return (
    <div role="img" aria-label={label} data-scene={line} className={`scene${bare ? " scene--bare" : ""}${className ? ` ${className}` : ""}`}>
      {/* A frame in the colour of the line, and the drawing fitted inside it. The body is static and
          generated, never from data: it is the only thing that feeds dangerouslySetInnerHTML. */}
      <div aria-hidden="true" className={`scene-frame scene-frame--${line}`}>
        <div className="sv-box">
          <div className={`sv sv-${line}`} dangerouslySetInnerHTML={{ __html: SCENE_BODIES[line] }} />
        </div>
      </div>
    </div>
  );
}
