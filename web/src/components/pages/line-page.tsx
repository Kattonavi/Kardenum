import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { ContactCta } from "@/components/contact/contact-cta";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Container } from "@/components/layout/container";
import { ChooserGrid, MarkedList, NumberedList, SplitSection, StackedSection, StepsSection } from "@/components/sections/content";
import { LineScreen, lineButtonClass } from "@/components/sections/line-screen";
import { HeroStrip } from "@/components/sections/page-hero";
import { getCaseImage } from "@/components/portfolio/case-images";
import { WorkCard } from "@/components/portfolio/work-card";
import { JsonLd } from "@/components/seo/json-ld";
import { AppLink } from "@/components/ui/app-link";
import { buttonClass } from "@/components/ui/button";
import { ArrowIcon } from "@/components/ui/icons";
import { WrittenTitle } from "@/components/ui/title-lines";
import { homeTexts, processSteps } from "@/content/home";
import { linePages } from "@/content/lines";
import { getPageName } from "@/content/pages";
import { serviceLines } from "@/content/service-lines";
import type { ServiceLineId } from "@/content/types";
import { isAppLocale } from "@/i18n/locales";
import { getChannelHref } from "@/lib/contact";
import { isPendingRef, visibleCases } from "@/lib/portfolio";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbTrail, isListed } from "@/routes";

type LocaleParams = Promise<{ locale: string }>;

function getLine(id: ServiceLineId) {
  const line = serviceLines.find((candidate) => candidate.id === id);
  if (!line) throw new Error(`Unknown service line: ${id}`);
  return line;
}

export async function lineMetadata(id: ServiceLineId, params: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  if (!isAppLocale(locale)) notFound();
  return buildPageMetadata(getLine(id).pathname, locale);
}

/**
 * Page of a service line, for the six lines (spec 014, RF-44). Its first screen is the line
 * screen: the colour of the line, its scene and the title of the page. Under it, the sections of
 * always with all their text (maquetas B-Linea-*), each one in a band of its own, light and dark
 * in turn, so each reads as a screen. The content decides which sections exist: "which one do you
 * need?" and "what you get" on service lines, the scope and the Discord-first closing on
 * community lines. Works and guides join when those sections of the site are public.
 */
export async function LinePage({ id, params }: { id: ServiceLineId; params: LocaleParams }) {
  const { locale } = await params;
  if (!isAppLocale(locale)) notFound();

  const line = getLine(id);
  const page = linePages[id];
  const [sections, cta] = await Promise.all([getTranslations({ locale, namespace: "Sections" }), getTranslations({ locale, namespace: "ContactCta" })]);
  const community = page.kind === "community";
  const contactAnchor = `#${cta("id")}`;
  // On community lines the main button goes straight to Discord once the invitation exists.
  const primaryHref = community ? (getChannelHref("discord") ?? contactAnchor) : contactAnchor;
  const externalPrimary = primaryHref.startsWith("http");
  const works = isListed("/portafolio")
    ? visibleCases().flatMap((item) => (item.lines.includes(id) && !isPendingRef(item.cover) && item.cover.kind === "image" ? [{ ...item, cover: item.cover }] : []))
    : [];
  const steps = processSteps.map((step, index) => ({
    number: step.number,
    title: step.title[locale],
    text: index === 0 ? page.processFirstStep[locale] : step.text[locale],
  }));

  // The sections of the page, in order. Each one gets a band of its own (below).
  const bands: ReactNode[] = [
    <StackedSection key="services" band id={sections("servicesId")} label={sections("services")} title={page.services.title[locale]} titleId="services-title">
      <NumberedList
        linkLabel={sections("viewService")}
        items={page.services.items.map((service) => ({
          title: service.title[locale],
          text: service.text[locale],
          href: service.subpage && isListed(service.subpage) ? service.subpage : undefined,
        }))}
      />
      {page.services.note ? <p className="max-w-[44rem] leading-[1.6] text-(--muted-text)">{page.services.note[locale]}</p> : null}
    </StackedSection>,
    page.chooser ? (
      <StackedSection key="chooser" band label={sections("chooser")} title={page.chooser.title[locale]} titleId="chooser-title">
        <ChooserGrid
          options={page.chooser.options.map((option) => ({
            condition: option.condition[locale],
            need: option.need[locale],
            answer: option.answer[locale],
            text: option.text[locale],
          }))}
        />
      </StackedSection>
    ) : null,
    page.deliverables ? (
      <SplitSection key="deliverables" band label={sections("deliverables")} title={page.deliverables.title[locale]} titleId="deliverables-title">
        <MarkedList items={page.deliverables.items.map((item) => item[locale])} />
      </SplitSection>
    ) : null,
    page.scope ? (
      <SplitSection key="scope" band label={sections("scope")} title={page.scope.title[locale]} titleId="scope-title">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-8">
          <div className="flex flex-col gap-3.5">
            <h3 className="title-row">{sections("does")}</h3>
            <MarkedList items={page.scope.does.map((item) => item[locale])} />
          </div>
          <div className="flex flex-col gap-3.5">
            <h3 className="title-row">{sections("doesNot")}</h3>
            <MarkedList mark="excluded" items={page.scope.doesNot.map((item) => item[locale])} />
          </div>
        </div>
      </SplitSection>
    ) : null,
    // The cases of the line that have a picture, with the card of the home page (spec 014, RF-65).
    works.length > 0 ? (
      <StackedSection key="works" band label={sections("works")} title={sections("lineWork")} titleId="works-title">
        <ul className="work-grid">
          {works.map((item) => (
            <li key={item.id}>
              <WorkCard item={item} picture={getCaseImage(item.cover.image)} locale={locale} viewLabel={homeTexts.viewProject[locale]} />
            </li>
          ))}
        </ul>
        <AppLink href="/portafolio" className={`${buttonClass.line} self-start`}>
          {sections("viewPortfolio")}
          <ArrowIcon size={16} />
        </AppLink>
      </StackedSection>
    ) : null,
    // The questions of the line live on the questions page (spec 012, RF-43): the closing band links to its group.
    <StepsSection key="process" variant="band" label={homeTexts.processLabel[locale]} title={homeTexts.processTitle[locale]} titleId="process-title" steps={steps} />,
  ].filter(Boolean);

  return (
    <>
      <JsonLd
        nodes={[
          breadcrumbJsonLd(locale, breadcrumbTrail(line.pathname).map((pathname) => ({ name: getPageName(pathname)[locale], pathname }))),
          serviceJsonLd(locale, { name: line.name[locale], description: page.meta.description[locale], pathname: line.pathname }),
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
        before={<Breadcrumbs pathname={line.pathname} locale={locale} label={sections("breadcrumb")} />}
        actions={
          <>
            <a href={primaryHref} className={lineButtonClass(id)} {...(externalPrimary ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              {page.hero.cta[locale]}
            </a>
            <a href={`#${sections("servicesId")}`} className={buttonClass.line}>
              {sections("viewServices")}
              <ArrowIcon size={16} />
            </a>
          </>
        }
        after={<HeroStrip label={page.strip.label[locale]} items={page.strip.items[locale]} />}
      />

      {/* Light and dark in turn, counted from the end: the last band is always light, because the closing band after it is ink. */}
      {bands.map((band, index) => (
        <div key={index} className={(bands.length - 1 - index) % 2 === 0 ? "surface-stone" : "surface-ink"}>
          <Container>{band}</Container>
        </div>
      ))}

      <ContactCta first={community ? "discord" : "whatsapp"} community={community} line={id} />
    </>
  );
}
