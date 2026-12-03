"use client";

import { ClosingBand } from "@/components/contact/closing-band";
import { ScenesSheet } from "@/components/scenes/scenes-sheet";
import { homeClosing, homeTexts } from "@/content/home";
import type { AppLocale } from "@/i18n/locales";
import { HomeFaq } from "./home-faq";
import { HomeHero } from "./home-hero";
import { HomeLines } from "./home-lines";
import { HomeProcess } from "./home-process";
import { HomeStudio } from "./home-studio";
import { HomeWork } from "./home-work";

/**
 * Everything of the home page between the header and the footer, as one client component
 * (spec 014, decision 34). It has no state and no effect: it is a client component because of
 * what Next sends with a page. A server component travels twice in the document, as HTML and as
 * the data the browser rebuilds the page from; a client component travels once, as HTML, and its
 * texts come with its code, in a file apart that does not hold the first paint back. The home
 * page is the longest document of the site, and written twice it does not fit in the first TCP
 * flight (17,891 bytes of 13,560; smoke checks the limit).
 *
 * That is why nothing in here reads the interface messages (they never reach the browser): the
 * texts come from src/content. Without JavaScript the page is the same: the server writes all of it.
 */
export function HomeMain({ locale, work }: { locale: AppLocale; /** With "Trabajo reciente": the portfolio is public. */ work: boolean }) {
  const c = homeClosing;

  return (
    <>
      <HomeHero locale={locale} />
      <ScenesSheet />
      <HomeLines locale={locale} />
      {work ? <HomeWork locale={locale} /> : null}
      <HomeStudio locale={locale} />
      <HomeProcess locale={locale} />
      <HomeFaq locale={locale} />
      <ClosingBand
        locale={locale}
        texts={{
          id: c.id[locale],
          label: c.label[locale],
          title: c.title[locale],
          titleAccent: c.titleAccent[locale],
          lead: c.lead[locale],
          text: c.text[locale],
          faq: c.faq[locale],
          quote: c.quote[locale],
          channelsLabel: c.channelsLabel[locale],
          whatsappAction: c.whatsappAction[locale],
          discordAction: c.discordAction[locale],
          channels: { whatsapp: c.whatsappChannel[locale], discord: c.discordChannel[locale], email: c.emailChannel[locale], pending: c.pendingChannels[locale] },
          quoteId: homeTexts.quoteId[locale],
        }}
      />
    </>
  );
}
