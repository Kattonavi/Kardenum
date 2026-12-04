import type { PortfolioCase } from "../types";
import { piezasRedesCard } from "./cards";

/**
 * Public, with its client named: the institution authorized showing the pieces (the founder,
 * 2026-12-04; spec 014, decision 37). Shown as earlier work of the team, as the package says
 * (docs/handoff/ronda-5/contenido/casos.md). Only the four pieces of the package, which carry the
 * watermark of the studio until the clean files arrive.
 */
export const piezasRedesCase: PortfolioCase = {
  ...piezasRedesCard,
  visibilidad: "publico",
  client: { kind: "named", name: "Universidad Pontificia Bolivariana" },
  cardText: {
      es: "Piezas para campañas institucionales, trabajo previo del equipo",
      en: "Pieces for institutional campaigns, earlier work by the team",
    },
  year: { pending: "piezas-redes.year" },
  hero: piezasRedesCard.cover,
  challenge: { pending: "piezas-redes.challenge" },
  work: { pending: "piezas-redes.work" },
  result: { pending: "piezas-redes.result" },
  pieces: [
    { kind: "image", image: "piezas-redes-feria-pensiones", alt: { es: "Pieza para redes: publicación para una feria de pensiones", en: "Social media piece: post for a pension fair" } },
    { kind: "image", image: "piezas-redes-dia-del-agua", alt: { es: "Pieza para redes: historia para el Día Mundial del Agua", en: "Social media piece: story for World Water Day" } },
    { kind: "image", image: "piezas-redes-vacunacion", alt: { es: "Pieza para redes: publicación de una campaña de vacunación", en: "Social media piece: post for a vaccination campaign" } },
    { kind: "image", image: "piezas-redes-concurso-debate", alt: { es: "Pieza para redes: historia para un concurso de debate", en: "Social media piece: story for a debate contest" } },
  ],
  // Provisional, like every title and description until the keywords are validated.
  meta: {
    title: {
      es: "Piezas para redes y campañas institucionales — Kardenum",
      en: "Social media and campaign pieces — Kardenum",
    },
    description: {
      es: "Caso del portafolio: piezas para campañas institucionales en formato de historia, publicación y horizontal. Cotiza las piezas de tu campaña.",
      en: "Portfolio case: pieces for institutional campaigns in story, post and landscape formats. Get a quote for the pieces of your own campaign.",
    },
  },
};
