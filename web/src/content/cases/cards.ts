import type { CaseCard, PictureCard } from "../types";

/**
 * The cards of the cases that have a picture (round 5, docs/handoff/ronda-5/contenido/casos.md):
 * the head of each case, which its file completes. They are apart because the home page shows
 * them in "Trabajo reciente" and draws itself in the browser: only this file travels with its
 * code, not the whole text of every case.
 *
 * Three of the six cases of the package are here: the studio's own two and the menu, public with
 * its client named. The other three are written and wait for two answers of the founder
 * (docs/handoff/ronda-5/casos-reservados/LEEME.md; spec 014, decision 37).
 */
export const almarioCard = {
  id: "almario",
  slug: { es: "almario", en: "almario" },
  name: { es: "Almario", en: "Almario" },
  summary: {
      es: "Gestor de contraseñas de escritorio, local y compatible con KeePass.",
      en: "Local desktop password manager, compatible with KeePass.",
    },
  lines: ["desarrollo", "diseno"],
  cover: { kind: "image", image: "almario-principal", alt: { es: "Almario: la lista de entradas del gestor de contraseñas, en tema claro y oscuro", en: "Almario: the password manager's entry list, in light and dark themes" } },
} as const satisfies CaseCard;

export const sistemaExcelCard = {
  id: "sistema-excel",
  slug: { es: "sistema-excel", en: "excel-system" },
  name: { es: "Sistema de inventario y cierre en Excel", en: "Inventory and closing system in Excel" },
  summary: {
      es: "Cuatro libros de Excel conectados para llevar el inventario diario, cerrar el mes, conciliar los pagos al proveedor y auditar la bodega.",
      en: "Four connected Excel workbooks to track daily inventory, close the month, reconcile supplier payments and audit the warehouse.",
    },
  lines: ["excel"],
  cover: { kind: "image", image: "sistema-excel-portada", alt: { es: "Dos libros de Excel del sistema: el cierre diario, con inventario, ventas y utilidad, y el cierre de mes con sus gráficos", en: "Two Excel workbooks of the system: the daily closing, with inventory, sales and profit, and the month-end closing with its charts" } },
} as const satisfies CaseCard;

export const menuLaGranTaquizaCard = {
  id: "menu-la-gran-taquiza",
  slug: { es: "menu-la-gran-taquiza", en: "la-gran-taquiza-menu" },
  name: { es: "Menú de La Gran Taquiza", en: "La Gran Taquiza menu" },
  summary: {
      es: "Menú de cinco páginas para restaurante: tacos, tortas, nachos, pizza y bebidas.",
      en: "Five-page restaurant menu: tacos, tortas, nachos, pizza and drinks.",
    },
  lines: ["diseno"],
  cover: { kind: "image", image: "menu-la-gran-taquiza-portada", alt: { es: "Las cinco páginas del menú de La Gran Taquiza, una junto a otra: portada, tacos, tortas, nachos y pizza", en: "The five pages of the La Gran Taquiza menu, side by side: cover, tacos, tortas, nachos and pizza" } },
} as const satisfies CaseCard;

/**
 * "Trabajo reciente" of the home page, in its order (the one of the package: Almario first). The
 * first card is wide; so is the last one when the cards between them fill their two columns.
 * Every one of them is a published case (portfolio.test.ts).
 */
export const recentWork: readonly PictureCard[] = [almarioCard, sistemaExcelCard, menuLaGranTaquizaCard];
