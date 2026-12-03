import { Container } from "@/components/layout/container";
import { homeTexts } from "@/content/home";
import { lineAnchor, serviceLines } from "@/content/service-lines";
import type { AppLocale } from "@/i18n/locales";

/**
 * First screen of the home page (docs/handoff/ronda-5/maquetas; spec 014, RF-51): only the title,
 * in two lines, and a paragraph, centred. No label, no buttons. At its foot, "Desliza para
 * explorar" leads to the first line screen and, on a wide window, an index of the six lines leads
 * to each one.
 *
 * The title is what the browser counts as the largest paint of the page: it is in place from the
 * first frame, without the fade of the mockup.
 */
export function HomeHero({ locale }: { locale: AppLocale }) {
  const [first] = serviceLines;
  if (!first) throw new Error("The home page needs the service lines.");

  return (
    <section aria-labelledby="home-title" className="home-hero surface-ink">
      <Container className="flex flex-col items-center gap-6 lg:gap-8.5">
        <h1 id="home-title" className="home-title">
          <span>{homeTexts.heroTitle[locale]}</span> <span>{homeTexts.heroTitleAccent[locale]}</span>
        </h1>
        <p className="max-w-[46ch] lede">{homeTexts.heroText[locale]}</p>
      </Container>
      <a href={`#${lineAnchor(first, locale)}`} className="home-scroll">
        {homeTexts.heroScroll[locale]}
      </a>
      <nav aria-label={homeTexts.indexLabel[locale]} className="home-index">
        <Container>
          <ul>
            {serviceLines.map((line) => (
              <li key={line.id}>
                <a href={`#${lineAnchor(line, locale)}`}>
                  {/* The numeral is the order, which the list already gives: the name of the link is the line. */}
                  <span aria-hidden="true">{line.numeral}</span>
                  {line.name[locale]}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>
    </section>
  );
}
