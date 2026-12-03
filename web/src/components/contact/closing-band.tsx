import { Container } from "@/components/layout/container";
import { buttonClass } from "@/components/ui/button";
import { ArrowIcon } from "@/components/ui/icons";
import { lineAnchor, serviceLines } from "@/content/service-lines";
import type { ServiceLineId } from "@/content/types";
import type { AppLocale } from "@/i18n/locales";
import { type ContactChannel, getChannelHref, getWrittenEmail, hasPendingChannels, quoteFormHref } from "@/lib/contact";
import { localizedPath } from "@/routes";
import { ChannelLink } from "./channel-link";

const CHANNEL_ORDER: Record<"whatsapp" | "discord", readonly ContactChannel[]> = {
  whatsapp: ["whatsapp", "discord", "email"],
  discord: ["discord", "whatsapp", "email"],
};

/** Every text of the closing band, in the language of the page. */
export type ClosingTexts = {
  /** Anchor of the band. */
  readonly id: string;
  readonly label: string;
  /** The title, which ends with `titleAccent`: that part goes in the accent. */
  readonly title: string;
  readonly titleAccent: string;
  readonly lead: string;
  readonly text: string;
  readonly faq: string;
  readonly quote: string;
  readonly channelsLabel: string;
  readonly whatsappAction: string;
  readonly discordAction: string;
  /** The names of the channels and the note of the ones that are not open yet. */
  readonly channels: { readonly whatsapp: string; readonly discord: string; readonly email: string; readonly pending: string };
  /** Anchor of the quote form on the Contact page. */
  readonly quoteId: string;
  /** The invitation to the studio's Discord server, on community pages. */
  readonly community?: { readonly text: string; readonly action: string };
};

export type ClosingBandProps = {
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
 *
 * It takes its texts as they are, and reads no interface message: the pages give it the messages
 * (ContactCta, contact-cta.tsx) and the home page, which is drawn in the browser, its own copy.
 */
export function ClosingBand({ texts: t, locale, first = "whatsapp", community = false, line, faqLink = true }: ClosingBandProps & { texts: ClosingTexts; locale: AppLocale }) {
  const quoteHref = quoteFormHref(locale, t.quoteId, line);
  // On the page of a line the link lands on the questions of that line.
  const lineOfPage = line ? serviceLines.find((candidate) => candidate.id === line) : undefined;
  const faqHref = `${localizedPath("/preguntas-frecuentes", locale)}${lineOfPage ? `#${lineAnchor(lineOfPage, locale)}` : ""}`;
  const email = getWrittenEmail();
  const lastWord = t.faq.lastIndexOf(" ") + 1;

  return (
    // Never on the first screen: laid out when the visitor comes near (band-later, globals.css),
    // with its height guessed until then: one column on a phone, two on a wide window.
    <div className="band-later surface-ink [--band-size:58rem] lg:[--band-size:41rem]">
      <Container>
        <section id={t.id} aria-labelledby="contact-cta-title" className="closing">
          <div>
            <p className="eyebrow">{t.label}</p>
            <h2 id="contact-cta-title" className="title-closing">
              {t.title.slice(0, t.title.length - t.titleAccent.length)}
              <span className="text-(--accent-title)">{t.titleAccent}</span>
            </h2>
            <p className="max-w-[44ch] lede">{t.lead}</p>
            {faqLink ? (
              // A plain link: it may carry the anchor of a group, which the typed routes do not describe.
              <a href={faqHref} data-faq-link className="text-link">
                {t.faq.slice(0, lastWord)}
                {/* The last word never leaves the arrow alone on a line of its own. */}
                <span>
                  {t.faq.slice(lastWord)}
                  <ArrowIcon size={14} />
                </span>
              </a>
            ) : null}
          </div>
          <div>
            <p className="lede">{t.text}</p>
            <a href={quoteHref} className={buttonClass.primary}>
              {t.quote}
            </a>
            <ul aria-label={t.channelsLabel} className="closing-channels">
              {CHANNEL_ORDER[first].map((channel) => (
                <li key={channel}>
                  <span>{t.channels[channel]}</span>
                  {channel === "whatsapp" ? (
                    <a href={quoteHref}>{t.whatsappAction}</a>
                  ) : channel === "discord" ? (
                    <ChannelLink channel="discord">{t.discordAction}</ChannelLink>
                  ) : email.href ? (
                    <a href={email.href}>{email.text}</a>
                  ) : (
                    <span data-written-email>{email.text}</span>
                  )}
                </li>
              ))}
            </ul>
            {hasPendingChannels(["discord", "email"]) ? <p className="type-label text-(--muted-text)">[{t.channels.pending}]</p> : null}
          </div>
        </section>
        {community && t.community ? (
          <section aria-label={t.channels.discord} className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-line py-10">
            <p className="leading-[1.6] text-(--muted-text)">{t.community.text}</p>
            <ChannelLink
              channel="discord"
              className={`inline-flex min-h-11 items-center gap-2.5 text-[0.9375rem] font-medium ${
                getChannelHref("discord") === null ? "" : "transition-colors duration-150 hover:text-(--accent-text)"
              }`}
            >
              {t.community.action}
              <ArrowIcon size={16} />
            </ChannelLink>
          </section>
        ) : null}
      </Container>
    </div>
  );
}
