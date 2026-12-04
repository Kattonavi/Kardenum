import type { CaseCard, PortfolioCase } from "../types";

// Its head is here and not in cards.ts: the home page does not show this card, and cards.ts travels with its code.
const card = {
  id: "concurso-de-debate",
  slug: { es: "concurso-de-debate", en: "debate-contest" },
  name: { es: "Concurso de debate", en: "Debate contest" },
  summary: {
    es: "Historia para redes que convoca a un concurso de debate.",
    en: "Social media story calling for entries to a debate contest.",
  },
  lines: ["diseno"],
  label: { es: "Diseño · Pieza para redes", en: "Design · Social media piece" },
  cover: { kind: "image", image: "concurso-de-debate-portada", alt: { es: "La historia del concurso de debate, sobre fondo oscuro", en: "The debate contest story, on a dark background" } },
} as const satisfies CaseCard;

/**
 * One of the four social media pieces, each a case of its own because they were separate jobs
 * (the founder, 2026-12-04; spec 014, decision 42). Public, with its client named. One piece, which
 * carries the watermark of the studio until the clean file arrives; its cover is the piece alone,
 * centred on the dark box of the card (scripts/compose-case-covers.mjs). Shown as earlier work of
 * the team, as the package labelled these pieces (docs/handoff/ronda-5/contenido/casos.md).
 */
export const concursoDeDebateCase: PortfolioCase = {
  ...card,
  visibilidad: "publico",
  client: { kind: "named", name: "Universidad Pontificia Bolivariana" },
  cardText: {
    es: "Historia para redes, trabajo previo del equipo",
    en: "Social media story, earlier work by the team",
  },
  year: { pending: "concurso-de-debate.year" },
  hero: card.cover,
  challenge: { pending: "concurso-de-debate.challenge" },
  work: { pending: "concurso-de-debate.work" },
  result: { pending: "concurso-de-debate.result" },
  pieces: [{ kind: "image", image: "piezas-redes-concurso-debate", alt: { es: "Pieza para redes: historia para un concurso de debate", en: "Social media piece: story for a debate contest" } }],
  // Provisional, like every title and description until the keywords are validated.
  meta: {
    title: {
      es: "Concurso de debate: historia para redes — Kardenum",
      en: "Debate contest: social media story — Kardenum",
    },
    description: {
      es: "Caso del portafolio: historia para redes que convoca a un concurso de debate, para la Universidad Pontificia Bolivariana. Cotiza las piezas de tu evento.",
      en: "Portfolio case: a social media story calling for entries to a debate contest, for Universidad Pontificia Bolivariana. Get a quote for your event's pieces.",
    },
  },
};
