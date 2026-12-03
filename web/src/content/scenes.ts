import type { Localized } from "../i18n/locales";
import type { ServiceLineId } from "./types";

/**
 * The texts of the scenes that are text of the page: what each drawing shows, for a screen reader
 * (the description of the wide layout of the round 5 mockups; the English is the site's own), and
 * the name of the control that pauses them. They live here and not in the interface messages
 * because the home page draws its scenes from a client component, and the messages never reach
 * the browser. The words inside a drawing are another matter: its stylesheet draws them.
 */
export const sceneLabels: Record<ServiceLineId, Localized<string>> = {
  desarrollo: {
    es: "Una tienda online en el navegador y en el celular, junto al código que la hace funcionar",
    en: "An online store in the browser and on a phone, next to the code that makes it work",
  },
  excel: {
    es: "Una hoja de inventario en Excel con fórmulas automáticas, el cierre del día y un reporte",
    en: "An inventory sheet in Excel with automatic formulas, the daily closing and a report",
  },
  diseno: {
    es: "Tablero de marca: logo, tipografía, paleta, pieza para redes, presentación y tarjetas",
    en: "Brand board: logo, typeface, palette, a social media piece, a presentation and business cards",
  },
  video: {
    es: "Un editor de video con su línea de tiempo y el mismo video en formato horizontal, vertical y cuadrado",
    en: "A video editor with its timeline and the same video in landscape, vertical and square formats",
  },
  minecraft: {
    es: "El panel de un servidor de Minecraft, su tienda y el código de un plugin a la medida",
    en: "The panel of a Minecraft server, its store and the code of a custom plugin",
  },
  discord: {
    es: "Un bot que abre tickets de soporte, los roles del servidor y un registro de seguridad",
    en: "A bot that opens support tickets, the roles of the server and a security log",
  },
};

export const pauseLabel: Localized<string> = { es: "Pausar animación", en: "Pause animation" };
