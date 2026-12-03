import { Container } from "@/components/layout/container";
import { homeTexts, processSteps } from "@/content/home";
import type { AppLocale } from "@/i18n/locales";

/**
 * "Cómo trabajamos" of the home page (spec 014, RF-54): the four steps of always on ink, each
 * under a bronze square and the line that joins it to the next. The numbers stay: the order is
 * the information.
 */
export function HomeProcess({ locale }: { locale: AppLocale }) {

  return (
    <section aria-labelledby="process-title" className="band-later band-jump surface-ink [--band-size:36rem]">
      <Container className="flex flex-col gap-12 py-18 lg:gap-16 lg:py-28">
        <div className="flex flex-col gap-4.5">
          <p className="eyebrow">{homeTexts.processLabel[locale]}</p>
          <h2 id="process-title" className="title-section">
            {homeTexts.processTitle[locale]}
          </h2>
        </div>
        <ol className="home-steps">
          {processSteps.map((step) => (
            <li key={step.number}>
              <span className="numeral uppercase">{`${homeTexts.stepLabel[locale]} ${step.number}`}</span>
              <h3 className="title-step">{step.title[locale]}</h3>
              <p>{step.text[locale]}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
