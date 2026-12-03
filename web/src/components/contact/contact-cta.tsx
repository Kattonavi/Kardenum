import { useLocale, useTranslations } from "next-intl";
import { isAppLocale } from "@/i18n/locales";
import { ClosingBand, type ClosingBandProps } from "./closing-band";

/**
 * The closing band of a page (closing-band.tsx), with its texts from the interface messages. The
 * home page does not use this one: its body is drawn in the browser, where the messages never
 * arrive, and it gives the band its own copy of them (src/content/home.ts, homeClosing).
 */
export function ContactCta(props: ClosingBandProps) {
  const t = useTranslations("ContactCta");
  const channels = useTranslations("Channels");
  const sections = useTranslations("Sections");
  const contact = useTranslations("ContactPage");
  const locale = useLocale();

  return (
    <ClosingBand
      {...props}
      locale={isAppLocale(locale) ? locale : "es"}
      texts={{
        id: t("id"),
        label: t("label"),
        title: t("title"),
        titleAccent: t("titleAccent"),
        lead: t("lead"),
        text: t("text"),
        faq: t("faq"),
        quote: t("quote"),
        channelsLabel: t("channelsLabel"),
        whatsappAction: t("whatsappAction"),
        discordAction: t("discordAction"),
        channels: { whatsapp: channels("whatsapp"), discord: channels("discord"), email: channels("email"), pending: channels("pending") },
        quoteId: contact("quoteId"),
        community: { text: sections("communityText"), action: sections("communityAction") },
      }}
    />
  );
}
