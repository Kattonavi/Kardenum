import type { ReactNode } from "react";
import { Container } from "@/components/layout/container";
import { MotionToggle } from "@/components/scenes/motion-toggle";
import { Scene } from "@/components/scenes/scene";
import { buttonClass } from "@/components/ui/button";
import { lineWord, serviceLines } from "@/content/service-lines";
import type { ServiceLine, ServiceLineId } from "@/content/types";
import type { AppLocale } from "@/i18n/locales";

/**
 * The colour of each line on its own screen (the table of the round 5 brief; spec 014, RF-40) and
 * the button that goes with it: bronze with ink text, or ink with stone text where bronze would
 * not stand out (on mist and on bronze itself).
 */
const LOOK: Record<ServiceLineId, { surface: string; button: string }> = {
  desarrollo: { surface: "surface-ink", button: buttonClass.primary },
  excel: { surface: "surface-mist", button: buttonClass.dark },
  diseno: { surface: "surface-bronze", button: buttonClass.dark },
  video: { surface: "surface-stone", button: buttonClass.primary },
  minecraft: { surface: "surface-coal", button: buttonClass.primary },
  discord: { surface: "surface-chalk", button: buttonClass.primary },
};

/** The class of the main button of a line, for the page that writes the link itself. */
export const lineButtonClass = (line: ServiceLineId) => LOOK[line].button;

type LineScreenProps = {
  line: ServiceLine;
  locale: AppLocale;
  /** The title of the page (h1, on the page of a line or of one of its services) or of a section of the home page (h2). */
  heading: "h1" | "h2";
  titleId: string;
  title: ReactNode;
  /** A title with written lines takes its size from its column (title-fit); a short one, the size of a line title. */
  fit?: boolean;
  text: string;
  /** The chips under the text: services of the line. */
  chips?: ReactNode;
  /** The quote button and the action link. */
  actions: ReactNode;
  /** With the control that pauses the scenes of the page (one per page: the first screen carries it). */
  pause?: boolean;
  /** Far below the first screen of its page: laid out when the visitor comes near (band-later). */
  later?: boolean;
  /** Above the two columns (breadcrumbs) and under them (the strip of a line page), inside the same screen. */
  before?: ReactNode;
  after?: ReactNode;
  id?: string;
};

/**
 * A line screen (spec 014, RF-40 to RF-45): one line on one screen, in its colour. The text on one
 * side (the mark of the line, the title, a sentence, the chips, the quote button and a link) and
 * the scene of the line on the other, between two corners of the bracket of the logo. The side of
 * the text alternates: left for the odd lines, right for the even ones.
 *
 * It takes no text from the interface messages: the home page draws it from a client component.
 */
export function LineScreen({ line, locale, heading: Heading, titleId, title, fit = false, text, chips, actions, pause = false, later = false, before, after, id }: LineScreenProps) {
  const place = serviceLines.findIndex((candidate) => candidate.id === line.id);

  return (
    <section id={id} aria-labelledby={titleId} className={`line-screen ${LOOK[line.id].surface}${later ? " band-later band-jump [--band-size:56rem]" : ""}`}>
      <Container className="flex flex-1 flex-col">
        {before}
        <div className="flex flex-1 flex-col justify-center">
          {/* Each name written whole: the stylesheet only carries the looks it finds spelled out in the code. */}
          <div className={place % 2 === 1 ? "line-screen-grid line-screen-flip" : "line-screen-grid"}>
            <div className="line-screen-text">
              <p className="line-mark">
                <span aria-hidden="true">
                  {serviceLines.map((candidate) => (
                    <i key={candidate.id} className={candidate.id === line.id ? "on" : undefined} />
                  ))}
                </span>
                {lineWord[locale]} {line.numeral} · {line.name[locale]}
              </p>
              <Heading id={titleId} className={fit ? "title-fit" : "title-page"}>
                {title}
              </Heading>
              <p className="max-w-[38ch] lede">{text}</p>
              {chips}
              <div className="line-screen-actions">{actions}</div>
            </div>
            <div className="flex min-w-0 flex-col gap-4 md:max-lg:max-w-[40rem]">
              <div className="scene-bracket">
                <Scene line={line.id} fluid />
              </div>
              {pause ? <MotionToggle className="self-start" /> : null}
            </div>
          </div>
        </div>
        {after}
      </Container>
    </section>
  );
}
