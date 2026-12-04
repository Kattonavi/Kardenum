import type { PortfolioCase } from "../types";
import { almarioCase } from "./almario";
import { concursoDeDebateCase } from "./concurso-de-debate";
import { diaMundialDelAguaCase } from "./dia-mundial-del-agua";
import { feriaDePensionesCase } from "./feria-de-pensiones";
import { jornadaDeVacunacionCase } from "./jornada-de-vacunacion";
import { menuLaGranTaquizaCase } from "./menu-la-gran-taquiza";
import { plataformaMinecraftCase } from "./plataforma-minecraft";
import { sistemaDiscordCase } from "./sistema-discord";
import { sistemaExcelCase } from "./sistema-excel";

/**
 * Every case of the portfolio, in the order of the index; "next project" follows it too: the six
 * of "Trabajo reciente" in their order (cards.ts), then the other three social media pieces
 * (spec 014, decision 42). Adding a case is adding its file and listing it here. Private cases
 * may be listed (they count for nothing and are never generated: src/lib/portfolio.ts).
 */
export const portfolioCases: readonly PortfolioCase[] = [
  almarioCase,
  sistemaExcelCase,
  plataformaMinecraftCase,
  menuLaGranTaquizaCase,
  sistemaDiscordCase,
  diaMundialDelAguaCase,
  feriaDePensionesCase,
  jornadaDeVacunacionCase,
  concursoDeDebateCase,
];
