import { Scene } from "@/components/scenes/scene";
import { AppLink } from "@/components/ui/app-link";
import { buttonClass } from "@/components/ui/button";
import { ArrowIcon } from "@/components/ui/icons";
import type { ServiceLine } from "@/content/types";
import type { AppLocale } from "@/i18n/locales";

type LineRowProps = {
  line: ServiceLine;
  locale: AppLocale;
  /** "Ver {name}", already written for this line. */
  viewLabel: string;
  /** The chips of the line: its services, each one leading somewhere. */
  chips: readonly { readonly label: string; readonly href: string }[];
};

/**
 * A service line as a row of the services index (spec 014, RF-72): its scene, small, on one side;
 * on the other its numeral and name, the sentence the whole site uses for the line, its chips and
 * the link that names where it leads. The whole row is that link (its ::after covers the row), so
 * the link keeps a short name ("Ver Minecraft"); the chips sit over it and keep their own.
 * It is a list item: the parent provides the list.
 */
export function LineRow({ line, locale, viewLabel, chips }: LineRowProps) {
  return (
    <li className="reveal line-row">
      <Scene line={line.id} bare />
      <div>
        <span aria-hidden="true" className="numeral">
          {line.numeral}
        </span>
        <h2 className="title-feature">{line.name[locale]}</h2>
        <p className="max-w-[44ch] lede">{line.summary[locale]}</p>
        <ul className="relative z-10 flex flex-wrap gap-2">
          {chips.map((chip) => (
            <li key={chip.label}>
              <a href={chip.href} className="chip">
                {chip.label}
              </a>
            </li>
          ))}
        </ul>
        <AppLink href={line.pathname} className={`${buttonClass.line} after:absolute after:inset-0`}>
          {viewLabel}
          <ArrowIcon size={16} />
        </AppLink>
      </div>
    </li>
  );
}
