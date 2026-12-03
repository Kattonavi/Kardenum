import { Container } from "@/components/layout/container";
import { AppLink } from "@/components/ui/app-link";
import { buttonClass } from "@/components/ui/button";
import { ArrowIcon } from "@/components/ui/icons";
import { homeServices, homeTexts } from "@/content/home";
import { serviceLines } from "@/content/service-lines";
import type { AppLocale } from "@/i18n/locales";
import { isListed } from "@/routes";

/**
 * "Qué podemos hacer por tu proyecto" (spec 014, RF-53): what the studio is, in one paragraph that
 * stays in place on a wide window, and the numbered list of its eight services beside it. Each
 * row leads to the page of its service when it is public and, if not, to the page of its line.
 * The definition is text of the page: it is what a search engine, or an assistant, quotes.
 */
export function HomeStudio({ locale }: { locale: AppLocale }) {

  return (
    <section aria-labelledby="studio-title" className="band-later band-jump surface-stone [--band-size:70rem]">
      <Container className="home-studio">
        <div>
          <p className="eyebrow">{homeTexts.studioLabel[locale]}</p>
          <h2 id="studio-title" className="title-section">
            {homeTexts.studioTitle[locale]}
          </h2>
          <p className="max-w-[40ch] lede">{homeTexts.studioText[locale]}</p>
          <AppLink href="/servicios" className={buttonClass.line}>
            {homeTexts.studioLink[locale]}
            <ArrowIcon size={16} />
          </AppLink>
        </div>
        <ol className="border-t border-(--hairline)">
          {homeServices.map((service, index) => {
            const line = serviceLines.find((candidate) => candidate.id === service.line);
            if (!line) throw new Error(`Unknown service line: ${service.line}`);
            return (
              <li key={service.title.es}>
                <AppLink href={service.subpage && isListed(service.subpage) ? service.subpage : line.pathname} className="service-row">
                  <span aria-hidden="true" className="numeral">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <h3 className="title-row">{service.title[locale]}</h3>
                    <p>{service.text[locale]}</p>
                  </span>
                </AppLink>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
