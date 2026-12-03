import type { PortfolioCase } from "../types";
import { almarioCard } from "./cards";

/**
 * Own project: a desktop password manager, not released yet (its result says so). The text is the
 * founder's (docs/handoff/ronda-5/contenido/almario-texto.md); the pictures are the real interface
 * with example data.
 */
export const almarioCase: PortfolioCase = {
  ...almarioCard,
  visibilidad: "publico",
  client: { kind: "own" },
  cardText: {
      es: "Gestor de contraseñas de escritorio: diseño y desarrollo",
      en: "Desktop password manager: design and development",
    },
  year: 2026,
  hero: almarioCard.cover,
  challenge: {
      es: "Guardar contraseñas sin entregarlas a una nube ni a una cuenta, en una aplicación que se entienda desde el primer día y sin quedar atado a ella: el archivo también abre en KeePass y KeePassXC.",
      en: "Keep passwords without handing them to a cloud or an account, in an app that makes sense from day one and never locks you in: the file also opens in KeePass and KeePassXC.",
    },
  work: [
    {
      es: "Identidad e interfaz propias: el símbolo del cajón, el tema Coral en claro y oscuro, y hasta seis temas creados por el usuario.",
      en: "Its own identity and interface: the drawer symbol, the Coral theme in light and dark, and up to six themes made by the user.",
    },
    {
      es: "Núcleo en Rust para bases KDBX 4 cifradas, con clave maestra, archivo llave o ambos.",
      en: "Rust core for encrypted KDBX 4 databases, with a master password, a key file or both.",
    },
    {
      es: "Generador de contraseñas y de frases, con medidor de fuerza.",
      en: "Password and passphrase generator, with a strength meter.",
    },
    {
      es: "Historial de cambios por entrada: fecha, hora y campo, nunca el valor.",
      en: "Change history for each entry: date, time and field, never the value.",
    },
    {
      es: "Portapapeles que se limpia a los 10 segundos, bloqueo automático y papelera.",
      en: "Clipboard that clears after 10 seconds, automatic locking and a recycle bin.",
    },
    {
      es: "Importación por CSV desde navegadores, Bitwarden y KeePass.",
      en: "CSV import from browsers, Bitwarden and KeePass.",
    },
    {
      es: "Aplicación para Windows, con instalador o portable, en español e inglés.",
      en: "Windows app, installed or portable, in Spanish and English.",
    },
  ],
  result: {
      es: "La aplicación ya funciona en Windows. La versión 1.0.0 está en preparación y será software libre, con licencia GPL-3.0.",
      en: "The app already works on Windows. Version 1.0.0 is in preparation and will be free software under the GPL-3.0 license.",
    },
  pieces: [
    { kind: "image", image: "almario-portada", alt: { es: "Almario: logo y ventana principal", en: "Almario: logo and main window" } },
    { kind: "image", image: "almario-lista", alt: { es: "Lista de entradas con grupos, búsqueda y acciones", en: "Entry list with groups, search and actions" } },
    { kind: "image", image: "almario-abrir", alt: { es: "Pantalla para abrir la base con la clave maestra", en: "Screen to open the database with the master password" } },
    { kind: "image", image: "almario-generador", alt: { es: "Generador de contraseñas y de frases con medidor de fuerza", en: "Password and passphrase generator with a strength meter" } },
    { kind: "image", image: "almario-historial", alt: { es: "Edición de una entrada con su historial de cambios", en: "Editing an entry with its change history" } },
    { kind: "image", image: "almario-temas", alt: { es: "El tema Coral en claro y en oscuro", en: "The Coral theme in light and dark" } },
  ],
  // Provisional, like every title and description until the keywords are validated.
  meta: {
    title: {
      es: "Almario: gestor de contraseñas de escritorio — Kardenum",
      en: "Almario: desktop password manager — Kardenum",
    },
    description: {
      es: "Caso del portafolio: Almario, gestor de contraseñas local compatible con KeePass. Diseño y desarrollo con Rust y React. Cotiza tu aplicación.",
      en: "Portfolio case: Almario, a local password manager compatible with KeePass. Design and development with Rust and React. Get a quote for your app.",
    },
  },
};
