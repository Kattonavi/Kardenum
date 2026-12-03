import type { PortfolioCase } from "../types";
import { sistemaExcelCard } from "./cards";

/**
 * Own project of the Excel line (docs/handoff/ronda-5/contenido/casos.md). The workbooks in the
 * pictures hold made-up test data, and the page says so.
 */
export const sistemaExcelCase: PortfolioCase = {
  ...sistemaExcelCard,
  visibilidad: "publico",
  client: { kind: "own" },
  cardText: {
      es: "Inventario diario, cierre de mes, conciliación y auditoría en Excel",
      en: "Daily inventory, month-end closing, reconciliation and audit in Excel",
    },
  year: 2026,
  hero: sistemaExcelCard.cover,
  challenge: {
      es: "Negocios que venden por paca o por caja y llevan las ventas en cuaderno, cuadrando a mano cada día y cada mes.",
      en: "Businesses that sell by the pack or by the case and keep their sales in a notebook, balancing every day and every month by hand.",
    },
  work: [
    {
      es: "Cierre diario con inventario, ventas, gastos y aviso de productos por pedir.",
      en: "Daily closing with inventory, sales, expenses and reorder warnings.",
    },
    {
      es: "Informe de cierre de mes con el reparto entre socios.",
      en: "Month-end closing report with the split between partners.",
    },
    {
      es: "Cuenta con el proveedor conciliada contra la contabilidad.",
      en: "Supplier account reconciled against the bookkeeping.",
    },
    {
      es: "Auditoría de inventario contra el conteo físico.",
      en: "Inventory audit against the physical count.",
    },
  ],
  result: {
      es: "Solo se digitan las celdas marcadas; todo lo demás son fórmulas, en el Excel que el negocio ya tiene.",
      en: "Only the marked cells are typed in; everything else is formulas, in the Excel the business already has.",
    },
  picturesNote: { es: "Las imágenes usan datos de prueba ficticios.", en: "The images use fictitious test data." },
  pieces: [
    { kind: "image", image: "sistema-excel-cierre-diario", alt: { es: "Libro de Excel del cierre diario: inventario, ventas, utilidad y estado de cada producto", en: "Daily closing workbook: inventory, sales, profit and status of each product" } },
    { kind: "image", image: "sistema-excel-cierre-de-mes", alt: { es: "Libro de Excel del cierre de mes con el reparto entre socios y sus gráficos", en: "Month-end closing workbook with the split between partners and its charts" } },
    { kind: "image", image: "sistema-excel-conciliacion", alt: { es: "Cuenta con el proveedor conciliada contra el libro de la contadora", en: "Supplier account reconciled against the accountant's ledger" } },
    { kind: "image", image: "sistema-excel-auditoria", alt: { es: "Auditoría de inventario: sistema contra conteo físico", en: "Inventory audit: system against physical count" } },
  ],
  // Provisional, like every title and description until the keywords are validated.
  meta: {
    title: {
      es: "Sistema de inventario y cierre en Excel — Kardenum",
      en: "Inventory and closing system in Excel — Kardenum",
    },
    description: {
      es: "Caso del portafolio: cuatro libros de Excel conectados para inventario diario, cierre de mes, conciliación y auditoría. Cotiza el tuyo.",
      en: "Portfolio case: four connected Excel workbooks for daily inventory, month-end closing, reconciliation and audits. Get a quote for yours.",
    },
  },
};
