import type { CaseCard, PictureCard } from "../types";

/**
 * The cards of the cases that have a picture (round 5, docs/handoff/ronda-5/contenido/casos.md):
 * the head of each case, which its file completes. They are apart because the home page shows
 * them in "Trabajo reciente" and draws itself in the browser: only this file travels with its
 * code, not the whole text of every case.
 *
 * The six cases of the package are here, all public (spec 014, decision 37): two of the studio,
 * two with their client named, and the two of Dracon, which go by the name of the project.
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

export const plataformaMinecraftCard = {
  id: "plataforma-minecraft",
  slug: { es: "plataforma-minecraft", en: "minecraft-store-platform" },
  name: { es: "Plataforma de tiendas de Dracon", en: "Dracon store platform" },
  summary: {
      es: "Tienda en línea, página web y panel de control en un solo lugar, con entrega automática dentro del juego.",
      en: "Online store, website and control panel in one place, with automatic delivery inside the game.",
    },
  lines: ["minecraft", "desarrollo"],
  cover: { kind: "image", image: "plataforma-minecraft-portada", alt: { es: "Página web de un servidor de Minecraft hecha con la plataforma y, encima, su panel de control con ventas y pedidos", en: "Website of a Minecraft server built with the platform and, over it, its control panel with sales and orders" } },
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

export const sistemaDiscordCard = {
  id: "sistema-discord",
  slug: { es: "sistema-discord", en: "discord-system" },
  name: { es: "Sistema de Discord de Dracon", en: "Dracon Discord system" },
  summary: {
      es: "Bienvenidas con tarjeta gráfica, tickets de soporte, anuncios y eventos conectados con el servidor.",
      en: "Welcome messages with a graphic card, support tickets, announcements and events connected to the game server.",
    },
  lines: ["discord"],
  cover: { kind: "image", image: "sistema-discord-portada", alt: { es: "Configuración de la bienvenida con tarjeta gráfica en Discord y, encima, la de los tickets de soporte", en: "Setup of the welcome message with a graphic card on Discord and, over it, the setup of the support tickets" } },
} as const satisfies CaseCard;

export const piezasRedesCard = {
  id: "piezas-redes",
  slug: { es: "piezas-redes", en: "social-media-pieces" },
  name: { es: "Piezas para redes y campañas", en: "Social media and campaign pieces" },
  summary: {
      es: "Once piezas para campañas institucionales: eventos, charlas y fechas especiales, en formato de historia, publicación y horizontal.",
      en: "Eleven pieces for institutional campaigns: events, talks and special dates, in story, post and landscape formats.",
    },
  lines: ["diseno"],
  label: { es: "Diseño · Piezas para redes", en: "Design · Social media pieces" },
  cover: { kind: "image", image: "piezas-redes-portada", alt: { es: "Cuatro piezas para redes: una feria de pensiones, el Día Mundial del Agua, una campaña de vacunación y un concurso de debate", en: "Four social media pieces: a pension fair, World Water Day, a vaccination campaign and a debate contest" } },
} as const satisfies CaseCard;

/**
 * "Trabajo reciente" of the home page, in its order (the one of the package: Almario first). The
 * first card is wide; so is the last one when the cards between them fill their two columns.
 * Every one of them is a published case (portfolio.test.ts).
 */
export const recentWork: readonly PictureCard[] = [almarioCard, sistemaExcelCard, plataformaMinecraftCard, menuLaGranTaquizaCard, sistemaDiscordCard, piezasRedesCard];
