import { useTranslations } from "next-intl";
import type { ServiceLineId } from "@/content/types";

/**
 * A scene of the phase 2 redesign, written by hand (spec 012, RF-10 to RF-14; styles, words and
 * movement in src/app/scenes-legacy.css). Only the home page draws these, in its carousel and its
 * blocks, until the home page of round 5 replaces it (spec 014, decision 22); everywhere else a
 * scene is a compiled drawing (scene.tsx). It is a picture, so the container is role="img" with a
 * translated description and everything inside is hidden from screen readers.
 *
 * Server component, no script. Limits of what a scene may show: no client names, no result
 * figures, no official Minecraft art, no Discord logo or exact interface.
 *
 * Two things here are shaped by the weight of the page (spec 012, decisions 11 and 20; the home
 * page shows thirteen scenes and its document has to fit in the first TCP flight):
 *
 * - The words inside a scene are not in the document: the stylesheet draws them, in the language
 *   of the page (`content` under `:lang()`). They are part of the picture. As text of the page,
 *   a few pixels tall, every audit would count them as illegible and, on the dimmed slides of the
 *   carousel, as low-contrast text; and a search engine would read "Carrito, Pagar" as content.
 * - What is inside a scene is one fixed piece of HTML per line, written once below, and not a
 *   tree of React elements: Next writes every element of a page twice (the HTML and the data it
 *   sends along), and as elements the scenes took a quarter of the document.
 */

/** The lines the home page shows: the five it had before the Excel line (src/content/home.ts, homeLines). */
type LegacyLine = Exclude<ServiceLineId, "excel">;

type SceneProps = {
  line: LegacyLine;
  /** Without its own border, for a card that already draws one. */
  bare?: boolean;
  className?: string;
};

const FRAME: Record<LegacyLine, string> = {
  desarrollo: "scene1-frame",
  diseno: "scene1-frame scene1-frame--light",
  video: "scene1-frame scene1-frame--ink",
  minecraft: "scene1-frame scene1-frame--coal",
  discord: "scene1-frame",
};

/** One piece of a scene. They are all spans: the stylesheet decides how each one is laid out. */
const piece = (name: string, inside = "") => `<span class="${name}">${inside}</span>`;
const times = (count: number, html: string) => html.repeat(count);

/** The symbol of the brand, for the board of the design scene. Its colors are set in the stylesheet. */
const SYMBOL =
  '<svg viewBox="0 0 640 640">' +
  '<path d="M0 0 L160 0 L160 80 L80 80 L80 560 L160 560 L160 640 L0 640 Z"/>' +
  '<path d="M526.86 0 L640 0 L320 320 L640 640 L526.86 640 L206.86 320 Z"/>' +
  '<path d="M416 272 L512 272 L512 368 L416 368 Z"/>' +
  "</svg>";

/**
 * What is inside each scene. Static and written here, never from data: it is the only thing
 * that feeds dangerouslySetInnerHTML below.
 */
const BODY: Record<LegacyLine, string> = {
  // I · A browser window with a store: a grid of products and the cart.
  desarrollo: piece(
    "sc-dev",
    piece("sc-dev-bar", times(3, piece("sc-dev-dot")) + piece("sc-dev-url")) +
      piece(
        "sc-dev-body",
        piece("sc-dev-grid", times(6, piece("sc-dev-item", piece("sc-dev-name") + piece("sc-dev-price")))) +
          piece("sc-dev-cart", piece("sc-dev-cart-title") + times(2, piece("sc-dev-line")) + piece("sc-dev-pay")),
      ),
  ),
  // III · A brand board: symbol, palette, type sample and a piece for social media.
  diseno: piece(
    "sc-des",
    piece("sc-des-symbol", SYMBOL) +
      piece("sc-des-palette", times(5, piece("sc-des-swatch"))) +
      piece("sc-des-type", piece("sc-des-sample") + piece("sc-des-face")) +
      piece("sc-des-piece", times(2, piece("sc-des-bar")) + piece("sc-des-caption")),
  ),
  // IV · A viewer, the formats a piece is delivered in and a timeline with three tracks (4, 3 and 3 clips).
  video:
    piece(
      "sc-vid-top",
      piece("sc-vid-viewer", piece("sc-vid-runner") + piece("sc-vid-title") + piece("sc-vid-sub") + piece("sc-vid-time")) +
        piece("sc-vid-formats", times(4, piece("sc-vid-format"))),
    ) +
    piece("sc-vid-timeline", [4, 3, 3].map((clips) => piece("sc-vid-track", times(clips, piece("sc-vid-clip")))).join("") + piece("sc-vid-head")),
  // V · The console of a server and its panel: players, performance and the server store.
  minecraft: piece(
    "sc-mc",
    piece("sc-mc-console", piece("sc-mc-title") + times(4, piece("sc-mc-line")) + piece("sc-mc-line sc-mc-ready") + piece("sc-mc-prompt", piece("sc-mc-cursor"))) +
      piece(
        "sc-mc-panel",
        piece("sc-mc-box", piece("sc-mc-label") + piece("sc-mc-bars", times(8, piece("sc-mc-bar")))) +
          piece("sc-mc-box", piece("sc-mc-label") + piece("sc-mc-meter")) +
          piece("sc-mc-box", piece("sc-mc-label") + piece("sc-mc-items", piece("sc-mc-item"))),
      ),
  ),
  // VI · A chat with its channels: a member runs a command and a bot answers with a ticket.
  discord: piece(
    "sc-dc",
    piece("sc-dc-channels", piece("sc-dc-server") + times(2, piece("sc-dc-channel")) + piece("sc-dc-channel sc-dc-channel--on") + piece("sc-dc-channel")) +
      piece(
        "sc-dc-chat",
        piece("sc-dc-message", piece("sc-dc-body", piece("sc-dc-author") + piece("sc-dc-command"))) +
          piece(
            "sc-dc-message sc-dc-message--bot",
            piece("sc-dc-body", piece("sc-dc-author") + piece("sc-dc-card", piece("sc-dc-card-title") + piece("sc-dc-actions", times(2, piece("sc-dc-action"))))),
          ) +
          piece("sc-dc-typing", times(3, piece("sc-dc-dot"))),
      ),
  ),
};

export function LegacyScene({ line, bare = false, className }: SceneProps) {
  const t = useTranslations("LegacyScenes");

  return (
    <div role="img" aria-label={t(`${line}.label`)} data-scene={line} className={`scene${bare ? " scene--bare" : ""}${className ? ` ${className}` : ""}`}>
      <div aria-hidden="true" className={FRAME[line]} dangerouslySetInnerHTML={{ __html: BODY[line] }} />
    </div>
  );
}
