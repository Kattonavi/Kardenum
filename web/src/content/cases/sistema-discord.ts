import type { PortfolioCase } from "../types";
import { sistemaDiscordCard } from "./cards";

/**
 * Public, under the name of its project (the founder's decision, 2026-12-04; spec 014, decision
 * 37): Dracon may be shown, and the case has no client line. The challenge, the result and the
 * year are pending in site.config.ts, and the page leaves them out.
 */
export const sistemaDiscordCase: PortfolioCase = {
  ...sistemaDiscordCard,
  visibilidad: "publico",
  client: { kind: "project" },
  cardText: {
      es: "Bienvenidas, tickets, anuncios y eventos en Discord",
      en: "Welcome messages, tickets, announcements and events on Discord",
    },
  year: { pending: "sistema-discord.year" },
  hero: sistemaDiscordCard.cover,
  challenge: { pending: "sistema-discord.challenge" },
  work: [
    {
      es: "Bienvenida automática con tarjeta gráfica personalizable.",
      en: "Automatic welcome with a customizable graphic card.",
    },
    {
      es: "Tickets de soporte por categoría, en canal privado y con historial.",
      en: "Support tickets by category, in a private channel and with history.",
    },
    {
      es: "Anuncios públicos de compras y avisos privados al equipo.",
      en: "Public purchase announcements and private notices to the staff.",
    },
    {
      es: "Calendario de publicaciones y eventos del juego anunciados en Discord.",
      en: "Publishing calendar and in-game events announced on Discord.",
    },
  ],
  result: { pending: "sistema-discord.result" },
  pieces: [
    { kind: "image", image: "sistema-discord-bienvenida", alt: { es: "Configuración de la bienvenida con tarjeta gráfica en Discord", en: "Setup of the welcome message with a graphic card on Discord" } },
    { kind: "image", image: "sistema-discord-tickets", alt: { es: "Configuración de los tickets de soporte en Discord", en: "Setup of the support tickets on Discord" } },
    { kind: "image", image: "sistema-discord-anuncios", alt: { es: "Configuración de anuncios públicos y avisos al equipo", en: "Setup of public announcements and staff notices" } },
    { kind: "image", image: "sistema-discord-calendario", alt: { es: "Calendario de publicaciones", en: "Publishing calendar" } },
  ],
  // Provisional, like every title and description until the keywords are validated.
  meta: {
    title: {
      es: "Dracon: sistema de Discord para comunidades — Kardenum",
      en: "Dracon: Discord system for gaming communities — Kardenum",
    },
    description: {
      es: "Caso del portafolio: el Discord de Dracon, con bienvenidas con tarjeta gráfica, tickets de soporte, anuncios y eventos de juego. Cotiza el tuyo.",
      en: "Portfolio case: the Dracon Discord, with welcome cards, support tickets, announcements and game events. Get a quote for your community's.",
    },
  },
};
