import { Container } from "@/components/layout/container";
import { recentCovers } from "@/components/portfolio/recent-covers";
import { WorkCard } from "@/components/portfolio/work-card";
import { AppLink } from "@/components/ui/app-link";
import { buttonClass } from "@/components/ui/button";
import { ArrowIcon } from "@/components/ui/icons";
import { recentWork } from "@/content/cases/cards";
import { homeTexts } from "@/content/home";
import type { AppLocale } from "@/i18n/locales";

/**
 * "Trabajo reciente" (round 5 mockups; spec 014, RF-64): the cases with pictures, between the
 * line screens and what the studio can do. The first one is wide, with its picture on the left;
 * the ones after it go in two columns; the last one is wide too, with its text on the left, when
 * the ones between them fill their two columns (in the mockup: one, four, one).
 */
function coverOf(id: string) {
  const picture = recentCovers[id];
  if (!picture) throw new Error(`The cover "${id}" of a card of the home page is not in recent-covers.ts.`);
  return picture;
}

/**
 * The height the section is given until it is drawn (band-later), by its number of cards: the
 * tallest it gets in each range of widths, measured in both languages. It has to follow the
 * cards: a guess shorter than the section leaves its last cards over the band after it, and the
 * accessibility check reads them there. A number of cards that is not here stops the build.
 */
const BAND_SIZE: Readonly<Record<number, string>> = {
  3: "[--band-size:138rem] sm:[--band-size:154rem] md:[--band-size:111rem] lg:[--band-size:95rem]",
  6: "[--band-size:263rem] sm:[--band-size:292rem] md:[--band-size:206rem] lg:[--band-size:167rem]",
};

export function HomeWork({ locale }: { locale: AppLocale }) {
  const bandSize = BAND_SIZE[recentWork.length];
  if (!bandSize) throw new Error(`"Trabajo reciente" has ${recentWork.length} cards: measure the section at each width and add its height to BAND_SIZE (home-work.tsx).`);
  const last = recentWork.length - 1;
  const lastIsWide = last > 0 && (last - 1) % 2 === 0;

  return (
    <section aria-labelledby="work-title" className={`band-later band-jump surface-ink ${bandSize}`}>
      <Container className="flex flex-col gap-10 py-18 lg:gap-14 lg:py-30">
        <div className="flex flex-wrap items-end justify-between gap-x-5 gap-y-4">
          <div className="flex flex-col gap-4.5">
            <p className="eyebrow">{homeTexts.workLabel[locale]}</p>
            <h2 id="work-title" className="title-section">
              {homeTexts.workTitle[locale]}
            </h2>
          </div>
          <AppLink href="/portafolio" className={buttonClass.line}>
            {homeTexts.workAll[locale]}
            <ArrowIcon size={16} />
          </AppLink>
        </div>
        <ul className="work-grid">
          {recentWork.map((item, index) => (
            <li key={item.id} className={index === 0 || (index === last && lastIsWide) ? "md:col-span-2" : undefined}>
              <WorkCard item={item} picture={coverOf(item.cover.image)} locale={locale} viewLabel={homeTexts.viewProject[locale]} wide={index === 0 ? "picture-first" : index === last && lastIsWide ? "text-first" : undefined} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
