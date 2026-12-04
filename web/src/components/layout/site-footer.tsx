import { getTranslations } from "next-intl/server";
import { KardenumSymbol } from "@/components/brand/kardenum-symbol";
import { AppLink } from "@/components/ui/app-link";
import { getPageName } from "@/content/pages";
import type { AppLocale } from "@/i18n/locales";
import { entriesIn, entryNotices } from "@/lib/entries";
import { type AppPathname, isListed } from "@/routes";
import { Container } from "./container";
import { FooterNotices } from "./footer-notices";

// Rendered at build time, so the year is the build year.
const YEAR = new Date().getFullYear();

/** The main pages, for the navigation shown when the phone menu cannot open. */
const FALLBACK_LINKS: readonly AppPathname[] = ["/servicios", "/nosotros", "/contacto"];

/**
 * Site footer (docs/handoff/ronda-5/maquetas; spec 014, RF-57): the brand, one row of links
 * (services, about, the questions page, the legal pages and the way back to the top) and the
 * year. The lines are no longer listed here: the services page lists them, one link away. The
 * trademark notices stay, each on the pages of its line only (spec 008).
 * The footer is also where the phone menu control leads before its script runs.
 */
export async function SiteFooter({ locale }: { locale: AppLocale }) {
  const [t, nav] = await Promise.all([getTranslations({ locale, namespace: "Footer" }), getTranslations({ locale, namespace: "Nav" })]);

  return (
    <footer className="band-later surface-ink [--band-size:10rem]">
      <Container>
        {/* Where the phone menu control leads before its script runs (or if it never loads). It is
            shown only when it is the target of that link: with the script, the menu opens instead. */}
        <nav id={t("id")} aria-label={nav("label")} className="hidden flex-wrap gap-x-6 border-t border-(--hairline) py-5 target:flex">
          {FALLBACK_LINKS.map((pathname) => (
            <AppLink key={pathname} href={pathname} className="fallback-link">
              {getPageName(pathname)[locale]}
            </AppLink>
          ))}
        </nav>
        <div className="footer-row">
          <span className="inline-flex items-center gap-2.5">
            <KardenumSymbol size={18} variant="negative" />
            <span className="text-sm tracking-[0.16em] type-display">Kardenum</span>
          </span>
          <nav aria-label={t("label")}>
            <AppLink href="/servicios">{t("services")}</AppLink>
            <AppLink href="/nosotros">{t("about")}</AppLink>
            <AppLink href="/preguntas-frecuentes">{t("faq")}</AppLink>
            {isListed("/guias") ? <AppLink href="/guias">{t("guides")}</AppLink> : null}
            <AppLink href="/legal/privacidad">{t("privacy")}</AppLink>
            <AppLink href="/legal/terminos">{t("terms")}</AppLink>
            {/* "#top" is the top of the page in every browser, with nothing to name. The arrow is the one of the buttons, turned up. */}
            <a href="#top" className="gap-2 arrow-after after:-rotate-45">
              {t("top")}
            </a>
          </nav>
          <span>© {YEAR} Kardenum</span>
        </div>
        {/* Only the entries this build generates, and only the ones with a notice, reach the browser. */}
        <FooterNotices entries={entriesIn(locale, entryNotices())} texts={{ excel: t("excelNotice"), minecraft: t("minecraftNotice"), discord: t("discordNotice") }} />
      </Container>
    </footer>
  );
}
