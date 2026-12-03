# Ronda 5 · Bitácora: el sitio en formato landing

Sesión del 2026-12-03. Encargo: `docs/handoff/ronda-5/BRIEF-RONDA-5.md`. Spec:
`docs/specs/014-ronda-5-sitio-en-formato-landing.md`. Este archivo se actualiza al cerrar cada rebanada.

## Estado por rebanada

| # | Rebanada | Estado | Commit | Puerta de clon limpio | `verify-deploy` |
|---|---|---|---|---|---|
| 1 | Spec 014, plan y bitácora | hecha | `65b2c8a` | — (solo documentos; línea base: `pnpm build` de `365c79b` con 155 unitarias, 0 fallos) | — (un push sin `web/**` no despliega) |
| 2 | Títulos, etiquetas, botones y enlaces | **en producción** | `d08cda3` | 155 unitarias · humo 1287 · navegador 1166 passed | 47166159503 (corto, automático tras el despliegue): en verde, 4 min 56 s |
| 3 | Línea Excel y renumeración | pendiente | | | |
| 4 | Las seis escenas, versión 2 | pendiente | | | |
| 5 | Pantalla de línea y las seis páginas de línea | pendiente | | | |
| 6 | Inicio completo; retiro del carrusel | pendiente | | | |
| 7 | Casos, `features.portfolio` y "Trabajo reciente" | pendiente | | | |
| 8 | Subpáginas, `features.serviceSubpages` e índice de servicios | pendiente | | | |
| 9 | Resto de páginas y `robots.ts` | pendiente | | | |
| 10 | Revisiones del lote | pendiente | | | |

## Entorno de este computador

- El Workspace se mudó a `C:\Workspace`; el proyecto está en `C:\Workspace\proyectos\SitioWebKardenum`. `web/` no traía
  `node_modules`: se instaló con `pnpm install --frozen-lockfile`.
- **Node:** el sistema trae Node 26.13.0 y el proyecto pide 22.x. Todo corre con Node 22.23.5 de fnm, puesto delante
  en el `PATH` de cada comando (`fnm exec` no encuentra `pnpm` en este equipo).
- **GitHub Actions:** las corridas del 2026-11-17 no arrancaron por el aviso de facturación de la cuenta. **Ya
  corre:** el despliegue de la rebanada 2 lanzó solo el `verify-deploy` corto y pasó (corrida 47166159503). Fue la
  primera vez que corrieron en GitHub el calentamiento, la caché y la versión corta (backlog 81).
- Punto de restauración del Workspace antes de empezar: `20261203-120506-kardenum-ronda-5-rediseno-landing-en-die`
  (foto `409e9f936f`, `HEAD` `365c79b`).

## Hallazgos antes de empezar

- **Encender `features.portfolio` rompería el build tal como está el código:** `assertPortfolioReady` corre en todo
  build y Video no tiene caso. El brief lo describe como freno solo de la apertura. Spec 014, decisión 2 y RF-66.
- **El documento del inicio tiene 207 bytes libres** bajo su presupuesto (backlog 62) y el inicio nuevo trae seis
  escenas más detalladas, seis pantallas de línea, casos, servicios, preguntas y cierre. Es el riesgo técnico mayor
  de la ronda (RF-8).
- **Archivo ya cubre el sistema nuevo:** el archivo base trae anchos 100 a 125 y pesos 400 a 800, así que el ancho 108
  y el peso 500 no piden recortar la fuente de nuevo. Sí hay que medir otra vez las fuentes de respaldo (RF-18).
- **El paquete de la ronda llegó sin versionar** (`docs/handoff/ronda-5/`). Las imágenes (`piezas/`) y el texto de
  Almario entran al repositorio con la rebanada 7 (decisión 10).

## Decisiones tomadas sin preguntar

Las doce primeras están en la spec 014. Las que sigan se anotan aquí con su rebanada.

## Evidencia

### Rebanada 2: títulos, etiquetas, botones y enlaces

- **Qué cambió:** los títulos de todo el sitio en Archivo ancho 108, peso 500 y caja normal (`type-title`), con sus
  tamaños entre 390 y 1440 px (página 44 a 76 px, sección 36 a 56, cierre 40 a 84, tarjeta 24 a 28 o 38, paso 21 a
  26, fila 19 a 23); encabezados pequeños en caja normal (`type-heading`); botón principal a 15 px, peso 600, 50 px
  de alto y con flecha diagonal; enlace de acción con línea de 1 px; fichas de 44 px; etiquetas a 0,14 em con su
  cuadro; pie y menús en caja normal. `type-display` queda solo para el nombre KARDENUM.
- **Títulos sin punto:** se recorrieron 36 páginas en los dos idiomas (`h1` y `h2`). Solo "Cómo trabajamos" del inicio
  era un título de sección sin punto; lo demás son nombres, etiquetas o títulos legales (decisión 15).
- **Fuentes de respaldo:** medidas en el navegador sobre los 112 títulos del sitio y sobre 124 botones, enlaces,
  fichas y encabezados pequeños (decisión 17). Salto por fuentes tardías, medido en 26 páginas a 390 y 1280 px: 51
  de 52 por debajo de 0,01; la excepción es `/en/services/development` a 390 px (0,19), anotada como límite conocido.
- **Hoja de estilos de todas las páginas:** 10.890 bytes transferidos (antes 11.805). Documento del inicio: 13.357
  de 13.560 bytes.
- **Pruebas en el árbol de trabajo:** build con 155 unitarias; humo `OK: all 1287 checks passed (noindex)`;
  navegador 1166 passed, 48 skipped. Primera corrida: 8 fallos, todos explicados (3 de contraste por el fundido de
  la entrada al bajar, decisión 13; 2 por el salto de los botones, decisión 17; 3 pruebas que comparaban el estilo
  viejo: borde del enlace de línea y peso 700 de "Cotizar").

- **Puerta de clon limpio de `d08cda3`:** build con 155 unitarias; humo `OK: all 1287 checks passed (noindex)`;
  navegador 1166 passed, 48 skipped.
- **Lighthouse en local antes del push** (las tres páginas del chequeo corto, tres pasadas): inicio 0,97 (0,95 a
  0,97; LCP 2,65 s; CLS 0); `/servicios/minecraft` 0,96; `/preguntas-frecuentes` 0,97. Accesibilidad y buenas
  prácticas en 1,00.
- **Producción:** Railway desplegó `d08cda3` (éxito a las 17:46 UTC) y `verify-deploy` corto pasó en GitHub
  (47166159503).

### Rebanada 3: línea Excel y renumeración

- **Qué cambió:** `ServiceLineId` gana `"excel"` y las líneas quedan I Desarrollo, II Excel, III Diseño, IV Video y
  animación, V Minecraft, VI Discord (también en las etiquetas de las imágenes OG). Página `/servicios/excel` y
  `/en/services/excel` con el contenido del paquete, desde la plantilla de línea: metadatos, migas, hreflang, OG,
  `Service`, sitemap y humo entran solos por el registro de rutas. Excel en el desplegable, el menú de celular, el
  índice de servicios (seis tarjetas, 3 + 3), el pie, el cotizador (sus seis tipos de proyecto) y como grupo de la
  página de preguntas. Aviso sobre Microsoft en el pie de la página de Excel, con la mecánica de los otros dos.
- **Escena de Excel:** la hoja de inventario, compilada desde `web/scenes/excel.wide.html` (decisión 18). Medido
  antes de adoptar el compilador, con las seis escenas completas de las dos maquetas: 1.664 bytes de documento
  (HTML más su copia en los datos de Next) y unos 14 KB de hoja de estilos entre todas, que en la rebanada 4 se
  reparten por línea.
- **Lo que mostraron las pruebas:** "Monthly closing" chocaba con la regla de textos (decisión 19); el inicio con
  una tarjeta más se pasaba del presupuesto por 427 bytes (decisión 20; ahora 13.483 de 13.560).
- **Pruebas nuevas:** `src/lib/scenes.test.ts` (los generados son los que dan las fuentes; las palabras van por
  idioma y fuera del documento; el movimiento solo sin la preferencia de movimiento reducido), la numeración y las
  etiquetas OG en `content.test.ts`, el aviso de Microsoft en `notices.test.ts` y `e2e/notices.spec.ts`, y los tipos
  de proyecto en `quote.test.ts`.
- **Pruebas en el árbol de trabajo:** build con 163 unitarias; humo `OK: all 1394 checks passed (noindex)`;
  navegador 1234 passed y, tras actualizar tres pruebas que enumeraban cinco líneas (pestaña del carrusel, opciones
  del cotizador y temas de preguntas), esas tres en verde.
- **Puerta de clon limpio de `da6aade`:** build con 163 unitarias; humo `OK: all 1394 checks passed (noindex)`;
  navegador 1240 passed, 50 skipped. Lighthouse local antes del push: 0,97 en las tres páginas del chequeo corto.
- **`verify-deploy` de `da6aade`: rojo (corrida 47171798919), primer intento de arreglo.** El humo contra producción
  dio `the document of the home page fits in the first TCP flight (13569 of 13560 bytes, gzip)`: 9 bytes de más. En
  la puerta local el mismo documento medía 13.483. **Causa:** Railway compila con `SITE_URL` igual a la dirección del
  servicio, 26 veces más larga que `kardenum.com` en cada documento, y la puerta compilaba con la dirección por
  defecto; la rebanada sumó a todas las páginas unos 126 bytes (Excel en los datos del menú y el texto de su aviso).
  **Arreglo:** (1) la puerta de clon limpio compila, arranca y corre el humo con el `SITE_URL` de Railway, así pesa el
  mismo documento que producción; (2) tres recortes de datos que viajaban sin usarse en todas las páginas: una
  lista repetida que React escribía como una referencia de 75 caracteres, las listas vacías de subpáginas del menú y
  los enlaces ausentes de los canales. El inicio queda en 13.519 de 13.560 compilado como producción. (3) Al
  revisar el menú apareció un fallo de la rebanada que ninguna prueba veía: el desplegable de Servicios tenía cinco
  columnas fijas y Excel caía a una segunda fila; ahora son seis, con una prueba de navegador que lo vigila.
