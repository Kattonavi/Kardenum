import type { PortfolioCase } from "../types";
import { diaMundialDelAguaCard } from "./cards";

/**
 * One of the four social media pieces, each a case of its own because they were separate jobs
 * (the founder, 2026-12-04; spec 014, decision 42). Public, with its client named. One piece, which
 * carries the watermark of the studio until the clean file arrives; its cover is the piece alone,
 * centred on the dark box of the card (scripts/compose-case-covers.mjs). Shown as earlier work of
 * the team, as the package labelled these pieces (docs/handoff/ronda-5/contenido/casos.md).
 */
export const diaMundialDelAguaCase: PortfolioCase = {
  ...diaMundialDelAguaCard,
  visibilidad: "publico",
  client: { kind: "named", name: "Universidad Pontificia Bolivariana" },
  cardText: {
    es: "Historia para redes, trabajo previo del equipo",
    en: "Social media story, earlier work by the team",
  },
  year: { pending: "dia-mundial-del-agua.year" },
  hero: diaMundialDelAguaCard.cover,
  challenge: { pending: "dia-mundial-del-agua.challenge" },
  work: { pending: "dia-mundial-del-agua.work" },
  result: { pending: "dia-mundial-del-agua.result" },
  pieces: [{ kind: "image", image: "piezas-redes-dia-del-agua", alt: { es: "Pieza para redes: historia para el Día Mundial del Agua", en: "Social media piece: story for World Water Day" } }],
  // Provisional, like every title and description until the keywords are validated.
  meta: {
    title: {
      es: "Día Mundial del Agua: historia para redes — Kardenum",
      en: "World Water Day: social media story — Kardenum",
    },
    description: {
      es: "Caso del portafolio: historia para redes por el Día Mundial del Agua, diseñada para la Universidad Pontificia Bolivariana. Cotiza las piezas de tu campaña.",
      en: "Portfolio case: a social media story for World Water Day, designed for Universidad Pontificia Bolivariana. Get a quote for your campaign's pieces.",
    },
  },
};
