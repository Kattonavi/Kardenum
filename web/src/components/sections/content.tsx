import type { ReactNode } from "react";
import { AppLink } from "@/components/ui/app-link";
import { buttonClass } from "@/components/ui/button";
import { ArrowIcon } from "@/components/ui/icons";
import type { AppPathname } from "@/routes";

// Building blocks of the sections of a page (maquetas B-Linea-*). Inside one band, after the first
// one, each section opens with a 1 px rule; 72 px above the content and 88 px below. Since round 5
// the page of a line gives each section a band of its own (`band`), light and dark in turn, so it
// reads as a screen (spec 014, RF-44): no rule, and the same room above and below. Their lines
// take the quiet rule of the surface they are on (--hairline).

type SectionHeaderProps = {
  /** Small label above the title (kept from the approved mockups). */
  label: string;
  title: string;
  /** id of the <h2>, used as the accessible name of the section. */
  titleId: string;
};

export function SectionHeader({ label, title, titleId }: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-4">
      <p className="eyebrow">{label}</p>
      <h2 id={titleId} className="max-w-[44rem] title-section">
        {title}
      </h2>
    </div>
  );
}

type StackedSectionProps = SectionHeaderProps & {
  id?: string;
  /** The first section of the band has no rule and more room above. */
  first?: boolean;
  /** Extra room below, for the last section before the closing band. */
  last?: boolean;
  /** A band of its own: no rule, the same room above and below. */
  band?: boolean;
  children: ReactNode;
};

/** The room of a section that has a band of its own, above and below. */
export const BAND_ROOM = "py-18 lg:py-26";

/** Section with its header on top and the content below. */
export function StackedSection({ id, first = false, last = false, band = false, children, ...header }: StackedSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={header.titleId}
      className={`flex flex-col ${band ? `gap-10 ${BAND_ROOM}` : first ? "gap-10 py-22" : `gap-8 border-t border-(--rule) pt-18 ${last ? "pb-24" : "pb-22"}`}`}
    >
      <SectionHeader {...header} />
      {children}
    </section>
  );
}

type SplitSectionProps = SectionHeaderProps & {
  id?: string;
  /** Extra room below, for the last section before the closing band. */
  last?: boolean;
  /** The same room below as above (sub-pages, maquetas B-Sub-*). */
  compact?: boolean;
  /** A band of its own: no rule, the same room above and below. */
  band?: boolean;
  children: ReactNode;
};

/** Section with its header on the left and the content on the right; they stack on narrow screens. */
export function SplitSection({ id, last = false, compact = false, band = false, children, ...header }: SplitSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={header.titleId}
      className={`flex flex-wrap items-start gap-x-16 gap-y-8 ${band ? BAND_ROOM : `border-t border-(--rule) pt-18 ${last ? "pb-24" : compact ? "pb-18" : "pb-22"}`}`}
    >
      <div className="flex-[1_1_18rem]">
        <SectionHeader {...header} />
      </div>
      <div className="min-w-0 flex-[2_1_32rem]">{children}</div>
    </section>
  );
}

export type NumberedItem = {
  title: string;
  text: string;
  /** Page of the service; only passed when that page is public. */
  href?: AppPathname;
};

/** Services of a line as numbered rows: number, name in capitals, what it is and a link if it has its own page. */
export function NumberedList({ items, linkLabel }: { items: readonly NumberedItem[]; linkLabel: string }) {
  // The link column is reserved only when some row has a link, so rows stay aligned.
  const hasLinks = items.some((item) => item.href);

  return (
    <ol className="reveal border-t border-(--rule)">
      {items.map((item, index) => (
        // The width kept for the link is for the wide row only: in the column of a phone, with the
        // text at twice its size, it was wider than its column and pushed the page sideways.
        // Below md the row does not fit in one line: the number keeps its own column and the name,
        // the description and the link share the other one, so they all start at the same place
        // (design review on a phone, docs/revisiones/fase-2b-diseno-celular.md).
        <li
          key={item.title}
          className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-x-3 gap-y-3 border-b border-(--hairline) py-7 md:flex md:flex-wrap md:gap-x-8"
        >
          <span aria-hidden="true" className="w-10 shrink-0 font-mono text-xs tracking-[0.1em] text-(--muted-text)">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="flex-[1_1_14rem] title-row">{item.title}</h3>
          <p className="flex-[2_1_22rem] leading-[1.55] text-(--muted-text) max-md:col-start-2">{item.text}</p>
          {item.href ? (
            <AppLink href={item.href} className={`${buttonClass.line} max-md:col-start-2 max-md:justify-self-start md:min-w-38`}>
              {linkLabel}
              <ArrowIcon size={14} />
            </AppLink>
          ) : hasLinks ? (
            <span aria-hidden="true" className="min-w-38 max-md:hidden" />
          ) : null}
        </li>
      ))}
    </ol>
  );
}

export type ChooserCard = { condition: string; need: string; answer: string; text: string };

/** "Which one do you need?": one card per situation, with the kind of project that answers it. */
export function ChooserGrid({ options }: { options: readonly ChooserCard[] }) {
  return (
    <ul className="reveal grid grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))] border-t border-l border-t-(--rule) border-l-(--hairline)">
      {options.map((option) => (
        <li key={option.need} className="flex flex-col gap-3 border-r border-b border-(--hairline) p-7">
          <span className="font-mono text-[0.6875rem] tracking-[0.14em] text-(--muted-text) uppercase">{option.condition}</span>
          <h3 className="title-row">{option.need}</h3>
          <span aria-hidden="true" className="h-0.5 w-8 bg-bronze" />
          <p className="text-lg leading-[1.4] font-semibold">{option.answer}</p>
          <p className="text-[0.9375rem] leading-normal text-(--muted-text)">{option.text}</p>
        </li>
      ))}
    </ul>
  );
}

/** List with a mark per line: a bronze square for what is included, a dash for what is not. */
export function MarkedList({ items, mark = "included", roomy = false }: { items: readonly string[]; mark?: "included" | "excluded"; roomy?: boolean }) {
  return (
    <ul className="reveal border-t border-(--hairline)">
      {items.map((item) => (
        <li key={item} className={`flex items-baseline border-b border-(--hairline) leading-normal ${roomy ? "gap-4 py-4" : "gap-3.5 py-3.5"}`}>
          <span aria-hidden="true" className={`shrink-0 ${mark === "included" ? "size-2 bg-bronze" : "h-0.5 w-2 bg-(--muted-text)"}`} />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** What a service covers, as numbered cards under one rule (maquetas B-Sub-*, "Qué hacemos"). */
export function NumberedCards({ items }: { items: readonly { title: string; text: string }[] }) {
  return (
    <ol className="reveal grid grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))] gap-8 border-t border-(--rule) pt-8">
      {items.map((item, index) => (
        <li key={item.title} className="flex flex-col gap-3">
          <span aria-hidden="true" className="font-mono text-xs tracking-[0.1em]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span aria-hidden="true" className="h-0.5 w-8 bg-bronze" />
          <h3 className="title-step">{item.title}</h3>
          <p className="text-[0.9375rem] leading-normal text-(--muted-text)">{item.text}</p>
        </li>
      ))}
    </ol>
  );
}

export type RelatedLink = { label: string; name: string; href: AppPathname };

/**
 * Related services: one cell per service, the whole cell is the link. The cells are measured in
 * rem (250 px at the default size): a name is one or two long words in capitals, and with larger
 * text a cell fixed in px would be narrower than its longest word.
 */
export function RelatedGrid({ items }: { items: readonly RelatedLink[] }) {
  return (
    <ul className="reveal grid grid-cols-[repeat(auto-fit,minmax(min(15.625rem,100%),1fr))] border-t border-l border-t-(--rule) border-l-(--hairline)">
      {items.map((item) => (
        <li key={`${item.label} ${item.name}`} className="flex min-w-0 border-r border-b border-(--hairline)">
          <AppLink href={item.href} className="flex min-h-35 min-w-0 flex-1 flex-col gap-2.5 p-6 transition-colors duration-150 hover:bg-[#e4e3dd]">
            <span className="font-mono text-[0.6875rem] tracking-[0.14em] text-(--muted-text) uppercase">{item.label}</span>
            <span className="title-row">{item.name}</span>
            <ArrowIcon size={18} className="mt-auto" />
          </AppLink>
        </li>
      ))}
    </ul>
  );
}

export type Step = { number: string; title: string; text: string };

type StepsSectionProps = {
  /** The label is the heading of this section (it has no larger title in the first mockups). */
  label: string;
  /** In a band of its own the section has a title, and the label goes over it. */
  title?: string;
  titleId: string;
  steps: readonly Step[];
  /** "home": no rule above. "page": a rule above, as every section after the first. "band": a band of its own, with its title. */
  variant: "home" | "page" | "band";
};

/** Steps in order. The numbers stay: the order is the information. */
export function StepsSection({ label, title, titleId, steps, variant }: StepsSectionProps) {
  return (
    <section aria-labelledby={titleId} className={`flex flex-col ${variant === "band" ? `gap-10 ${BAND_ROOM}` : variant === "home" ? "gap-8 pb-24" : "gap-8 border-t border-(--rule) pt-18 pb-22"}`}>
      {variant === "band" && title ? (
        <SectionHeader label={label} title={title} titleId={titleId} />
      ) : (
        <h2 id={titleId} className="type-label text-(--muted-text)">
          {label}
        </h2>
      )}
      <ol
        className={`reveal grid gap-8 ${
          variant === "home"
            ? "grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))]"
            : "grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))]"
        }`}
      >
        {steps.map((step) => (
          <li key={step.number} className="flex flex-col gap-3">
            <span aria-hidden="true" className="font-mono text-xs tracking-[0.1em]">
              {step.number}
            </span>
            <span aria-hidden="true" className="h-0.5 w-8 bg-bronze" />
            <h3 className="title-step">{step.title}</h3>
            <p className="text-[0.9375rem] leading-normal text-(--muted-text)">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
