import { LineScreen, lineButtonClass } from "@/components/sections/line-screen";
import { AppLink } from "@/components/ui/app-link";
import { buttonClass } from "@/components/ui/button";
import { ArrowIcon } from "@/components/ui/icons";
import { homeLines, homeTexts } from "@/content/home";
import { lineAnchor, serviceLines } from "@/content/service-lines";
import type { AppLocale } from "@/i18n/locales";
import { quoteFormHref } from "@/lib/contact";
import { isListed, localizedPath } from "@/routes";

/**
 * The six line screens of the home page (spec 014, RF-52), in order: each one with the search of
 * its line as its title (an h2), its sentence, its chips, the button that leads to the quote form
 * with the line chosen and the link to the page of the line. A chip leads to the page of its
 * service when that page is public; if not, to the services of the page of its line.
 */
export function HomeLines({ locale }: { locale: AppLocale }) {
  return serviceLines.map((line, index) => {
    const content = homeLines[line.id];
    const services = `${localizedPath(line.pathname, locale)}#${homeTexts.servicesId[locale]}`;
    return (
      <LineScreen
        key={line.id}
        id={lineAnchor(line, locale)}
        line={line}
        locale={locale}
        heading="h2"
        titleId={`${line.id}-title`}
        title={content.title[locale]}
        text={content.text[locale]}
        // One control pauses every scene of the page: the first screen carries it.
        pause={index === 0}
        later
        chips={
          <ul className="flex flex-wrap gap-2">
            {content.chips.map((chip) => (
              <li key={chip.label.es}>
                <a href={chip.subpage && isListed(chip.subpage) ? localizedPath(chip.subpage, locale) : services} className="chip">
                  {chip.label[locale]}
                </a>
              </li>
            ))}
          </ul>
        }
        actions={
          <>
            <a href={quoteFormHref(locale, homeTexts.quoteId[locale], line.id)} className={lineButtonClass(line.id)}>
              {content.quote[locale]}
            </a>
            <AppLink href={line.pathname} className={buttonClass.line}>
              {content.view[locale]}
              <ArrowIcon size={16} />
            </AppLink>
          </>
        }
      />
    );
  });
}
