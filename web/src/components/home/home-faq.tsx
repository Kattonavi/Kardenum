import { Container } from "@/components/layout/container";
import { AppLink } from "@/components/ui/app-link";
import { buttonClass } from "@/components/ui/button";
import { ArrowIcon } from "@/components/ui/icons";
import { homeFaqIds, homeFaqs, homeTexts } from "@/content/home";
import type { AppLocale } from "@/i18n/locales";

/**
 * The questions of the home page (spec 014, RF-55): four of the seven general ones, with their
 * answers as they are, in native <details> (the answers are text of the page even when folded,
 * and they open without JavaScript), the first one open. The rest are on the questions page.
 */
export function HomeFaq({ locale }: { locale: AppLocale }) {
  const questions = homeFaqIds.map((id) => {
    const faq = homeFaqs.find((candidate) => candidate.id === id);
    if (!faq) throw new Error(`The home page shows a question that is not one of the general ones: ${id}`);
    return faq;
  });

  return (
    <section aria-labelledby="faq-title" className="band-later band-jump surface-chalk [--band-size:44rem]">
      <Container className="flex flex-col items-start gap-10 py-18 lg:gap-12 lg:py-26">
        <div className="flex flex-col gap-4.5">
          <p className="eyebrow">{homeTexts.faqLabel[locale]}</p>
          <h2 id="faq-title" className="title-section">
            {homeTexts.faqTitle[locale]}
          </h2>
        </div>
        <div className="faq-grid self-stretch">
          {questions.map((faq, index) => (
            <details key={faq.id} open={index === 0} className="faq-item">
              <summary className="faq-question">
                <h3 className="faq-title">{faq.question[locale]}</h3>
              </summary>
              <p className="faq-answer">{faq.answer[locale]}</p>
            </details>
          ))}
        </div>
        <AppLink href="/preguntas-frecuentes" className={buttonClass.line}>
          {homeTexts.faqLink[locale]}
          <ArrowIcon size={16} />
        </AppLink>
      </Container>
    </section>
  );
}
