import Link from "next/link";
import { FixedImage } from "@/components/ui/fixed-image";
import { ArrowIcon } from "@/components/ui/icons";
import { lineNames } from "@/content/service-lines";
import type { PictureCard } from "@/content/types";
import type { AppLocale } from "@/i18n/locales";
import { entryPath } from "@/routes";

type WorkCardProps = {
  item: PictureCard;
  /** The file of its cover: the caller has it (the home page from its own short list, a page of the server from the registry of case pictures). */
  picture: { readonly src: string; readonly width: number; readonly height: number };
  locale: AppLocale;
  /** "Ver proyecto", in the language of the page. */
  viewLabel: string;
  /** Across the two columns, with the picture beside the text: on the left, or on the right. */
  wide?: "picture-first" | "text-first";
  heading?: "h3";
};

/**
 * The card of a case (round 5 mockups, "Trabajo reciente"; spec 014, RF-64): its picture in
 * 16:10, the lines it belongs to, its name, one sentence and "Ver proyecto". The whole card leads
 * to the case. It reads no interface message: the home page draws it from a client component.
 * A case without a picture has no card of this kind (the index of the portfolio lists them all):
 * the type of the card says so.
 */
export function WorkCard({ item, picture, locale, viewLabel, wide }: WorkCardProps) {
  const name = item.name[locale];

  return (
    <article className={wide ? (wide === "text-first" ? "work-card work-card-wide work-card-flip" : "work-card work-card-wide") : "work-card"}>
      <div>
        <FixedImage picture={picture} alt={item.cover.alt[locale]} width={wide ? 750 : 640} />
      </div>
      <div>
        <span>{item.label?.[locale] ?? lineNames(item.lines, locale)}</span>
        <h3 className={wide ? "title-feature" : "title-card"}>{name}</h3>
        <p>{item.summary[locale]}</p>
        {/* Six cards say "Ver proyecto": the name of each link says which one. Not fetched ahead: the
            page of a case asks for its main picture early, and fetching it for every card on screen
            would download pictures of pages the visitor may never open. */}
        <Link href={entryPath("/portafolio/[slug]", item.slug, locale)} prefetch={false} aria-label={`${viewLabel}: ${name}`} className="btn-line">
          {viewLabel}
          <ArrowIcon size={16} />
        </Link>
      </div>
    </article>
  );
}
