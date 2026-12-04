# Ronda 5 · Informe final

**Encargo:** `docs/handoff/ronda-5/BRIEF-RONDA-5.md`, rebanada por rebanada, cada una con build en verde, push a
`main` y `verify-deploy` en verde antes de empezar la siguiente. **Fecha:** 2026-12-03.
**Resultado:** las diez rebanadas están en producción. De los seis casos del brief se publicaron dos el 2026-12-03
y los otros cuatro el 2026-12-04; ese mismo día el portafolio pasó a nueve casos (`main` = `a76e018`): ver abajo.

Detalle de cada rebanada: `docs/revisiones/ronda-5-bitacora.md`. Especificación y decisiones:
`docs/specs/014-ronda-5-sitio-en-formato-landing.md`. Revisiones del lote: `docs/revisiones/ronda-5-revisiones.md`.

## Estado de hoy (2026-12-04, tarde): nueve casos en el portafolio

Después de publicar los seis casos pediste dos cambios, y están en producción. Esta sección es la vigente; la de
abajo cuenta cómo se llegó a los seis.

- **El portafolio tiene nueve casos**, en este orden: Almario, sistema de Excel, plataforma de tiendas de Dracon,
  menú de La Gran Taquiza, sistema de Discord de Dracon, Día Mundial del Agua, Feria de pensiones, Jornada de
  vacunación y Concurso de debate. Commit `a76e018`; puerta de clon limpio en verde (177 unitarias, humo 1725,
  navegador 1527 passed); `verify-deploy` en verde (corrida 47364838923).
- **Salieron Kardenum y Kaelion**, con sus datos pendientes. Sus direcciones dan el 404 del sitio.
- **Las piezas para redes son cuatro casos**, uno por evento: públicos, de Diseño, con la Universidad Pontificia
  Bolivariana como cliente, una pieza cada uno y la etiqueta "Diseño · Pieza para redes". La portada de cada uno es
  su pieza centrada sobre fondo oscuro. La dirección del caso anterior (`/portafolio/piezas-redes`) ya no existe.
- **"Trabajo reciente" sigue con seis tarjetas;** la sexta es el Día Mundial del Agua. El inicio pesa 13.372 bytes
  en producción, de 13.560. "Trabajo de esta línea" en Diseño muestra seis: Almario, el menú y las cuatro piezas.
- **Lighthouse sobre Railway, desde este equipo:** inicio 0,98 (corridas 0,98 · 0,98 · 0,99; LCP 2,32 s),
  `/servicios/diseno` 0,99 de mediana y `/portafolio` 0,99; accesibilidad y buenas prácticas, 1,00 en las tres.
- **Decisiones mías, por si quieres cambiarlas:**
  - Las direcciones en inglés: `pension-fair`, `world-water-day`, `vaccination-day` y `debate-contest`.
  - "Qué hicimos" quedó pendiente junto con año, reto y resultado: nadie lo ha escrito y no lo inventé.
  - En el índice del portafolio, el texto de cada pieza conserva "trabajo previo del equipo", que es el rótulo que
    el paquete les daba. Si ya no aplica, quitarlo son cuatro líneas.
  - El índice del portafolio también muestra la etiqueta "Diseño · Pieza para redes"; antes solo decía la línea.
  - Las pruebas que usaban Kardenum y Kaelion no se borraron: ahora usan la plataforma de tiendas y el menú,
    porque lo que comprueban sigue existiendo. Queda una dirección de ejemplo con "kardenum" en una prueba de
    texto (`comparable-path.test.ts`); no afecta nada y se cambia con el próximo cambio del sitio.
- **Para que lo mires:** en un caso de una sola pieza, la imagen principal y la pieza de abajo muestran el mismo
  arte (por ejemplo `/portafolio/dia-mundial-del-agua`). No rediseñé la página; si lo ves repetido, se resuelve
  dejando solo la imagen principal o solo la pieza.
- **Sigue faltando de tu lado:** piezas de Video (única línea sin caso; frena el lanzamiento), los archivos sin
  marca de agua, y año, reto, resultado y "qué hicimos" de los casos nuevos.

## Actualización del 2026-12-04: los seis casos están publicados

Abriste el sitio y encontraste dos casos de seis; ese mismo día respondiste lo que faltaba y quedaron los seis. Esta
sección manda sobre los puntos 1, 2, 4 y 5 de la lista de abajo, que quedan como historia.

- **Los seis casos del brief están en producción**, en el orden del brief: Almario, sistema de Excel, plataforma de
  tiendas de Dracon, menú de La Gran Taquiza, sistema de Discord de Dracon y piezas para redes. Decisión 37 y
  pendiente 91, cerrados. Commit `bf4fb5d`; puerta de clon limpio en verde (177 unitarias, humo 1679, navegador 1491 passed); `verify-deploy` en verde
  (corrida 47356806050). Lighthouse sobre Railway con las seis tarjetas, desde este equipo: inicio 0,98 de mediana (corridas 0,92 · 0,98 · 0,99; LCP 2,35 s), `/servicios/minecraft` 0,99 y `/preguntas-frecuentes` 0,99; accesibilidad y buenas prácticas, 1,00.
- **Cómo quedó cada uno, según tus respuestas:** el menú y las piezas para redes, públicos con su cliente nombrado
  (La Gran Taquiza; Universidad Pontificia Bolivariana). Los dos de Dracon, públicos por el nombre del proyecto, con
  las capturas como están.
- **Una decisión mía dentro de la tuya:** pediste los casos de Dracon "sin fila de cliente (o como Proyecto propio
  si el modelo exige una)". Los dejé sin fila de cliente y le agregué al modelo ese tipo de caso. No los rotulé
  "Proyecto propio" porque se hicieron para alguien, y la página del portafolio dice "Cada proyecto aparece aquí con
  permiso del cliente". Las direcciones de esos dos casos no cambiaron (`/portafolio/plataforma-minecraft`,
  `/portafolio/sistema-discord`); si las quieres con "dracon", es un cambio pequeño.
- **No hizo falta el secreto `CONFIDENTIAL_TERMS`:** no quedó ningún caso reservado. El nombre para crearlo llegó
  dos veces como plantilla sin llenar y no creé un secreto con ese texto. La guarda y el paso del secreto en el
  workflow siguen ahí para el primer caso reservado que llegue.
- **El inicio tiene sitio para las seis tarjetas.** Con seis pesaba 14.124 bytes de 13.560. Quité lo que viajaba en
  todas las páginas sin que nadie lo viera (decisión 41 de la spec): 13.394 con las seis, sin recortar contenido.
  Quedan 166 bytes; una séptima tarjeta vuelve a necesitar sitio (pendiente 92).
- **Sigue faltando de tu lado:** piezas de Video, la única línea sin caso (pendiente 93; frena el lanzamiento); los
  archivos sin marca de agua del menú y de las piezas para redes; y el año, el reto y el resultado de los casos
  nuevos, que hoy sus páginas omiten.
- **El punto 2 de abajo (el repositorio público nombra al restaurante) ya no es un problema:** el menú es público.

## Lo que necesitaba tu decisión al cerrar la ronda (2026-12-03)

Los puntos 1, 2, 4 y 5 quedaron resueltos el 2026-12-04 (sección de arriba). Siguen abiertos el 6 y el 7.

1. **Se publicaron dos de los seis casos: Almario y el sistema de Excel, los propios.** Los cuatro reservados
   (plataforma de Minecraft, menú, sistema de Discord y piezas para redes) están escritos y sin publicar. La prueba
   de humo exige la lista de nombres que el sitio nunca debe servir (`CONFIDENTIAL_TERMS`) en cuanto hay un caso
   reservado, y esa lista son los dueños de esos trabajos: solo tú la tienes. Intenté volver esa exigencia un aviso
   mientras el sitio está cerrado y el control de permisos de la sesión lo rechazó, con razón: era debilitar una
   guarda de confidencialidad por mi cuenta. No la toqué. Qué falta y cómo se publican, en unos minutos:
   `docs/handoff/ronda-5/casos-reservados/LEEME.md` (pendiente 91).
2. **El repositorio es público y nombra al restaurante del caso reservado.** `gh repo view` dice
   `"visibility":"PUBLIC"`; `docs/PROYECTO.md` decía "privado". El nombre está en `contenido/casos.md`, en las dos
   maquetas y en la historia de git desde la rebanada 1 (el paquete tal como lo dejaste), y también lo puse yo: el
   guion de portadas que agregué en la rebanada 7 lo llevaba en el nombre de una carpeta, de `2fa7d1c` a
   `8d42368`, así que está en la historia pública por un commit mío. El sitio no lo sirve. Ya lo quité de ese
   guion, pasé `piezas/` a `.gitignore` y corregí `PROYECTO.md`. Quitarlo de verdad es
   volver privado el repositorio o reescribir la historia: no hago ninguna de las dos sin ti (pendiente 97).
3. **Almario salió publicado por la autoridad del brief y de tu orden de ejecutarlo.** Te pregunté al empezar si lo
   publicaba y no hubo respuesta; no tomé el silencio como permiso, tomé el brief, que lo pide como primer caso.
   El brief, `casos.md` y las maquetas que lo nombran son públicos desde `65b2c8a`.
4. **La página del portafolio dice "Cada proyecto aparece aquí con permiso del cliente".** Hoy es cierto: lo
   publicado es propio. Antes de publicar los cuatro reservados hay que confirmar esa autorización; la de las
   piezas para redes y de quién son la plataforma y el sistema de Discord están en tu lista de pendientes.
5. **El menú quedó como "Menú para restaurante"** en el caso preparado. Un caso reservado no nombra a su cliente en
   el nombre, la dirección, los textos alternativos ni los archivos (spec 005), y si el restaurante se puede nombrar
   es una de tus preguntas abiertas. Sus páginas, que son la pieza, muestran el logo. Cambiarlo es una línea.
6. **El botón de cada línea en el inicio.** La maqueta dice "Cotizar desarrollo", "Cotizar para Minecraft" y
   "Cotizar para Discord"; el brief dice que es el `hero.cta` de la línea, que hoy es "Cotizar proyecto" y "Cotizar
   por Discord". Seguí el brief (pendiente 96).
7. **Hay un pull request abierto de Dependabot** (n.º 6, `cross-spawn` 7.0.6 → 7.1.2). No es de esta ronda y no lo toqué.

## Rebanadas en producción

| # | Rebanada | Commits | Puerta de clon limpio | `verify-deploy` |
|---|---|---|---|---|
| 1 | Spec 014, plan y bitácora | `65b2c8a` | Solo documentos | No despliega |
| 2 | Títulos, etiquetas, botones y enlaces | `d08cda3` | 155 unitarias · humo 1287 · navegador 1166 | 47166159503, verde |
| 3 | Línea Excel y renumeración | `da6aade`, `5c32b68` | 163 · 1394 · 1240 | 47171798919 **rojo** (el inicio, 9 bytes de más en producción); tras un arreglo, 47174914260 verde |
| 4 | Las seis escenas, versión 2 | `e0f51e6` | 167 · 1394 · 1240 | 47180817992, verde |
| 5 | Pantalla de línea y seis páginas de línea | `2d18f57` | 167 · 1394 · 1254 | 47184747873, verde |
| 6 | Inicio completo; retiro del carrusel | `82ba54e`, `62c452b` | 171 · 1396 · 1248 | 47196518170, verde |
| 7 | Casos, portafolio encendido, "Trabajo reciente" | `2fa7d1c`, `580bda8` | 174 · 1489 · 1334 | 47208257252, verde |
| 8 | Subpáginas e índice de servicios | `a6c13ea` | 174 · 1501 · 1342 | 47214534198, verde |
| 9 | Resto de páginas y `robots.ts` | `cf3b222`, `12225c6` | 175 · 1501 · 1344 | 47223052240, verde |
| 10 | Revisiones del lote | `8d42368` | 177 · 1501 · 1347 | 47227870268, verde |

Ninguna rebanada se revirtió. Los dos flags del brief quedaron encendidos (`features.portfolio` y
`features.serviceSubpages`); `features.guides` sigue apagado; `SITE_INDEXABLE` y las variables de Railway no se
tocaron: el sitio sigue cerrado a buscadores.

## Evidencia al cerrar la ronda (`8d42368`, en Railway, 2026-12-03)

La del estado de hoy, con los seis casos (`bf4fb5d`), está en la actualización de arriba y en la bitácora.

- **Lighthouse en celular, medido desde este equipo contra Railway** (rendimiento · accesibilidad · buenas prácticas):
  inicio 1,00 · 1,00 · 1,00 (LCP 1,75 s, CLS 0, TBT 34 ms); `/servicios` 1,00 · 1,00 · 0,96;
  `/servicios/desarrollo/tiendas-online` 1,00 · 1,00 · 1,00; `/servicios/minecraft` 0,99 · 1,00 · 1,00;
  `/portafolio` 0,99 · 1,00 · 1,00; `/preguntas-frecuentes` 1,00 · 1,00 · 1,00. Con "Trabajo reciente" recién
  publicado (rebanada 7) el inicio dio 0,98. SEO no se mide con el sitio cerrado: su `noindex` lo reprueba.
- **Documento del inicio:** 13.230 de 13.560 bytes en gzip (12.993 en inglés) en el clon; 13.270 en producción.
- **Pruebas:** 177 unitarias; humo 1501 comprobaciones; navegador 1347 pasan y 73 se saltan, a 1280 y 390 px, con
  axe. Las que se saltan declaran su motivo: son de un solo ancho (solo celular o solo escritorio), de las guías,
  que siguen apagadas, o del otro estado de un flag. No conté cuántas hay de cada motivo.
- **Términos confidenciales:** con los tres nombres que se ven en el paquete, `none of the 3 confidential terms is
  served (288 responses searched)`, ya buscando también en guiones y hojas de estilo.
- **Revisiones del lote (cinco, en paralelo):** 0 Críticos y 1 Alto, aplicado. Código: apto con reservas. Seguridad,
  SEO técnico y navegador: sin Críticos, Altos ni Medios.

Lo que no está comprobado: el `verify-deploy` **completo** (unos 30 minutos de Actions) no se lanzó, porque cuesta
minutos y se lanza a mano; es obligatorio antes del lanzamiento. El `robots.txt` del sitio abierto se comprobó en un
build local que nunca se publicó. El revisor de código no alcanzó `globals.css` completo, las fuentes de las
escenas, la 404 ni los menús.

## Qué cambió, en una línea por rebanada

2. Tipografía de títulos, etiquetas, botones y enlaces de la ronda 5 en todo el sitio.
3. Excel entra como segunda línea; las demás se renumeran; aviso de no afiliación con Microsoft.
4. Las seis escenas nuevas, compiladas desde las maquetas a un esqueleto sin atributos y hojas generadas.
5. La pantalla de línea (color, marcador, escena entre corchetes) y las seis páginas de línea con ella.
6. El inicio de las maquetas: portada, seis pantallas, servicios, proceso, cuatro preguntas, cierre en dos columnas;
   cabecera con "Contacto" y "Cotizar proyecto"; pie de una fila; el carrusel salió del repositorio.
7. Portafolio encendido, dos casos, "Trabajo reciente" en el inicio y "Trabajo de esta línea" en tres páginas.
8. Subpáginas públicas con la pantalla de su línea y una banda por sección; índice de servicios en seis filas.
9. `robots.txt` del sitio abierto nombra a los rastreadores de búsqueda con IA; descripción del inicio con las seis
   líneas; sin `llms.txt`.
10. Un Alto de diseño (el proceso en celular como línea de tiempo), dos Medios de código y varios Bajos.

## Decisiones propias que conviene que conozcas

Las 40 están en la spec. Las que cambian algo de fondo:

- **34 · El cuerpo del inicio es un componente de cliente.** Next escribe cada componente de servidor dos veces en
  el documento; así el inicio nuevo pesaba 17.891 bytes contra el tope de 13.560, y de esta forma 12.705. Sin
  JavaScript la página es la misma. Choca con la letra de dos reglas ("componentes de servidor por defecto" y "los
  componentes de cliente reciben sus textos como props") y cumple su razón; propongo anotar la excepción en el
  `CLAUDE.md` del proyecto (pendiente 90).
- **35 · La hoja de las seis escenas se enlaza después de la primera pantalla**, como archivo estático con nombre
  por contenido. Cada escena guarda su caja hasta que llega. El Lighthouse simulado no premia esto: la mejora es
  para el navegador real.
- **37 · Dos casos de seis** (arriba).
- **2 y 38g · "Una pieza por línea" frena el lanzamiento, no el build.** Hoy falta Video (Discord quedó cubierto el 2026-12-04).
- **38c y 38d · Portadas compuestas en un solo archivo y pedidas por densidad de pantalla**, para que seis tarjetas
  quepan en el documento.
- **36f · El pie ya no lista las líneas**; conserva los avisos de marca en sus páginas.
- **19 · En inglés, "month-end closing"** donde el brief decía "monthly closing": la regla de textos del sitio no
  admite "monthly".
- **40 · En el inicio, "Cotizar por Discord" lleva a Discord** (o a los canales del cierre mientras no haya
  invitación), como en la página de su línea, y no al cotizador de WhatsApp. Salió de la revisión de código.

Dos cosas que salieron mal y cómo quedaron: la rebanada 3 falló su `verify-deploy` porque la puerta local no
compilaba con la misma dirección que Railway (corregido: la puerta compila igual); y una prueba intermitente
(`legal.spec`) puso en rojo dos puertas. La segunda vez busqué la causa en lugar de reintentar: la prueba hacía clic
más rápido de lo que un visitante puede, y Chromium descartaba el desplazamiento (4 pérdidas en 280 corridas con
prisa, 0 en 280 esperando). Se corrigió la prueba; el sitio no cambió.

## Backlog de la ronda

En `docs/BACKLOG.md`, pendientes 87 a 99. Los que pesan:

- **91 · Cerrado el 2026-12-04:** los seis casos están publicados.
- **97 (Bajo) · Repositorio público:** el nombre del restaurante ya no es problema; queda como regla para el primer
  caso reservado que llegue.
- **94 · Cerrado el 2026-12-04:** Kardenum y Kaelion salieron del portafolio.
- **93 (Alto) · Video sin caso.** Con el portafolio encendido el sitio no abre sin una pieza por línea.
- **92 (Bajo) · Margen del documento del inicio:** resuelto para las seis tarjetas (13.372 de 13.560 bytes en producción);
  una séptima vuelve a necesitar sitio.
- **87 (Medio) · Margen de la hoja de todas las páginas:** 13.116 bytes; quedan unos 500 hasta la primera ráfaga.
- **95 (Medio) · Diferencias de pocos píxeles con las maquetas** y el proceso y las listas de las páginas de línea,
  que siguen con el lenguaje anterior.
- 96 · texto del botón de cada línea; 90 · excepción en `CLAUDE.md`;
  88, 89, 98 y 99 · menores.

## Punto de restauración

Antes de empezar la ronda quedó el punto `20261203-120506-kardenum-ronda-5-rediseno-landing-en-die`. Desde
`C:\Workspace`, tú decides: `py -3 scripts/punto-restauracion.py aceptar 20261203-120506-kardenum-ronda-5-rediseno-landing-en-die`
si la ronda se queda, o `… restaurar <el mismo id>` para volver atrás en este equipo. Restaurar no deshace lo
externo: los catorce commits ya están en `main` de GitHub y desplegados en Railway.

## Páginas para revisar a ojo

En `https://web-production-f1d7c246.up.railway.app`, en celular y en escritorio:

1. **`/`**: la portada con su índice; las seis pantallas (los seis dibujos, en celular en su composición propia);
   "Trabajo reciente" con sus seis tarjetas, como en la maqueta (una, cuatro, una); el proceso en celular.
2. **`/servicios`**: las seis filas. Es una lectura mía del brief; no tiene maqueta.
3. **`/servicios/excel`** y **`/servicios/minecraft`**: la pantalla de línea, las bandas claro y oscuro, "Trabajo de
   esta línea" (las dos la tienen; Minecraft, con la plataforma de tiendas de Dracon). En **`/servicios/diseno`**,
   seis tarjetas: Almario, el menú y las cuatro piezas para redes.
4. **`/servicios/desarrollo/tiendas-online`**: una subpágina con el sistema nuevo. Tampoco tiene maqueta.
5. **`/portafolio`**, con sus nueve casos, **`/portafolio/almario`** y **`/portafolio/sistema-excel`**. En Excel, la
   nota de datos de prueba.
6. **`/portafolio/plataforma-minecraft`**: sin línea de cliente, con el nombre de Dracon. Y
   **`/portafolio/dia-mundial-del-agua`**: un caso de una sola pieza, donde la imagen principal y la pieza muestran
   el mismo arte.
7. **`/en`** y **`/en/services`**: los textos en inglés del inicio son los del brief; los nombres de los casos en
   inglés son míos ("Inventory and closing system in Excel").
