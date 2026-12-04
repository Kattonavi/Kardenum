import type { PortfolioCase } from "../types";
import { plataformaMinecraftCard } from "./cards";

/**
 * Public, under the name of its project (the founder's decision, 2026-12-04; spec 014, decision
 * 37): Dracon may be shown, and the case has no client line. The challenge, the result and the
 * year are pending in site.config.ts, and the page leaves them out.
 */
export const plataformaMinecraftCase: PortfolioCase = {
  ...plataformaMinecraftCard,
  visibilidad: "publico",
  client: { kind: "project" },
  cardText: {
      es: "Tienda, página web y panel para servidores de Minecraft",
      en: "Store, website and panel for Minecraft servers",
    },
  year: { pending: "plataforma-minecraft.year" },
  hero: plataformaMinecraftCard.cover,
  challenge: { pending: "plataforma-minecraft.challenge" },
  work: [
    {
      es: "Tienda con catálogo, categorías y ofertas.",
      en: "Store with catalog, categories and offers.",
    },
    {
      es: "Entrega automática de las compras en el juego.",
      en: "Automatic in-game delivery of purchases.",
    },
    {
      es: "Varios métodos de pago.",
      en: "Several payment methods.",
    },
    {
      es: "Panel con ventas, pedidos, productos y servidores conectados.",
      en: "Panel with sales, orders, products and connected servers.",
    },
    {
      es: "Editor visual de la página web por bloques.",
      en: "Block-based visual editor for the website.",
    },
  ],
  result: { pending: "plataforma-minecraft.result" },
  pieces: [
    { kind: "image", image: "plataforma-minecraft-web-servidor", alt: { es: "Página web de un servidor de Minecraft hecha con la plataforma", en: "Website of a Minecraft server built with the platform" } },
    { kind: "image", image: "plataforma-minecraft-panel-inicio", alt: { es: "Panel de control con ventas, pedidos y servidores conectados", en: "Control panel with sales, orders and connected servers" } },
    { kind: "image", image: "plataforma-minecraft-tienda-catalogo", alt: { es: "Catálogo de la tienda con productos y precios", en: "Store catalog with products and prices" } },
    { kind: "image", image: "plataforma-minecraft-productos", alt: { es: "Administración de productos y categorías", en: "Product and category management" } },
    { kind: "image", image: "plataforma-minecraft-editor-web", alt: { es: "Editor visual de la página web por bloques", en: "Block-based visual website editor" } },
  ],
  // Provisional, like every title and description until the keywords are validated.
  meta: {
    title: {
      es: "Dracon: plataforma de tiendas para Minecraft — Kardenum",
      en: "Dracon: store platform for Minecraft servers — Kardenum",
    },
    description: {
      es: "Caso del portafolio: Dracon, tienda en línea, página web y panel de control para servidores de Minecraft, con entrega automática en el juego.",
      en: "Portfolio case: Dracon, an online store, website and control panel for Minecraft servers, with automatic delivery of purchases in the game.",
    },
  },
};
