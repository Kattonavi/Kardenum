import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { ContactCta } from "@/components/contact/contact-cta";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/sections/page-hero";
import { LineRow } from "@/components/scenes/line-card";
import { MotionToggle } from "@/components/scenes/motion-toggle";
import { ScenesSheet } from "@/components/scenes/scenes-sheet";
import { JsonLd } from "@/components/seo/json-ld";
import { AppLink } from "@/components/ui/app-link";
import { buttonClass } from "@/components/ui/button";
import { homeLines } from "@/content/home";
import { getPageName } from "@/content/pages";
import { serviceLines } from "@/content/service-lines";
import { isAppLocale } from "@/i18n/locales";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbTrail, isListed, localizedPath } from "@/routes";

const PATHNAME = "/servicios";

export async function generateMetadata({ params }: PageProps<"/[locale]/servicios">): Promise<Metadata> {
  const { locale } = await params;
  if (!isAppLocale(locale)) notFound();
  return buildPageMetadata(PATHNAME, locale);
}

// Index of the six service lines (maqueta B-Servicios; six rows with their scenes since spec 014, RF-72).
export default async function ServicesPage({ params }: PageProps<"/[locale]/servicios">) {
  const { locale } = await params;
  if (!isAppLocale(locale)) notFound();
  const [t, sections, cta, home] = await Promise.all([
    getTranslations({ locale, namespace: "ServicesPage" }),
    getTranslations({ locale, namespace: "Sections" }),
    getTranslations({ locale, namespace: "ContactCta" }),
    getTranslations({ locale, namespace: "Home" }),
  ]);

  return (
    <>
      <JsonLd nodes={[breadcrumbJsonLd(locale, breadcrumbTrail(PATHNAME).map((pathname) => ({ name: getPageName(pathname)[locale], pathname })))]} />
      <PageHero
        label={t("label")}
        titleLines={[t("titleLine")]}
        titleAccent={t("titleAccent")}
        text={t("text")}
        spacing="pt-10 pb-14"
        before={<Breadcrumbs pathname={PATHNAME} locale={locale} label={sections("breadcrumb")} />}
        actions={
          <>
            <a href={`#${cta("id")}`} className={buttonClass.primary}>
              {t("quote")}
            </a>
            {isListed("/portafolio") ? (
              <AppLink href="/portafolio" className={buttonClass.secondary}>
                {t("portfolio")}
              </AppLink>
            ) : null}
          </>
        }
      />

      {/* The six lines as rows, on ink (spec 014, RF-72): the scene of each one, small, beside its name, its sentence,
          its chips and its link. A chip leads to the page of its service when it has one, and to the services of its line if not. */}
      <div className="surface-ink">
        <Container>
          <section aria-label={t("linesLabel")} className="flex flex-col gap-5 pb-22">
            <ScenesSheet />
            <MotionToggle className="self-end" />
            <ul className="flex flex-col">
              {serviceLines.map((line) => {
                const services = `${localizedPath(line.pathname, locale)}#${sections("servicesId")}`;
                return (
                  <LineRow
                    key={line.id}
                    line={line}
                    locale={locale}
                    viewLabel={home("viewLine", { name: line.name[locale] })}
                    chips={homeLines[line.id].chips.map((chip) => ({
                      label: chip.label[locale],
                      href: chip.subpage && isListed(chip.subpage) ? localizedPath(chip.subpage, locale) : services,
                    }))}
                  />
                );
              })}
            </ul>
          </section>
        </Container>
      </div>

      <div className="surface-stone">
        <Container>
          <section aria-labelledby="guidance-title" className="flex flex-wrap items-center justify-between gap-x-12 gap-y-6 py-22">
            <div className="flex flex-[1_1_26rem] flex-col gap-3">
              <h2 id="guidance-title" className="title-section">
                {t("guidanceTitle")}
              </h2>
              <p className="max-w-[36rem] text-[1.0625rem] leading-[1.6] text-(--muted-text)">{t("guidanceText")}</p>
            </div>
            <AppLink href="/contacto" className={buttonClass.dark}>
              {t("guidanceAction")}
            </AppLink>
          </section>
        </Container>
      </div>

      <ContactCta />
    </>
  );
}
