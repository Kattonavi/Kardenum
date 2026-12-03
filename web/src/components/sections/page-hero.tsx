import type { ReactNode } from "react";
import { Container } from "@/components/layout/container";
import { TitleLines } from "@/components/ui/title-lines";

type PageHeroProps = {
  /** Small label above the title, e.g. "I · Desarrollo". */
  label: string;
  titleLines: readonly string[];
  titleAccent?: string;
  /** The title in the lines it takes next to the scene (spec 013, RF-21); it goes with `visual`. */
  titleBeside?: readonly string[];
  text: string;
  /** Vertical padding of the hero block; the default is the one of the line pages. */
  spacing?: string;
  /** Breadcrumbs, above the hero. */
  before?: ReactNode;
  /** Buttons under the text. */
  actions?: ReactNode;
  /** The piece next to the title: the scene of the line (HeroScene). It goes under the text on a narrow window. */
  visual?: ReactNode;
  /** Strip under the hero, inside the same ink band. */
  after?: ReactNode;
};

// Opening band of an inner page (maquetas B-Linea-*), on ink. With a scene it is two columns
// on a wide window: the text on the left (55 %) and the scene on the right (spec 012, RF-51;
// spec 013, RF-20).
export function PageHero({
  label,
  titleLines,
  titleAccent,
  titleBeside,
  text,
  spacing = "pt-10 pb-24",
  before,
  actions,
  visual,
  after,
}: PageHeroProps) {
  const split = Boolean(visual);

  return (
    <section className="surface-ink">
      <Container>
        {before}
        <div className={`${split ? "hero-split" : "flex flex-wrap items-center gap-x-16 gap-y-12"} ${spacing}`}>
          <div className={split ? "hero-text" : "flex min-w-0 flex-[3_1_32rem] flex-col gap-6"}>
            <p className="eyebrow">{label}</p>
            <h1 className={split ? "title-beside" : "title-page"}>
              <TitleLines lines={titleLines} accent={titleAccent} beside={split ? titleBeside : undefined} />
            </h1>
            <p className="max-w-[36rem] text-lg leading-[1.6] text-(--muted-text)">{text}</p>
            {actions ? <div className="flex flex-wrap gap-3 pt-2">{actions}</div> : null}
          </div>
          {visual}
        </div>
        {after}
      </Container>
    </section>
  );
}

/** Strip of technologies, platforms or formats under the hero. The items are not interactive. */
export function HeroStrip({ label, items }: { label: string; items: readonly string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-(--hairline) pt-8 pb-12">
      <p id="hero-strip-label" className="type-label text-(--muted-text)">
        {label}
      </p>
      <ul aria-labelledby="hero-strip-label" className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item} className="chip">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
