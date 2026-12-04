import type { StaticImageData } from "next/image";
import almarioAbrir from "@/assets/cases/almario/almario-abrir.webp";
import almarioGenerador from "@/assets/cases/almario/almario-generador.webp";
import almarioHistorial from "@/assets/cases/almario/almario-historial.webp";
import almarioLista from "@/assets/cases/almario/almario-lista.webp";
import almarioPortada from "@/assets/cases/almario/almario-portada.webp";
import almarioPrincipal from "@/assets/cases/almario/almario-principal.webp";
import almarioTemas from "@/assets/cases/almario/almario-temas.webp";
import menuLaGranTaquiza1 from "@/assets/cases/menu-la-gran-taquiza/menu-la-gran-taquiza-1.webp";
import menuLaGranTaquiza2 from "@/assets/cases/menu-la-gran-taquiza/menu-la-gran-taquiza-2.webp";
import menuLaGranTaquiza3 from "@/assets/cases/menu-la-gran-taquiza/menu-la-gran-taquiza-3.webp";
import menuLaGranTaquiza4 from "@/assets/cases/menu-la-gran-taquiza/menu-la-gran-taquiza-4.webp";
import menuLaGranTaquiza5 from "@/assets/cases/menu-la-gran-taquiza/menu-la-gran-taquiza-5.webp";
import menuLaGranTaquizaPortada from "@/assets/cases/menu-la-gran-taquiza/menu-la-gran-taquiza-portada.webp";
import plataformaMinecraftEditorWeb from "@/assets/cases/plataforma-minecraft/plataforma-minecraft-editor-web.webp";
import plataformaMinecraftPanelInicio from "@/assets/cases/plataforma-minecraft/plataforma-minecraft-panel-inicio.webp";
import plataformaMinecraftPortada from "@/assets/cases/plataforma-minecraft/plataforma-minecraft-portada.webp";
import plataformaMinecraftProductos from "@/assets/cases/plataforma-minecraft/plataforma-minecraft-productos.webp";
import plataformaMinecraftTiendaCatalogo from "@/assets/cases/plataforma-minecraft/plataforma-minecraft-tienda-catalogo.webp";
import plataformaMinecraftWebServidor from "@/assets/cases/plataforma-minecraft/plataforma-minecraft-web-servidor.webp";
import sistemaDiscordAnuncios from "@/assets/cases/sistema-discord/sistema-discord-anuncios.webp";
import sistemaDiscordBienvenida from "@/assets/cases/sistema-discord/sistema-discord-bienvenida.webp";
import sistemaDiscordCalendario from "@/assets/cases/sistema-discord/sistema-discord-calendario.webp";
import sistemaDiscordPortada from "@/assets/cases/sistema-discord/sistema-discord-portada.webp";
import sistemaDiscordTickets from "@/assets/cases/sistema-discord/sistema-discord-tickets.webp";
import sistemaExcelAuditoria from "@/assets/cases/sistema-excel/sistema-excel-auditoria.webp";
import sistemaExcelCierreDeMes from "@/assets/cases/sistema-excel/sistema-excel-cierre-de-mes.webp";
import sistemaExcelCierreDiario from "@/assets/cases/sistema-excel/sistema-excel-cierre-diario.webp";
import sistemaExcelConciliacion from "@/assets/cases/sistema-excel/sistema-excel-conciliacion.webp";
import sistemaExcelPortada from "@/assets/cases/sistema-excel/sistema-excel-portada.webp";
import feriaDePensionesPortada from "@/assets/cases/feria-de-pensiones/feria-de-pensiones-portada.webp";
import piezasRedesFeriaPensiones from "@/assets/cases/feria-de-pensiones/piezas-redes-feria-pensiones.webp";
import diaMundialDelAguaPortada from "@/assets/cases/dia-mundial-del-agua/dia-mundial-del-agua-portada.webp";
import piezasRedesDiaDelAgua from "@/assets/cases/dia-mundial-del-agua/piezas-redes-dia-del-agua.webp";
import jornadaDeVacunacionPortada from "@/assets/cases/jornada-de-vacunacion/jornada-de-vacunacion-portada.webp";
import piezasRedesVacunacion from "@/assets/cases/jornada-de-vacunacion/piezas-redes-vacunacion.webp";
import concursoDeDebatePortada from "@/assets/cases/concurso-de-debate/concurso-de-debate-portada.webp";
import piezasRedesConcursoDebate from "@/assets/cases/concurso-de-debate/piezas-redes-concurso-debate.webp";

/**
 * Images of the cases, by the id a case file names (`{ kind: "image", image: "<id>" }`).
 * They are imported here, and only here, so their width and height are known at build time and
 * the content files stay loadable by Node (unit tests, smoke test, Playwright).
 *
 * Files live in src/assets/cases/<case id>/ with names that say what they show
 * ("almario-lista.webp"), already optimized: WebP or AVIF, at most 2400 px wide and 800 KB
 * (src/lib/case-images.test.ts). In a reserved case the name of the file never says whose the
 * work is: the name of a file is part of the address of its picture.
 *
 * "<case>-portada" is the cover of a card when it shows several pictures together: one file,
 * composed from the pictures beside it (the script is kept with the round 5 package:
 * scripts/compose-case-covers.mjs).
 */
export const caseImages: Readonly<Record<string, StaticImageData>> = {
  "almario-abrir": almarioAbrir,
  "almario-generador": almarioGenerador,
  "almario-historial": almarioHistorial,
  "almario-lista": almarioLista,
  "almario-portada": almarioPortada,
  "almario-principal": almarioPrincipal,
  "almario-temas": almarioTemas,
  "menu-la-gran-taquiza-1": menuLaGranTaquiza1,
  "menu-la-gran-taquiza-2": menuLaGranTaquiza2,
  "menu-la-gran-taquiza-3": menuLaGranTaquiza3,
  "menu-la-gran-taquiza-4": menuLaGranTaquiza4,
  "menu-la-gran-taquiza-5": menuLaGranTaquiza5,
  "menu-la-gran-taquiza-portada": menuLaGranTaquizaPortada,
  "plataforma-minecraft-editor-web": plataformaMinecraftEditorWeb,
  "plataforma-minecraft-panel-inicio": plataformaMinecraftPanelInicio,
  "plataforma-minecraft-portada": plataformaMinecraftPortada,
  "plataforma-minecraft-productos": plataformaMinecraftProductos,
  "plataforma-minecraft-tienda-catalogo": plataformaMinecraftTiendaCatalogo,
  "plataforma-minecraft-web-servidor": plataformaMinecraftWebServidor,
  "sistema-discord-anuncios": sistemaDiscordAnuncios,
  "sistema-discord-bienvenida": sistemaDiscordBienvenida,
  "sistema-discord-calendario": sistemaDiscordCalendario,
  "sistema-discord-portada": sistemaDiscordPortada,
  "sistema-discord-tickets": sistemaDiscordTickets,
  "sistema-excel-auditoria": sistemaExcelAuditoria,
  "sistema-excel-cierre-de-mes": sistemaExcelCierreDeMes,
  "sistema-excel-cierre-diario": sistemaExcelCierreDiario,
  "sistema-excel-conciliacion": sistemaExcelConciliacion,
  "sistema-excel-portada": sistemaExcelPortada,
  "feria-de-pensiones-portada": feriaDePensionesPortada,
  "piezas-redes-feria-pensiones": piezasRedesFeriaPensiones,
  "dia-mundial-del-agua-portada": diaMundialDelAguaPortada,
  "piezas-redes-dia-del-agua": piezasRedesDiaDelAgua,
  "jornada-de-vacunacion-portada": jornadaDeVacunacionPortada,
  "piezas-redes-vacunacion": piezasRedesVacunacion,
  "concurso-de-debate-portada": concursoDeDebatePortada,
  "piezas-redes-concurso-debate": piezasRedesConcursoDebate,
};

export function getCaseImage(id: string): StaticImageData {
  const image = caseImages[id];
  if (!image) throw new Error(`Unknown case image "${id}". Import it in src/components/portfolio/case-images.ts.`);
  return image;
}
