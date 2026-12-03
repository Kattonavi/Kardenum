import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { use } from "react";
import { ContactCta } from "@/components/contact/contact-cta";
import { HomeMain } from "@/components/home/home-main";
import { JsonLd } from "@/components/seo/json-ld";
import { isAppLocale } from "@/i18n/locales";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isAppLocale(locale)) notFound();
  return buildPageMetadata("/", locale);
}

// Home (docs/handoff/ronda-5/maquetas, spec 014, RF-50 to RF-56): the site as a landing, one idea
// per screen. The first screen, the six line screens, what the studio can do, how it works, four
// of the general questions and the closing band. "Trabajo reciente" joins after the line screens
// with the cases of the portfolio.
export default function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  if (!isAppLocale(locale)) notFound();

  return (
    <>
      <JsonLd nodes={[organizationJsonLd(locale), websiteJsonLd()]} />
      <HomeMain locale={locale} />
      <ContactCta />
    </>
  );
}
