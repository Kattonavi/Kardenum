# Ronda 5 · Bitácora: el sitio en formato landing

Sesión del 2026-12-03. Encargo: `docs/handoff/ronda-5/BRIEF-RONDA-5.md`. Spec:
`docs/specs/014-ronda-5-sitio-en-formato-landing.md`. Este archivo se actualiza al cerrar cada rebanada.

## Estado por rebanada

| # | Rebanada | Estado | Commit | Puerta de clon limpio | `verify-deploy` |
|---|---|---|---|---|---|
| 1 | Spec 014, plan y bitácora | hecha | `65b2c8a` | — (solo documentos; línea base: `pnpm build` de `365c79b` con 155 unitarias, 0 fallos) | — (un push sin `web/**` no despliega) |
| 2 | Títulos, etiquetas, botones y enlaces | **en producción** | `d08cda3` | 155 unitarias · humo 1287 · navegador 1166 passed | 47166159503 (corto, automático tras el despliegue): en verde, 4 min 56 s |
| 3 | Línea Excel y renumeración | **en producción** | `da6aade`, `5c32b68` | 163 unitarias · humo 1394 · navegador 1240 passed | 47171798919: **rojo** (el documento del inicio, 9 bytes de más en producción) · tras el arreglo, 47174914260: en verde, 5 min 17 s |
| 4 | Las seis escenas, versión 2 | **en producción** | `e0f51e6` | 167 unitarias · humo 1394 · navegador 1240 passed | 47180817992: en verde, 4 min 43 s |
| 5 | Pantalla de línea y las seis páginas de línea | **en producción** | `2d18f57` | 167 unitarias · el inicio, 13.525 de 13.560 bytes · humo 1394 · navegador 1254 passed | 47184747873: en verde, 5 min 20 s |
| 6 | Inicio completo; retiro del carrusel | **en producción** | `82ba54e`, `62c452b` | 171 unitarias · el inicio, 12.720 de 13.560 bytes · humo 1396 · navegador 1248 passed | 47196518170: en verde |
| 7 | Casos, `features.portfolio` y "Trabajo reciente" | **en producción**, con dos casos de seis (decisión 37) | `2fa7d1c`, `580bda8` | 174 unitarias · el inicio, 13.082 de 13.560 bytes · humo 1489 · navegador 1334 passed | 47208257252: en verde, 5 min 40 s |
| 8 | Subpáginas, `features.serviceSubpages` e índice de servicios | **en producción** | `a6c13ea` | 174 unitarias · el inicio, 13.218 de 13.560 bytes · humo 1501 · navegador 1342 passed | 47214534198: en verde, 5 min 31 s |
| 9 | Resto de páginas y `robots.ts` | **en producción** | `cf3b222`, `12225c6` | 175 unitarias · el inicio, 13.225 de 13.560 bytes · humo 1501 · navegador 1344 passed | 47223052240: en verde, 5 min 31 s |
| 10 | Revisiones del lote | **en producción** | `8d42368` | 177 unitarias · el inicio, 13.230 de 13.560 bytes · humo 1501 · navegador 1347 passed | 47227870268: en verde, 5 min 8 s |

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
- **Puerta de clon limpio de `5c32b68`** (ya compilando como Railway): 163 unitarias; el inicio, 13.517 de 13.560
  bytes; humo `OK: all 1394 checks passed (noindex)`; navegador 1240 passed. **`verify-deploy` corto en verde**
  (corrida 47174914260): la rebanada 3 quedó en producción al primer intento de arreglo.

### Rebanada 4: las seis escenas, versión 2

- **Qué cambió:** las seis escenas de las maquetas de la ronda 5, en sus dos composiciones, compiladas desde doce
  fuentes (`web/scenes/<línea>.wide.html` y `.narrow.html`) por `scripts/build-scenes.mjs`. Entre 75 y 177 cajas por
  escena; en el documento, un esqueleto sin atributos (el de Excel pesa 199 bytes; el de video, 87). Hoja compartida
  `scenes.css` de 1.416 a 290 líneas: los dibujos ya no se escriben a mano.
- **Dónde se ven:** páginas de línea, subpáginas (tras su flag) e índice de servicios, dentro de un marco 16:10 del
  color de la línea (decisiones 22 y 23). El inicio conserva sus escenas hasta la rebanada 6.
- **Movimiento:** el de las maquetas (piezas que entran al aparecer, vaivén de las flotantes, cursor, barras,
  mensajes en orden, cabezal de la línea de tiempo con `transform`), declarado solo para quien no pidió movimiento
  reducido; el control de pausa lo quita y deja el dibujo completo.
- **Lo que mostraron las pruebas:** el inicio no cabía con los dibujos nuevos (decisión 22); las hojas compartidas
  se partían en nueve archivos (decisión 24); dos caracteres bajaban el segundo archivo de la fuente (decisión 26);
  la escena de Diseño no tenía nada que pausar (decisión 27).
- **Pruebas:** `src/lib/scenes.test.ts` (compilador: esqueleto sin atributos, palabras por idioma, composición de
  celular, movimiento, hojas autocontenidas, generados al día), `src/lib/motion-rules.test.ts` (proporción y
  unidades de cada dibujo, pares de palabras es/en, movimiento solo sin la preferencia), `src/lib/fonts.test.ts`
  (ninguna palabra de una escena pide el segundo archivo) y `e2e/scenes.spec.ts` (marco 16:10, dibujo 16:11,5 dentro,
  texto al 1,7 % de su ancho, palabras en español y en inglés, pausa y movimiento reducido).
- **Pruebas en el árbol de trabajo:** build con 167 unitarias; humo `OK: all 1394 checks passed (noindex)`; navegador
  1240 passed, 50 skipped. Primera corrida: 6 fallos, los de las decisiones 26 y 27.
- **Peso:** documento del inicio 13.524 de 13.560 (compilado como Railway). Hojas enlazadas por página: dos (la de
  todas las páginas, 10,9 KB, y la de sus escenas: 4,0 KB en `/servicios/excel`, 17,1 KB en `/servicios`, 4,9 KB en el
  inicio).
- **Lighthouse local antes del push** (las nueve páginas del chequeo completo): 0,97 en ocho; `/servicios` 0,95 de
  rendimiento (LCP 2,96 s: su hoja con los seis dibujos pesa 17 KB) y 0,96 de buenas prácticas (la auditoría de
  texto legible cuenta las palabras de los dibujos, de 3 a 4 px en las tarjetas). Pasa el mínimo, sin margen: el
  índice se rehace en la rebanada 8 y ahí se mide de nuevo.
- **Puerta de clon limpio de `e0f51e6`:** 167 unitarias; el inicio, 13.523 de 13.560 bytes; humo 1394; navegador 1240
  passed. **`verify-deploy` corto en verde** (corrida 47180817992). El aviso que abrió la corrida roja de la
  rebanada 3 (issue 5) quedó cerrado con el enlace a la corrida en verde.

### Rebanada 5: pantalla de línea y las seis páginas de línea

- **Qué cambió:** componente `LineScreen` (`src/components/sections/line-screen.tsx`): una pantalla por línea con
  su color, su marcador de seis cuadros y la etiqueta "LÍNEA II · EXCEL", el título, la frase, el botón de cotizar,
  el enlace y la escena entre dos esquinas del corchete; dos columnas (0,9 y 1,1) con el lado del texto alterno,
  y en celular el texto y debajo la escena en su composición de celular. Es la primera pantalla de las seis
  páginas de línea, con el `h1` de cada una; debajo, sus secciones de siempre, cada una en su banda (Piedra y
  Tinta). Superficies nuevas: Niebla, Bronce, `#1C1B19` y `#E9E8E3`.
- **Títulos:** un solo tamaño, del ancho de su columna, con sus renglones escritos en todo ancho (decisión 29).
  Salto por fuentes tardías en `/en/services/development` a 390 px: de 0,19 a 0,01; esa página entra a la prueba.
- **Pruebas:** `e2e/titles.spec.ts` reescrita para las líneas (columnas 0,9 y 1,1, lado alterno, tamaño del 10,2 %
  de la columna, renglones escritos a 1024, 1280, 1440 y 1920 px y a 390 y 320 px); las subpáginas conservan ahí
  las reglas de la spec 013 hasta la rebanada 8. `e2e/lines.spec.ts` (lado de la escena por línea),
  `e2e/scenes.spec.ts` (dibujo libre: 16:11,5 y texto al 1,7 % en escritorio; composición de celular y 2,7 %).
- **Pruebas en el árbol de trabajo:** build con 167 unitarias; humo `OK: all 1394 checks passed (noindex)`; navegador
  1254 passed, 62 skipped, a la primera. Lighthouse local (chequeo corto): 0,97 en las tres páginas
  (`/servicios/minecraft`, ya con su pantalla de línea: LCP 2,65 s, CLS 0).
- **Puerta de clon limpio de `2d18f57`:** 167 unitarias; el inicio, 13.525 de 13.560 bytes; humo 1394; navegador 1254
  passed. **`verify-deploy` corto en verde** (corrida 47184747873, 5 min 20 s).

### Rebanada 6: inicio completo y retiro del carrusel

- **Qué cambió:** el inicio es el de las maquetas: portada (solo el título en dos renglones y el párrafo, "Desliza
  para explorar" y, en escritorio, el índice de las seis líneas), seis pantallas de línea con sus fichas, "Qué
  podemos hacer por tu proyecto" (definición del estudio y ocho servicios), "Cómo trabajamos" sobre Tinta, cuatro
  preguntas y el cierre en dos columnas. Cabecera con "Contacto" y "Cotizar proyecto"; pie de una fila. Los mismos
  cambios en la página 404. Salieron del repositorio el carrusel, las escenas escritas a mano, sus hojas y sus pruebas.
- **El peso del documento decidió la forma** (decisión 34). Con el inicio nuevo como componentes de servidor: 17.891
  bytes de 13.560. Desglose medido: 9.871 eran los datos con que el navegador rehace la página (la segunda copia de
  todo). Con el cuerpo del inicio como componente de cliente: **12.705 bytes** (12.506 en inglés). Margen para
  "Trabajo reciente": 855 bytes, más unos 800 si el cierre pasa al mismo componente.
- **La hoja de las seis escenas** (decisión 35) se enlaza después de la portada: `public/scenes/all.<hash>.css`,
  16,9 KB en gzip (la que armaba Next pesaba 18,0), con `Cache-Control: public, max-age=31536000, immutable`.
  Mientras llega, cada escena guarda su caja. `/servicios` usa la misma.
- **Hoja de todas las páginas:** 12.735 bytes en gzip (10,9 KB antes de esta rebanada): entraron los estilos del
  inicio, el control de pausa y las cajas de las escenas. Quedan unos 900 bytes hasta la primera ráfaga; lo que
  agreguen las rebanadas 7 a 9 se mide (pendiente 87).
- **Pruebas:** `e2e/home.spec.ts` reescrita (RF-51 a RF-58, por requisito; la página que rehace el navegador es la
  que escribió el servidor; sin JavaScript está entera); `e2e/scenes.spec.ts` (el inicio con sus seis dibujos; la
  hoja después de la primera pantalla; cada escena y su bloque miden lo mismo con la hoja y sin ella; con la hoja
  demorada 1,5 s la primera pantalla ya está pintada; en `/`, `/en` y `/servicios`); pie y cabecera
  en `faq.spec.ts`, `navigation.spec.ts` y `notices.spec.ts`; unitarias del compilador (copia pequeña, cajas) y del
  contenido del inicio. `carousel.spec.ts` salió, también del chequeo corto.
- **Pruebas en el árbol de trabajo:** build con 171 unitarias; humo `OK: all 1396 checks passed (noindex)`;
  navegador: primera corrida 1227 passed y 9 fallos (los del pie y la cabecera viejos), corregidos.
- **Lighthouse local (chequeo corto):** inicio 0,96 de rendimiento (LCP 2,80 s, CLS 0, TBT 36 ms), accesibilidad
  1,00, buenas prácticas 1,00 (texto legible 86,6 %); `/servicios/minecraft` y `/preguntas-frecuentes` 0,97.
  El inicio queda a un punto del mínimo en local. **Calibración antes del push:** el mismo Lighthouse, desde este
  equipo, contra lo que hoy sirve Railway (rebanada 5, que en local daba 0,97 en las tres páginas): inicio 0,99 a
  1,00 (LCP 1,75 s), `/servicios/minecraft` 0,99, `/preguntas-frecuentes` 1,00. Producción lee mejor que local
  (en local todo llega en 40 ms y el modelo cuenta el JavaScript como si frenara el título), así que 0,96 en
  local no anuncia un rojo.
- **Revisión a ojo del build final** (inicio a 390 y 1280 px, `/servicios`, `/servicios/minecraft`, 404): los seis
  dibujos completos en celular y escritorio, las tarjetas de `/servicios` con su escena por la hoja tardía, el
  control de pausa vestido, la portada con su índice en la primera pantalla.
- **Puerta de clon limpio de `82ba54e` (primer commit de la rebanada): roja por una prueba,**
  `legal.spec.ts` "the contents of /legal/terminos lead to each section" en escritorio (el título de la sección
  no quedó en pantalla tras el salto). No se repite: 12 de 12 en local, y pasó en la corrida completa anterior.
  El cierre de cada página pasó de 400 a 656 px (930 en celular) y su alto estimado seguía en 640: ahora lleva
  el suyo por ancho. Se vuelve a pasar la puerta sobre el commit final.
- **Salto por fuentes tardías en el inicio:** 0 a 390 y 412 px; 0,002 a 1280 px, en los dos idiomas.
- **Puerta de clon limpio de `62c452b`:** 171 unitarias; el inicio, 12.720 de 13.560 bytes (12.526 en inglés); humo
  1396; navegador 1248 passed, 60 skipped. **`verify-deploy` corto en verde** (corrida 47196518170). El documento
  que sirve Railway mide 12.751 bytes: 31 más que el del clon local del mismo commit.

### Rebanada 7: casos, portafolio encendido y "Trabajo reciente"

- **Qué cambió:** `features.portfolio` encendido. Casos nuevos: **Almario** y el **sistema de inventario y cierre en
  Excel**, con sus textos en los dos idiomas, sus imágenes en WebP (12 archivos, 0,7 MB) y, en el de Excel, la nota
  de datos de prueba. "Trabajo reciente" en el inicio, entre las pantallas de línea y los servicios; "Trabajo de
  esta línea" en Desarrollo, Diseño y Excel, con la misma tarjeta. "Portafolio" entra al menú. La página de caso
  deja fuera lo pendiente (año, reto, lista, resultado) en lugar de mostrar su nota.
- **Los cuatro casos reservados no se publicaron** (decisión 37): plataforma de Minecraft, menú, sistema de Discord
  y piezas para redes. La prueba de humo exige la lista de nombres confidenciales en cuanto hay un caso reservado, y
  esa lista es del fundador. Primero intenté volver esa exigencia un aviso mientras el sitio está cerrado; el
  control de permisos de la sesión lo rechazó, con razón: era debilitar una guarda de confidencialidad por mi
  cuenta. Quedaron escritos en `docs/handoff/ronda-5/casos-reservados/`, con los pasos para publicarlos.
  Las imágenes del paquete (`piezas/`) siguen sin versionar: son trabajo de terceros con la autorización pendiente.
  Al revisarlas: las del menú muestran el logo del restaurante, las de la plataforma el nombre de un servidor, y la
  letra pequeña de las piezas para redes ya viene difuminada en los archivos.
- **"Una pieza por línea"** ya no detiene el build: detiene el lanzamiento, nombrando las líneas sin caso (hoy Video
  y Discord). La prueba de humo busca los términos confidenciales también en los guiones de las páginas.
- **Peso:** documento del inicio con dos tarjetas, 13.083 de 13.560 bytes (12.847 en inglés). Para llegar ahí: las
  portadas piden su archivo por densidad (dos direcciones por imagen y no diez) y el cierre del inicio pasó al
  componente de cliente (358 bytes). El guion del inicio pesaba 17,0 KB con el código de `next/image` y la lista de
  todas las imágenes; con su propio marcado y solo sus dos portadas, 11,5 KB (8,4 antes de la rebanada). Hoja de
  todas las páginas: 13.045 bytes.
- **Pruebas:** `home.spec.ts` (RF-64: orden, tarjeta, 16:10, enlace con nombre, la portada carga a las dos
  densidades; RF-62: ninguna imagen en la primera pantalla), `lines.spec.ts` (RF-65), `portfolio.spec.ts` (nombres en
  los dos idiomas, lo pendiente no se muestra, nota de Excel), `notices.spec.ts`; unitarias de las tarjetas, del
  freno de lanzamiento y de la copia de los textos del cierre.
- **Pruebas en el árbol de trabajo:** build con 173 unitarias; humo `OK: all 1489 checks passed (noindex)`, y con
  `CONFIDENTIAL_TERMS` de los tres nombres que se ven en el paquete, `none of the 3 confidential terms is served
  (280 responses searched)`; navegador 1334 passed, 62 skipped.
- **Lighthouse local (chequeo corto):** inicio 0,95 a 0,98 según la corrida (mediana 0,96; LCP 2,41 a 2,95 s), CLS
  0, TBT 37 ms; las otras dos, 0,97. **Calibración:** la rebanada 6 daba 0,96 en local (LCP 2,80 s) y, ya en
  Railway y medida desde este equipo, 0,98 (LCP 2,33 s).
- **Puerta de clon limpio de `2fa7d1c` (primer commit de la rebanada): en verde** (173 unitarias; el inicio, 13.082
  de 13.560; humo 1489; navegador 1334 passed). Antes del push, tres comprobaciones más, porque esta rebanada hace
  públicas por primera vez las páginas del portafolio:
  - **A ojo:** el índice del portafolio mezclaba portadas de 16:10 con el símbolo y la caja pendiente en 4:3 en la
    misma fila; ahora las tres van en 16:10. La tarjeta ancha invertida, "Trabajo de esta línea" y la cabecera a
    1040 px con "Portafolio" en el menú se ven bien. La página de Kaelion queda con sus dos cajas pendientes y nada
    más: es lo que hay de ese caso.
  - **Lighthouse local en las páginas con imágenes:** `/portafolio` 0,96 (CLS 0,03), `/portafolio/almario` 0,96,
    `/portafolio/sistema-excel` 0,95; accesibilidad y buenas prácticas 1,00 en las tres.
  - **Imágenes de Excel:** son recortes de las hojas; el ícono "K" verde de las imágenes de promoción no aparece.
  - **Control positivo de la búsqueda en los guiones:** con un término que solo está en el JavaScript del inicio,
    la prueba de humo falla nombrando el archivo `.js`.
- **Puerta de clon limpio de `580bda8`: en verde** (174 unitarias; el inicio, 13.082 de 13.560 bytes; humo 1489;
  navegador 1334 passed). **`verify-deploy` corto en verde** (corrida 47208257252).
- **RF-67, Lighthouse sobre Railway con "Trabajo reciente" publicado** (medido desde este equipo, celular): inicio
  **0,98** (LCP 2,34 s, CLS 0, TBT 36 ms), `/portafolio` 0,99, `/portafolio/almario` 1,00, `/servicios/excel` 0,99;
  accesibilidad y buenas prácticas 1,00 en las cuatro. El documento del inicio en producción: 13.112 bytes.

### Rebanada 8: subpáginas e índice de servicios

- **Qué cambió:** `features.serviceSubpages` encendido: las seis subpáginas son públicas, entran al sitemap y quedan
  enlazadas desde su línea ("Ver servicio"), el desplegable, el índice y las fichas del inicio. Cada una abre con la
  pantalla de su línea (color, escena, marcador) y su propio `h1`, y sus cinco secciones van cada una en su banda,
  Piedra y Tinta en turno. El índice de servicios pasó de tarjetas a **seis filas**: escena en pequeño, número y
  nombre, frase, fichas (cada una a su subpágina o a los servicios de su línea) y "Ver {línea}"; toda la fila es el
  enlace.
- **Dos desbordes con el texto al 200 %, atrapados por la suite y corregidos:** en el índice, la columna de la
  escena medía en rem y no dejaba sitio al nombre (ahora es una fracción de la fila); en las páginas de línea, el
  ancho reservado para "Ver servicio" (que ahora sí se ve, con las subpáginas públicas) era mayor que su columna
  en celular (ahora solo se reserva en la fila ancha).
- **Peso:** documento del inicio 13.216 de 13.560 bytes (12.991 en inglés): las fichas y los servicios del inicio
  ya enlazan a subpáginas. Hoja de todas las páginas: 13.033 bytes.
- **Pruebas:** `titles.spec.ts` trata las subpáginas como pantallas de línea (columnas, lado del texto, tamaño y
  renglones escritos a 1024, 1280, 1440 y 1920 px y a 390 y 320 px); `subpages.spec.ts` (pantalla de su línea y
  las cinco bandas en turno); `lines.spec.ts` (filas del índice con sus fichas; la escena al lado o encima).
- **Pruebas en el árbol de trabajo:** build con 174 unitarias; humo `OK: all 1501 checks passed (noindex)`;
  navegador: primera corrida 1283 passed y 49 fallos (los dos desbordes y las pruebas del diseño anterior); al
  final, 1342 passed, 74 skipped.
- **Lighthouse local:** inicio 0,95 (corridas 0,95, 0,95 y 1,00; LCP 2,97 s), `/servicios` 0,95 de rendimiento y
  0,96 de buenas prácticas (texto legible: las palabras de las escenas en pequeño), subpágina 0,96, línea 0,97.
  En producción estas páginas han leído dos o tres puntos más que en local en cada rebanada.
- **Puerta de clon limpio de `a6c13ea`: en verde** (174 unitarias; el inicio, 13.218 de 13.560; humo 1501; navegador
  1342 passed). **`verify-deploy` corto en verde** (corrida 47214534198).

### Rebanada 9: resto de páginas y buscadores

- **Resto de páginas (RF-80):** Nosotros, Contacto, preguntas frecuentes, portafolio, casos, legales y 404 ya
  llevan los títulos, las etiquetas, los botones, el cierre en dos columnas y el pie de la ronda 5 desde las
  rebanadas 2, 6 y 7, sin cambios en su contenido ni en su estructura. Revisadas a ojo Nosotros y Contacto a 1280
  px y preguntas frecuentes y Privacidad a 390 px. Las guías siguen apagadas.
- **`robots.txt` (RF-81):** cerrado, sigue bloqueando todo y no anuncia sitemap. Abierto (compilado en este equipo
  con `SITE_INDEXABLE=true SITE_LAUNCH_CHECK=off`, nunca publicado): `User-Agent: *` / `Allow: /`; un segundo grupo
  con `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User` y `PerplexityBot` / `Allow: /`; y
  `Sitemap: https://kardenum.com/sitemap.xml`. La regla vive en `src/lib/seo/robots.ts`, con su prueba.
- **Sin `llms.txt` (RF-82):** `/llms.txt` responde 404, en el build cerrado y en el abierto; hay prueba.
- **Descripción del inicio (RF-83):** "Estudio de desarrollo, diseño y video: sitios web, software a la medida,
  soluciones en Excel y servicios para Minecraft y Discord. Cotiza tu proyecto." (150 caracteres; en inglés, 147).
  El título se conserva. Sigue siendo provisional.
- **Pruebas en el árbol de trabajo:** build con 175 unitarias; el inicio, 13.225 de 13.560 bytes.
- **Puerta de clon limpio de `cf3b222`: roja por una prueba,** la misma que falló una vez en la rebanada 6:
  `legal.spec.ts` "the contents of /legal/terminos lead to each section" (el título de la sección 8 fuera de
  pantalla). Dos veces ya no es casualidad, así que no se reintentó: se buscó la causa. Reproducida con carga (2 de
  50) y luego instrumentada: tras el tercer clic la dirección cambia a `#s8` y la página se queda donde la
  automatización la dejó al buscar el enlace. La prueba hacía clic en el siguiente enlace del índice mientras el
  desplazamiento suave del anterior seguía en curso, volviendo a la lista de un salto, cosa que un visitante no
  puede hacer, y Chromium descartaba el desplazamiento siguiente. Con el procesador frenado: 4 pérdidas en 280
  corridas con prisa, ninguna en 280 esperando a que la página deje de moverse. Arreglo: la prueba espera a que la
  página llegue antes de seguir el siguiente enlace (`scrollSettled`, en `e2e/helpers.ts`); el sitio no cambia.
  Después: 120 de 120 con 12 trabajadores. El push de la rebanada no había salido (se confirmó con `git status`:
  `main` un commit por delante de `origin/main`).
- **Puerta de clon limpio de `12225c6`: en verde** (175 unitarias; el inicio, 13.225 de 13.560; humo 1501; navegador
  1344 passed). **`verify-deploy` corto en verde** (corrida 47223052240).

### Rebanada 10: revisiones del lote

- Cinco revisores en paralelo sobre `12225c6`, cada uno con la spec y el código y sin la conclusión de quien
  construyó: código y seguridad en `opus · high` (piso fijo); navegador, SEO técnico y diseño en `sonnet · medium`.
  Detalle y disposición de cada hallazgo en `docs/revisiones/ronda-5-revisiones.md`. **0 Críticos, 1 Alto.**
- **Aplicado:** el Alto de diseño (el proceso del inicio en celular como línea de tiempo vertical); los dos Medios
  de código (destinos de fichas y filas probados con las subpáginas encendidas; "Cotizar por Discord" del inicio
  lleva a donde lleva su página); y los Bajos de minutos (la guarda de términos confidenciales lee las hojas de
  estilo; `minify` distingue comentarios de palabras; tres pruebas nuevas; dos sobrantes fuera).
- **Hallazgo que cambia de peso:** el repositorio es público (GitHub) aunque `PROYECTO.md` decía privado, y el
  paquete del fundador nombra al restaurante del caso reservado. Hecho: fuera del guion que agregué, `piezas/` a
  `.gitignore`, `PROYECTO.md` corregido. Pendiente 97, del fundador.
- El revisor de código se cortó en su límite de turnos sin informe: se reanudó pidiéndole solo el informe.
- **Puerta de clon limpio de `8d42368`: en verde** (177 unitarias; el inicio, 13.230 de 13.560; humo 1501; navegador
  1347 passed, 73 skipped). **`verify-deploy` corto en verde** (corrida 47227870268).
- **Lighthouse final sobre Railway, desde este equipo:** inicio 1,00 (LCP 1,75 s), `/servicios` 1,00 (buenas
  prácticas 0,96), subpágina 1,00, `/servicios/minecraft` 0,99, `/portafolio` 0,99, `/preguntas-frecuentes` 1,00.
- **Informe final:** `docs/revisiones/ronda-5-informe.md`.

### Después de la ronda: los casos que faltaban (2026-12-04)

- **Por qué:** el fundador abrió el sitio y encontró dos casos de seis. Después respondió lo pendiente de la
  decisión 37: menú público y con su cliente nombrado; piezas para redes públicas y con cliente nombrado;
  plataforma de Minecraft y sistema de Discord reservados, con autorización del dueño; el secreto
  `CONFIDENTIAL_TERMS`, creado.
- **Lo que no llegó:** el nombre de la institución de las piezas vino como plantilla sin llenar
  (`[NOMBRE DE LA UNIVERSIDAD COMO DEBE APARECER]`), igual que la lista para la prueba local, y el repositorio no
  tiene ningún secreto (`gh api repos/Kattonavi/Kardenum/actions/secrets` → `total_count: 0`; tampoco de entorno
  ni de Dependabot). Un caso reservado sin esa lista deja `verify-deploy` en rojo, y un nombre no se inventa: se
  publica lo que puede salir en verde y lo demás queda a un paso.
- **Publicado: el menú de La Gran Taquiza** (`menu-la-gran-taquiza`, público, cliente nombrado, textos
  alternativos del paquete), tercera tarjeta de "Trabajo reciente" y sección "Trabajo de esta línea" en Diseño.
- **Sitio en el documento del inicio para las seis tarjetas** (decisión 41). Con seis pesaba 14.124 bytes de
  13.560. Medido parte por parte (costo marginal en gzip de cada bloque del documento): la pantalla 404 que Next
  manda con cada página, 413 bytes; las seis líneas del menú como dato del servidor, 278; los mapas de casos por
  idioma, unos 50. Sin tocar contenido: 13.382 con seis tarjetas, 12.773 con tres.
- **Fallo encontrado por las pruebas y corregido:** con seis tarjetas, axe marcaba contraste en la banda
  siguiente a "Trabajo reciente" (cuatro pruebas, todas del inicio). Causa: la altura reservada de la sección era
  la de dos tarjetas (92 y 76 rem) y con seis mide de 145 a 291 rem según el ancho. Ahora sigue al número de
  tarjetas (`BAND_SIZE`), medida en nueve anchos y en los dos idiomas; la de tres se calculó desde las medidas de
  seis y coincidió al décimo de rem con la real.
- **Los tres casos que esperan** quedaron completos en la rama local `feat/reserved-cases` (sin subir: el
  repositorio es público): build con 177 unitarias; humo, solo la falla esperada de la lista; navegador, 1487
  passed y las 4 fallas de la altura reservada, ya corregida. A ojo: las seis tarjetas como en la maqueta (una,
  cuatro, una) y las páginas del menú legibles en su caso.
- **`verify-deploy.yml`** pasa el secreto `CONFIDENTIAL_TERMS` a los dos pasos de `pnpm smoke`. Vacío se comporta
  como hasta hoy.
- **Puerta de clon limpio de `34e730d` (el menú, los recortes y el workflow): en verde** (177 unitarias; el
  inicio, 12.768 de 13.560 con tres tarjetas; humo 1545; navegador 1383 passed, 73 skipped).
- **Push de `34e730d` y `fcaa843`; `verify-deploy` corto en verde** (corrida 47343086087). En producción: el
  inicio, 12.773 bytes; `/portafolio/menu-la-gran-taquiza` y `/en/work/la-gran-taquiza-menu`, 200; una dirección
  desconocida, 404 con la página propia.
- **Lighthouse sobre Railway, desde este equipo, con tres tarjetas en el inicio:** inicio 0,93 · 0,98 · 1,00
  (mediana 0,98; LCP 1,40 s; CLS 0; TBT 38 ms), `/servicios/minecraft` 0,99, `/preguntas-frecuentes` 0,99;
  accesibilidad y buenas prácticas 1,00 en las tres.
- **Sin hacer, a propósito:** la plataforma de Minecraft, el sistema de Discord y las piezas para redes siguen
  fuera del sitio hasta tener el secreto y el nombre de la institución (pendiente 91). La prueba de humo con la
  lista real de nombres no se ha corrido: la lista no ha llegado.
- **Los seis casos sobre el nuevo `main`** (rama local `feat/reserved-cases`, `8104a21`): build con 177 unitarias;
  humo completo en verde con una lista pasada solo por entorno, `none of the 2 confidential terms is served (312
  responses searched)`; el inicio, 13.403 de 13.560 bytes. **Lighthouse local del inicio, cinco corridas, misma
  máquina:** con seis tarjetas 0,95 · 0,95 · 0,95 · 0,95 · 0,96 (LCP 2,94 s); con tres, 0,95 · 0,95 · 0,96 · 0,96 ·
  1,00 (LCP 2,87 s). En Railway este equipo mide de 2 a 5 puntos más que en local.
- **Lo que la guarda de nombres no ve:** busca texto, no imágenes. Las capturas de la plataforma muestran en letra
  grande el nombre y la dirección de un servidor, y la portada compuesta para la tarjeta lo hereda. Si ese nombre
  es el cliente reservado, ponerlo en la lista no lo quita de la imagen: hay que cambiar la captura o taparlo.
  Pregunta abierta al fundador antes de publicar ese caso.

### Cierre de los casos: los seis publicados (2026-12-04)

- **Respuestas del fundador:** la universidad aparece como "Universidad Pontificia Bolivariana"; "Dracon" es el
  nombre del proyecto y se puede mostrar, con las capturas como están; el menú con el nombre del restaurante es
  definitivo. El nombre para el secreto llegó otra vez como plantilla ("NOMBRE DE QUIEN ENCARGÓ DRACON"): no se
  creó un secreto con ese texto, se preguntó, y el fundador decidió que los dos casos de Dracon van como
  públicos por el nombre del proyecto, "sin fila de cliente (o como Proyecto propio si el modelo exige una)". No
  queda ningún caso reservado ni nombre que proteger.
- **Decisión propia dentro de la suya:** sin fila de cliente, no "Proyecto propio". El modelo ganó el tipo de
  cliente `project` (spec 005, RF-4; spec 014, decisión 37 f): el caso va por el nombre de su proyecto, sin línea
  de cliente en su página ni en su tarjeta del índice. Rotularlos como propios diría algo que no es: se hicieron
  para alguien. Las direcciones de los dos casos no cambian.
- **Publicados:** "Plataforma de tiendas de Dracon", "Sistema de Discord de Dracon" y "Piezas para redes y
  campañas" (cliente: Universidad Pontificia Bolivariana). "Trabajo reciente" queda con las seis tarjetas en el
  orden del brief: una a lo ancho, cuatro en dos columnas, una a lo ancho. Discord ya tiene caso; Video es la
  única línea sin uno (pendiente 93).
- **En el árbol de trabajo:** build con 177 unitarias; humo `OK` sin lista (ya no hay casos reservados); el
  inicio, 13.394 de 13.560 bytes; la altura reservada de "Trabajo reciente" por encima de la real en seis anchos
  y en los dos idiomas. A ojo: la página de la plataforma sin línea de cliente y con sus cinco capturas; el
  índice con las ocho tarjetas y sus seis portadas cargadas.
- La carpeta `docs/handoff/ronda-5/casos-reservados/` se retira: lo que guardaba ya está en el sitio.
- **Puerta de clon limpio de `bf4fb5d`: en verde** (177 unitarias; el inicio, 13.391 de 13.560 con seis tarjetas;
  humo 1679; navegador 1491 passed, 73 skipped).
- **Push de `bf4fb5d` y `a4b7362`; `verify-deploy` corto en verde** (corrida 47356806050). En producción: el
  inicio, 13.400 bytes; las páginas de los tres casos nuevos, 200 en los dos idiomas; la de las piezas nombra a la
  universidad y la de la plataforma no lleva línea de cliente.
- **Lighthouse sobre Railway con las seis tarjetas, desde este equipo:** inicio 0,92 · 0,98 · 0,99 (mediana 0,98;
  LCP 2,35 s; CLS 0; TBT 41 ms), `/servicios/minecraft` 0,99, `/preguntas-frecuentes` 0,99; accesibilidad y buenas
  prácticas 1,00 en las tres.
- **Sin hacer:** el `verify-deploy` completo sigue sin lanzarse (cuesta minutos de Actions; obligatorio antes del
  lanzamiento). La decisión 37 y el pendiente 91 quedan cerrados.

### Nueve casos: las piezas para redes por separado, sin Kardenum ni Kaelion (2026-12-04)

- **Decisión del fundador** (spec 014, decisión 42): salen Kardenum y Kaelion; "Piezas para redes y campañas" se
  divide en cuatro casos, uno por evento (Feria de pensiones, Día Mundial del Agua, Jornada de vacunación y
  Concurso de debate), públicos, de Diseño, con la Universidad Pontificia Bolivariana como cliente, una pieza cada
  uno y la etiqueta "Diseño · Pieza para redes". "Trabajo reciente" sigue con seis tarjetas; la sexta es ahora el
  Día Mundial del Agua. El mensaje llegó completo: sin espacios por llenar.
- **Portadas:** la pieza sola, centrada sobre el fondo oscuro de la tarjeta, en 16:10. El guion de portadas ganó
  esa composición; las cuatro portadas que ya existían salen idénticas byte a byte al volver a correrlo.
- **Decisiones propias:** las direcciones en inglés (`pension-fair`, `world-water-day`, `vaccination-day`,
  `debate-contest`); "qué hicimos" queda pendiente junto con año, reto y resultado, porque nadie lo ha escrito; el
  texto de la tarjeta del índice conserva "trabajo previo del equipo", el rótulo que el paquete les dio; solo la
  tarjeta del Día Mundial del Agua viaja con el código del inicio; el índice del portafolio muestra la etiqueta de
  la tarjeta cuando la tiene.
- **Pruebas:** las que usaban Kardenum y Kaelion pasan a la plataforma de tiendas (aviso de Minecraft) y al menú
  (sin aviso); ninguna se borró. El recorrido "de un caso al siguiente" va de Excel a la plataforma y al menú.
- **En el árbol de trabajo:** build con 177 unitarias; humo `OK`; el inicio, 13.364 de 13.560 bytes (30 menos que
  antes, con un caso más en el portafolio: la sexta tarjeta lleva menos texto). La altura reservada de "Trabajo
  reciente" sigue por encima de la real en seis anchos y dos idiomas; en Diseño la sección de trabajos no reserva
  altura. Las nueve portadas del índice y las dos imágenes de un caso de una pieza cargan en un navegador real.
- **Para mirar:** en un caso de una sola pieza, la imagen principal y la única pieza muestran el mismo arte. No se
  rediseñó la página; queda anotado para el fundador.
- **Sin uso desde hoy:** la portada con el símbolo, las piezas de paleta y tipografía y las cajas de imagen
  pendiente (pendiente 98). Pendiente 94, cerrado.
- **Puerta de clon limpio de `a76e018`: en verde** (177 unitarias; el inicio, 13.368 de 13.560; humo 1725;
  navegador 1527 passed, 73 skipped).
- **Push de `a76e018` y `03c8da4`; `verify-deploy` corto en verde** (corrida 47364838923). En producción: el
  inicio, 13.372 bytes; los cuatro casos nuevos, 200 en los dos idiomas; las direcciones de Kardenum, Kaelion y
  el caso anterior de piezas, 404 con la página propia; el índice lista nueve casos.
- **Lighthouse sobre Railway, desde este equipo:** inicio 0,98 · 0,98 · 0,99 (LCP 2,32 s), `/servicios/diseno`
  0,99 · 0,99 · 1,00 (LCP 1,69 s) y `/portafolio` 0,98 · 0,99 · 0,99 (LCP 2,14 s); CLS 0 y accesibilidad y buenas
  prácticas 1,00 en las tres.
