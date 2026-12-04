import type { StaticImageData } from "next/image";
import almarioPrincipal from "@/assets/cases/almario/almario-principal.webp";
import menuLaGranTaquizaPortada from "@/assets/cases/menu-la-gran-taquiza/menu-la-gran-taquiza-portada.webp";
import sistemaExcelPortada from "@/assets/cases/sistema-excel/sistema-excel-portada.webp";

/**
 * The covers of "Trabajo reciente", by the id their cards name (src/content/cases/cards.ts). The
 * same files as in case-images.ts, listed apart: the home page is drawn in the browser, and with
 * its code travel only the pictures it shows, not the list of every picture of every case.
 * The home page fails to build if a card names a cover that is not here (home-work.tsx).
 */
export const recentCovers: Readonly<Record<string, StaticImageData>> = {
  "almario-principal": almarioPrincipal,
  "sistema-excel-portada": sistemaExcelPortada,
  "menu-la-gran-taquiza-portada": menuLaGranTaquizaPortada,
};
