import type { CaseCard, PictureCard } from "../types";

/**
 * The cards of the cases that have a picture (round 5, docs/handoff/ronda-5/contenido/casos.md):
 * the head of each case, which its file completes. They are apart because the home page shows
 * them in "Trabajo reciente" and draws itself in the browser: only this file travels with its
 * code, not the whole text of every case.
 *
 * Two of the six cases of the package are here, the studio's own. The four reserved ones are
 * written and wait in docs/handoff/ronda-5/casos-reservados: a reserved case cannot be published
 * until the smoke test is given the names it must never serve (spec 014, decision 37).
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

/**
 * "Trabajo reciente" of the home page, in its order (the one of the package: Almario first). The
 * first card is wide; so is the last one when the cards between them fill their two columns.
 * Every one of them is a published case (portfolio.test.ts).
 */
export const recentWork: readonly PictureCard[] = [almarioCard, sistemaExcelCard];
