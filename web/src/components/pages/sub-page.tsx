import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { ContactCta } from "@/components/contact/contact-cta";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Container } from "@/components/layout/container";
import { MarkedList, NumberedCards, RelatedGrid, SplitSection, StackedSection, StepsSection } from "@/components/sections/content";
import { FaqSection } from "@/components/sections/faq";
import { LineScreen, lineButtonClass } from "@/components/sections/line-screen";
import { JsonLd } from "@/components/seo/json-ld";
import { buttonClass } from "@/components/ui/button";
import { ArrowIcon } from "@/components/ui/icons";
import { WrittenTitle } from "@/components/ui/title-lines";
import { homeTexts } from "@/content/home";
import { linePages } from "@/content/lines";
import { getPageName } from "@/content/pages";
import { serviceLines } from "@/content/service-lines";
import { subpages } from "@/content/subpages";
import type { SubpageId } from "@/content/types";
import { isAppLocale } from "@/i18n/locales";
import { getChannelHref, quoteFormHref } from "@/lib/contact";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbTrail } from "@/routes";

type LocaleParams = Promise<{ locale: string }>;

export async function subpageMetadata(id: SubpageId, params: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  if (!isAppLocale(locale)) notFound();
  return buildPageMetadata(subpages[id].pathname, locale);
}

/**
 * Page of one service inside its line (spec 004; spec 014, RF-71), for the six sub-pages. Its
 * first screen is the screen of its line, with the colour and the scene of the line and the title
 * of the service; under it, its sections of always with all their text, each one in a band of its
 * own, light and dark in turn, as on the page of the line.
 * The works and the guides of the service join the page with the portfolio and the guides.
 */
export async function SubPage({ id, params }: { id: SubpageId; params: LocaleParams }) {
  const { locale } = await params;
  if (!isAppLocale(locale)) notFound();

  const page = subpages[id];
  const line = serviceLines.find((candidate) => candidate.id === page.line);
  if (!line) throw new Error(`Unknown service line: ${page.line}`);
  const [sections, cta, contact] = await Promise.all([
    getTranslations({ locale, namespace: "Sections" }),
    getTranslations({ locale, namespace: "ContactCta" }),
    getTranslations({ locale, namespace: "ContactPage" }),
  ]);
  const community = linePages[page.line].kind === "community";
  const contactAnchor = `#${cta("id")}`;
  // Community services are quoted on Discord, once the invitation exists; the others in the quote form, with their line chosen.
  const primaryHref = community ? (getChannelHref("discord") ?? contactAnchor) : quoteFormHref(locale, contact("quoteId"), page.line);
  const externalPrimary = primaryHref.startsWith("http");
  const titleText = [...page.hero.titleLines[locale], page.hero.titleAccent[locale]].join(" ").replace(/\.$/, "");

  // The sections of the page, in order. Each one gets a band of its own (below).
  const bands: ReactNode[] = [
    <StackedSection key="offer" band label={sections("offer")} title={page.offer.title[locale]} titleId="offer-title">
      <NumberedCards items={page.offer.items.map((item) => ({ title: item.title[locale], text: item.text[locale] }))} />
    </StackedSection>,
    <SplitSection key="deliverables" band label={sections("deliverables")} title={page.deliverables.title[locale]} titleId="deliverables-title">
      <div className="flex flex-col gap-10">
        <MarkedList roomy items={page.deliverables.items.map((item) => item[locale])} />
        {page.deliverables.chips ? (
          <div className="flex flex-col gap-3.5">
            <h3 className="title-row">{page.deliverables.chips.label[locale]}</h3>
            <ul className="flex flex-wrap gap-2">
              {page.deliverables.chips.items.map((chip) => (
                <li key={chip} className="inline-flex min-h-9 items-center border border-(--chip-rule) px-3.5 font-mono text-xs tracking-[0.1em] uppercase">
                  {chip}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </SplitSection>,
    <StepsSection
      key="process"
      variant="band"
      label={homeTexts.processLabel[locale]}
      title={homeTexts.processTitle[locale]}
      titleId="process-title"
      steps={page.process.map((step, index) => ({
        number: String(index + 1).padStart(2, "0"),
        title: step.title[locale],
        text: step.text[locale],
      }))}
    />,
    <FaqSection
      key="faq"
      variant="band"
      label={sections("faq")}
      title={page.faq.title[locale]}
      titleId="faq-title"
      items={page.faq.items.map((faq) => ({ id: faq.id, question: faq.question[locale], answer: faq.answer[locale] }))}
    />,
    <StackedSection key="related" band label={sections("related")} title={page.related.title[locale]} titleId="related-title">
      <RelatedGrid
        items={page.related.items.map((item) => ({
          label: serviceLines.find((candidate) => candidate.id === item.line)?.name[locale] ?? "",
          name: item.name[locale],
          href: item.pathname,
        }))}
      />
    </StackedSection>,
  ];

  return (
    <>
      <JsonLd
        nodes={[
          breadcrumbJsonLd(locale, breadcrumbTrail(page.pathname).map((pathname) => ({ name: getPageName(pathname)[locale], pathname }))),
          serviceJsonLd(locale, { name: titleText, description: page.meta.description[locale], pathname: page.pathname }),
        ]}
      />
      <LineScreen
        line={line}
        locale={locale}
        heading="h1"
        titleId="line-title"
        fit
        title={<WrittenTitle lines={page.hero.titleBeside[locale].split(" / ")} accent={page.hero.titleAccent[locale]} />}
        text={page.hero.text[locale]}
        pause
        before={<Breadcrumbs pathname={page.pathname} locale={locale} label={sections("breadcrumb")} />}
        actions={
          <>
            <a href={primaryHref} className={lineButtonClass(page.line)} {...(externalPrimary ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              {page.hero.cta[locale]}
            </a>
            <a href={contactAnchor} className={buttonClass.line}>
              {sections("otherChannels")}
              <ArrowIcon size={16} />
            </a>
          </>
        }
      />

      {/* Light and dark in turn, counted from the end: the last band is always light, because the closing band after it is ink. */}
      {bands.map((band, index) => (
        <div key={index} className={(bands.length - 1 - index) % 2 === 0 ? "surface-stone" : "surface-ink"}>
          <Container>{band}</Container>
        </div>
      ))}

      <ContactCta first={community ? "discord" : "whatsapp"} community={community} line={page.line} />
    </>
  );
}
