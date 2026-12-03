import type { AppLocale, Localized } from "../i18n/locales";
import { localizedPath } from "../routes";
import type { ServiceLine, ServiceLineId } from "./types";

/** The word before the numeral in the label of a line screen ("Línea II · Excel"). */
export const lineWord: Localized<string> = { es: "Línea", en: "Line" };

/**
 * The six service lines, in menu order. Texts from the approved mockups (docs/handoff). Excel
 * joined as the second one in round 5 (spec 014, RF-21), and the ones after it were numbered again.
 */
export const serviceLines: readonly ServiceLine[] = [
  {
    id: "desarrollo",
    numeral: "I",
    pathname: "/servicios/desarrollo",
    name: { es: "Desarrollo", en: "Development" },
    shortName: { es: "Desarrollo", en: "Development" },
    summary: {
      es: "Sitios web, tiendas online, aplicaciones web y software a medida.",
      en: "Websites, online stores, web apps and custom software.",
    },
    subpages: [
      { pathname: "/servicios/desarrollo/tiendas-online", label: { es: "Tiendas online", en: "Online stores" } },
      { pathname: "/servicios/desarrollo/software-a-la-medida", label: { es: "Software a la medida", en: "Custom software" } },
    ],
  },
  {
    id: "excel",
    numeral: "II",
    pathname: "/servicios/excel",
    name: { es: "Excel", en: "Excel" },
    shortName: { es: "Excel", en: "Excel" },
    summary: {
      es: "Inventario, cierres, conciliación y auditoría sobre el Excel que ya usas.",
      en: "Inventory, closings, reconciliation and audits on the Excel you already use.",
    },
    subpages: [],
  },
  {
    id: "diseno",
    numeral: "III",
    pathname: "/servicios/diseno",
    name: { es: "Diseño", en: "Design" },
    shortName: { es: "Diseño", en: "Design" },
    summary: {
      es: "Identidad visual, piezas para redes, presentaciones y catálogos.",
      en: "Brand identity, social media graphics, presentations and catalogs.",
    },
    subpages: [],
  },
  {
    id: "video",
    numeral: "IV",
    pathname: "/servicios/video",
    name: { es: "Video y animación", en: "Video and animation" },
    shortName: { es: "Video", en: "Video" },
    summary: {
      es: "Edición de video, motion graphics y animación 2D.",
      en: "Video editing, motion graphics and 2D animation.",
    },
    subpages: [],
  },
  {
    id: "minecraft",
    numeral: "V",
    pathname: "/servicios/minecraft",
    name: { es: "Minecraft", en: "Minecraft" },
    shortName: { es: "Minecraft", en: "Minecraft" },
    summary: {
      es: "Desarrollo de plugins, configuración de servidores y networks, launchers y tiendas Tebex.",
      en: "Plugin development, server and network setup, launchers and Tebex stores.",
    },
    subpages: [
      { pathname: "/servicios/minecraft/plugins", label: { es: "Plugins", en: "Plugins" } },
      { pathname: "/servicios/minecraft/servidores", label: { es: "Servidores y networks", en: "Servers and networks" } },
      { pathname: "/servicios/minecraft/tebex", label: { es: "Tiendas Tebex", en: "Tebex stores" } },
    ],
  },
  {
    id: "discord",
    numeral: "VI",
    pathname: "/servicios/discord",
    name: { es: "Discord", en: "Discord" },
    shortName: { es: "Discord", en: "Discord" },
    summary: {
      es: "Bots a la medida, configuración de servidores, sistemas de tickets y seguridad.",
      en: "Custom bots, server setup, ticket systems and security.",
    },
    subpages: [{ pathname: "/servicios/discord/bots", label: { es: "Bots a medida", en: "Custom bots" } }],
  },
];

/**
 * Anchor of a line inside a page, in the language of the page: the last part of the line's own
 * address ("diseno", "design"). The questions page uses it for the group of each line, and the
 * home page for its line screens.
 */
export function lineAnchor(line: ServiceLine, locale: AppLocale): string {
  return localizedPath(line.pathname, locale).split("/").pop() ?? line.id;
}

/** Lines by their short names, in the order given: "Diseño · Desarrollo" (the label of a case). */
export function lineNames(lines: readonly ServiceLineId[], locale: AppLocale): string {
  return lines.map((id) => serviceLines.find((line) => line.id === id)?.shortName[locale] ?? id).join(" · ");
}
