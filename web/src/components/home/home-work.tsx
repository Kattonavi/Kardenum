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

export function HomeWork({ locale }: { locale: AppLocale }) {
  const last = recentWork.length - 1;
  const lastIsWide = last > 0 && (last - 1) % 2 === 0;

  return (
    <section aria-labelledby="work-title" className="band-later band-jump surface-ink [--band-size:92rem] lg:[--band-size:76rem]">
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
