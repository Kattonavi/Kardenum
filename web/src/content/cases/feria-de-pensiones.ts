import type { CaseCard, PortfolioCase } from "../types";

// Its head is here and not in cards.ts: the home page does not show this card, and cards.ts travels with its code.
const card = {
  id: "feria-de-pensiones",
  slug: { es: "feria-de-pensiones", en: "pension-fair" },
  name: { es: "Feria de pensiones", en: "Pension fair" },
  summary: {
    es: "Publicación para redes que invita a una feria de fondos de pensiones.",
    en: "Social media post inviting people to a pension fund fair.",
  },
  lines: ["diseno"],
  label: { es: "Diseño · Pieza para redes", en: "Design · Social media piece" },
  cover: { kind: "image", image: "feria-de-pensiones-portada", alt: { es: "La publicación de la feria de pensiones, sobre fondo oscuro", en: "The pension fair post, on a dark background" } },
} as const satisfies CaseCard;

/**
 * One of the four social media pieces, each a case of its own because they were separate jobs
 * (the founder, 2026-12-04; spec 014, decision 42). Public, with its client named. One piece, which
 * carries the watermark of the studio until the clean file arrives; its cover is the piece alone,
 * centred on the dark box of the card (scripts/compose-case-covers.mjs). Shown as earlier work of
 * the team, as the package labelled these pieces (docs/handoff/ronda-5/contenido/casos.md).
 */
export const feriaDePensionesCase: PortfolioCase = {
  ...card,
  visibilidad: "publico",
  client: { kind: "named", name: "Universidad Pontificia Bolivariana" },
  cardText: {
    es: "Publicación para redes, trabajo previo del equipo",
    en: "Social media post, earlier work by the team",
  },
  year: { pending: "feria-de-pensiones.year" },
  hero: card.cover,
  challenge: { pending: "feria-de-pensiones.challenge" },
  work: { pending: "feria-de-pensiones.work" },
  result: { pending: "feria-de-pensiones.result" },
  pieces: [{ kind: "image", image: "piezas-redes-feria-pensiones", alt: { es: "Pieza para redes: publicación para una feria de pensiones", en: "Social media piece: post for a pension fair" } }],
  // Provisional, like every title and description until the keywords are validated.
  meta: {
    title: {
      es: "Feria de pensiones: publicación para redes — Kardenum",
      en: "Pension fair: social media post — Kardenum",
    },
    description: {
      es: "Caso del portafolio: publicación para redes que invita a una feria de fondos de pensiones, para la Universidad Pontificia Bolivariana. Cotiza la tuya.",
      en: "Portfolio case: a social media post inviting people to a pension fund fair, for Universidad Pontificia Bolivariana. Get a quote for yours.",
    },
  },
};
