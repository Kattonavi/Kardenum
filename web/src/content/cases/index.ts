import type { PortfolioCase } from "../types";
import { almarioCase } from "./almario";
import { kaelionCase } from "./kaelion";
import { kardenumCase } from "./kardenum";
import { menuLaGranTaquizaCase } from "./menu-la-gran-taquiza";
import { piezasRedesCase } from "./piezas-redes";
import { plataformaMinecraftCase } from "./plataforma-minecraft";
import { sistemaDiscordCase } from "./sistema-discord";
import { sistemaExcelCase } from "./sistema-excel";

/**
 * Every case of the portfolio, in the order of the index; "next project" follows it too: the ones
 * with pictures first, in the order of "Trabajo reciente" (cards.ts), then the two that wait for
 * theirs. Adding a case is adding its file and listing it here. Private cases may be listed (they
 * count for nothing and are never generated: src/lib/portfolio.ts).
 */
export const portfolioCases: readonly PortfolioCase[] = [
  almarioCase,
  sistemaExcelCase,
  plataformaMinecraftCase,
  menuLaGranTaquizaCase,
  sistemaDiscordCase,
  piezasRedesCase,
  kardenumCase,
  kaelionCase,
];
