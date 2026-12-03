import { useLocale, useTranslations } from "next-intl";
import { Container } from "@/components/layout/container";
import { buttonClass } from "@/components/ui/button";
import { ArrowIcon } from "@/components/ui/icons";
import { faqAnchor } from "@/content/faq";
import { serviceLines } from "@/content/service-lines";
import type { ServiceLineId } from "@/content/types";
import { isAppLocale } from "@/i18n/locales";
import { type ContactChannel, getChannelHref, getWrittenEmail, hasPendingChannels, quoteFormHref } from "@/lib/contact";
import { localizedPath } from "@/routes";
import { ChannelLink } from "./channel-link";

const CHANNEL_ORDER: Record<"whatsapp" | "discord", readonly ContactChannel[]> = {
  whatsapp: ["whatsapp", "discord", "email"],
  discord: ["discord", "whatsapp", "email"],
};

type ContactCtaProps = {
  /** Channel listed first. Discord on the Minecraft and Discord pages. */
  first?: "whatsapp" | "discord";
  /** Adds the invitation to the studio's Discord server (community landings). */
  community?: boolean;
  /** Line of the page: it arrives preselected in the quote form. */
  line?: ServiceLineId;
  /** False on the questions page itself. */
  faqLink?: boolean;
};

/**
 * Closing band of every page (docs/handoff/ronda-5/maquetas; spec 014, RF-56; one closing for the
 * whole site, spec 012, decision 8): "Hablemos de tu proyecto." and a sentence on one side; on
 * the other a sentence, the button that leads to the quote form and the three contact channels,
 * each one named over its link. A link to the questions page closes the first side.
 *
 * WhatsApp leads to the quote form, which builds the message (plan §4: "llamado a cotizar con la
 * línea ya preseleccionada"). Discord is shown inert while it has no invitation. The e-mail is
 * written out on every page, as an address once it exists and as its bracketed note until then:
 * a page about Minecraft needs it written (spec 008, RF-5; the brand's rules do not take a chat
 * link as the only means of contact), and since round 5 every page has it.
 */
export function ContactCta({ first = "whatsapp", community = false, line, faqLink = true }: ContactCtaProps) {
  const t = useTranslations("ContactCta");
  const channels = useTranslations("Channels");
  const sections = useTranslations("Sections");
  const contact = useTranslations("ContactPage");
  const locale = useLocale();
  const appLocale = isAppLocale(locale) ? locale : "es";
  const quoteHref = quoteFormHref(appLocale, contact("quoteId"), line);
  // On the page of a line the link lands on the questions of that line.
  const lineOfPage = line ? serviceLines.find((candidate) => candidate.id === line) : undefined;
  const faqHref = `${localizedPath("/preguntas-frecuentes", appLocale)}${lineOfPage ? `#${faqAnchor(lineOfPage, appLocale)}` : ""}`;
  const email = getWrittenEmail();
  const title = t("title");
  const accent = t("titleAccent");
  const faqText = t("faq");
  const lastWord = faqText.lastIndexOf(" ") + 1;

  return (
    // Never on the first screen: laid out when the visitor comes near (band-later, globals.css),
    // with its height guessed until then: one column on a phone, two on a wide window.
    <div className="band-later surface-ink [--band-size:58rem] lg:[--band-size:41rem]">
      <Container>
        <section id={t("id")} aria-labelledby="contact-cta-title" className="closing">
          <div>
            <p className="eyebrow">{t("label")}</p>
            <h2 id="contact-cta-title" className="title-closing">
              {title.slice(0, title.length - accent.length)}
              <span className="text-(--accent-title)">{accent}</span>
            </h2>
            <p className="max-w-[44ch] lede">{t("lead")}</p>
            {faqLink ? (
              // A plain link: it may carry the anchor of a group, which the typed routes do not describe.
              <a href={faqHref} data-faq-link className="text-link">
                {faqText.slice(0, lastWord)}
                {/* The last word never leaves the arrow alone on a line of its own. */}
                <span>
                  {faqText.slice(lastWord)}
                  <ArrowIcon size={14} />
                </span>
              </a>
            ) : null}
          </div>
          <div>
            <p className="lede">{t("text")}</p>
            <a href={quoteHref} className={buttonClass.primary}>
              {t("quote")}
            </a>
            <ul aria-label={t("channelsLabel")} className="closing-channels">
              {CHANNEL_ORDER[first].map((channel) => (
                <li key={channel}>
                  <span>{channels(channel)}</span>
                  {channel === "whatsapp" ? (
                    <a href={quoteHref}>{t("whatsappAction")}</a>
                  ) : channel === "discord" ? (
                    <ChannelLink channel="discord">{t("discordAction")}</ChannelLink>
                  ) : email.href ? (
                    <a href={email.href}>{email.text}</a>
                  ) : (
                    <span data-written-email>{email.text}</span>
                  )}
                </li>
              ))}
            </ul>
            {hasPendingChannels(["discord", "email"]) ? <p className="type-label text-(--muted-text)">[{channels("pending")}]</p> : null}
          </div>
        </section>
        {community ? (
          <section aria-label={channels("discord")} className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-line py-10">
            <p className="leading-[1.6] text-(--muted-text)">{sections("communityText")}</p>
            <ChannelLink
              channel="discord"
              className={`inline-flex min-h-11 items-center gap-2.5 text-[0.9375rem] font-medium ${
                getChannelHref("discord") === null ? "" : "transition-colors duration-150 hover:text-(--accent-text)"
              }`}
            >
              {sections("communityAction")}
              <ArrowIcon size={16} />
            </ChannelLink>
          </section>
        ) : null}
      </Container>
    </div>
  );
}
