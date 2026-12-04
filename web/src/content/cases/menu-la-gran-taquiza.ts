import type { PortfolioCase } from "../types";
import { menuLaGranTaquizaCard } from "./cards";

/**
 * Public, with the client named: the founder confirmed it (spec 014, decision 37). The pages of
 * the menu are the piece; they carry the watermark of the studio until the clean file arrives
 * (docs/handoff/ronda-5/contenido/casos.md).
 */
export const menuLaGranTaquizaCase: PortfolioCase = {
  ...menuLaGranTaquizaCard,
  visibilidad: "publico",
  client: { kind: "named", name: "La Gran Taquiza" },
  cardText: {
      es: "Menú de cinco páginas para restaurante",
      en: "Five-page restaurant menu",
    },
  year: 2026,
  hero: menuLaGranTaquizaCard.cover,
  challenge: { pending: "menu-la-gran-taquiza.challenge" },
  work: { pending: "menu-la-gran-taquiza.work" },
  result: { pending: "menu-la-gran-taquiza.result" },
  pieces: [
    { kind: "image", image: "menu-la-gran-taquiza-1", alt: { es: "Menú de La Gran Taquiza: portada", en: "La Gran Taquiza menu: cover" } },
    { kind: "image", image: "menu-la-gran-taquiza-2", alt: { es: "Menú de La Gran Taquiza: tacos", en: "La Gran Taquiza menu: tacos" } },
    { kind: "image", image: "menu-la-gran-taquiza-3", alt: { es: "Menú de La Gran Taquiza: hamburguesa y tortas", en: "La Gran Taquiza menu: burger and tortas" } },
    { kind: "image", image: "menu-la-gran-taquiza-4", alt: { es: "Menú de La Gran Taquiza: nachos, postre y bebidas", en: "La Gran Taquiza menu: nachos, dessert and drinks" } },
    { kind: "image", image: "menu-la-gran-taquiza-5", alt: { es: "Menú de La Gran Taquiza: pizza", en: "La Gran Taquiza menu: pizza" } },
  ],
  // Provisional, like every title and description until the keywords are validated.
  meta: {
    title: {
      es: "Menú de La Gran Taquiza: diseño de cinco páginas — Kardenum",
      en: "La Gran Taquiza menu: a five-page design — Kardenum",
    },
    description: {
      es: "Caso del portafolio: menú de cinco páginas para el restaurante La Gran Taquiza, con tacos, tortas, nachos, pizza y bebidas. Cotiza el diseño de tu menú.",
      en: "Portfolio case: a five-page menu for the restaurant La Gran Taquiza, with tacos, tortas, nachos, pizza and drinks. Get a quote for the design of your menu.",
    },
  },
};
