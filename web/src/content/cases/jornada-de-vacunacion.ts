import type { CaseCard, PortfolioCase } from "../types";

// Its head is here and not in cards.ts: the home page does not show this card, and cards.ts travels with its code.
const card = {
  id: "jornada-de-vacunacion",
  slug: { es: "jornada-de-vacunacion", en: "vaccination-day" },
  name: { es: "Jornada de vacunación", en: "Vaccination day" },
  summary: {
    es: "Publicación para redes de una jornada de vacunación contra la fiebre amarilla.",
    en: "Social media post for a yellow fever vaccination day.",
  },
  lines: ["diseno"],
  label: { es: "Diseño · Pieza para redes", en: "Design · Social media piece" },
  cover: { kind: "image", image: "jornada-de-vacunacion-portada", alt: { es: "La publicación de la jornada de vacunación, sobre fondo oscuro", en: "The vaccination day post, on a dark background" } },
} as const satisfies CaseCard;

/**
 * One of the four social media pieces, each a case of its own because they were separate jobs
 * (the founder, 2026-12-04; spec 014, decision 42). Public, with its client named. One piece, which
 * carries the watermark of the studio until the clean file arrives; its cover is the piece alone,
 * centred on the dark box of the card (scripts/compose-case-covers.mjs). Shown as earlier work of
 * the team, as the package labelled these pieces (docs/handoff/ronda-5/contenido/casos.md).
 */
export const jornadaDeVacunacionCase: PortfolioCase = {
  ...card,
  visibilidad: "publico",
  client: { kind: "named", name: "Universidad Pontificia Bolivariana" },
  cardText: {
    es: "Publicación para redes, trabajo previo del equipo",
    en: "Social media post, earlier work by the team",
  },
  year: { pending: "jornada-de-vacunacion.year" },
  hero: card.cover,
  challenge: { pending: "jornada-de-vacunacion.challenge" },
  work: { pending: "jornada-de-vacunacion.work" },
  result: { pending: "jornada-de-vacunacion.result" },
  pieces: [{ kind: "image", image: "piezas-redes-vacunacion", alt: { es: "Pieza para redes: publicación de una campaña de vacunación", en: "Social media piece: post for a vaccination campaign" } }],
  // Provisional, like every title and description until the keywords are validated.
  meta: {
    title: {
      es: "Jornada de vacunación: publicación para redes — Kardenum",
      en: "Vaccination day: social media post — Kardenum",
    },
    description: {
      es: "Caso del portafolio: publicación para redes de una jornada de vacunación contra la fiebre amarilla, para la Universidad Pontificia Bolivariana.",
      en: "Portfolio case: a social media post for a yellow fever vaccination day, designed for Universidad Pontificia Bolivariana. Get a quote for yours.",
    },
  },
};
