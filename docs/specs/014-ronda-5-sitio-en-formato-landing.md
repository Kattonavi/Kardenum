# 014 · Ronda 5: el sitio en formato landing

**Estado:** en construcción (2026-12-03). Avance, decisiones y evidencia: `docs/revisiones/ronda-5-bitacora.md`.
**Fuente:** `docs/handoff/ronda-5/BRIEF-RONDA-5.md`, las dos maquetas del inicio (`docs/handoff/ronda-5/maquetas/`, a
1440 y 390 px) y el contenido del paquete (`contenido/`, `piezas/`). No hubo entrevista: el brief trae las decisiones
del fundador del 3 de diciembre y pide decidir sin preguntar lo que no defina.
**Reemplaza** de las specs 012 y 013 lo que el brief contradice: el carrusel del inicio (012, RF-20 a RF-25), las cinco
líneas y sus números, las preguntas fuera del inicio (012, RF-32), los títulos en mayúsculas y en peso 800 (012,
decisiones 7 y 24), la primera pantalla 55/45 con un título de 41 px (013, RF-20 a RF-26) y los botones en mayúsculas.
Siguen vigentes sus reglas de lote: sin estilos en línea, animación solo con CSS sobre `transform` y `opacity`,
movimiento reducido, los dos idiomas a la par, accesibilidad AA, Lighthouse de 95 o más y el presupuesto de bytes del
documento del inicio.

**No se toca:** rutas existentes, idiomas, canonical y hreflang, cabeceras de seguridad y CSP, variables de Railway,
`SITE_INDEXABLE`, el workflow `verify-deploy`, el cotizador (salvo la línea nueva), las páginas legales ni los textos
que el brief no lista. `features.guides` sigue apagado. El sitio sigue cerrado a buscadores.

## Requisitos

### Reglas de todo el lote

| # | Requisito |
|---|---|
| RF-1 | Ninguna página DEBE llevar atributos `style` ni `<style>` en línea. |
| RF-2 | Toda animación DEBE ser CSS y animar solo `transform` y `opacity`. Lo que la maqueta mueve con `left` (cabezal de la línea de tiempo) DEBE moverse con `transform`. Sin dependencias nuevas. |
| RF-3 | CUANDO el visitante pide movimiento reducido, o el navegador no soporta `animation-timeline`, toda página DEBE verse completa: ningún contenido oculto o a medio aparecer. |
| RF-4 | Todo texto nuevo DEBE existir en español y en inglés, con las mismas claves. |
| RF-5 | Cada página DEBE tener un solo `<h1>`, objetivos táctiles de 44 px, foco visible y contraste AA. |
| RF-6 | Bronce como texto solo sobre Tinta (y sobre `#1C1B19`). Sobre fondos claros el texto de acento DEBE ser `#7A5C14`. Sobre una pantalla con fondo Bronce todo el texto DEBE ir en Tinta, nunca en Piedra ni en un tono de acento. |
| RF-7 | Lighthouse en celular DEBE dar 95 o más en las cuatro categorías (SEO sobre el build abierto); CLS hasta 0,1; LCP hasta 2,5 s; INP hasta 200 ms. |
| RF-8 | El documento del inicio DEBE seguir cabiendo en la primera ráfaga de TCP (13.560 bytes de cuerpo en gzip) en los dos idiomas, y la prueba de humo DEBE seguir vigilándolo. SI una escena no cabe, ENTONCES se simplifica la escena. |

### A · Títulos, etiquetas, botones y enlaces (rebanada 2)

| # | Requisito |
|---|---|
| RF-10 | Los títulos (`h1`, `h2` y los `h3` de tarjeta, paso, fila y pregunta) de todas las páginas, la 404 incluida, DEBEN ir en caja normal, sin mayúsculas forzadas: Archivo, ancho 108, peso 500, interletrado −0,03 em e interlineado entre 0,95 y 1,05 en `h1` y `h2`. |
| RF-11 | Tamaños de referencia a 1440 px: `h2` de sección 56 px; `h3` de tarjeta entre 26 y 38 px. A 390 px: 36 y 24 px. Entre los dos anchos el tamaño DEBE crecer de forma continua. |
| RF-12 | Los títulos de sección DEBEN terminar en punto. Un título que hoy no lo lleva lo gana; ninguna otra palabra de un título existente cambia. |
| RF-13 | El nombre "KARDENUM" del logo NO DEBE cambiar (ancho 125, peso 600, mayúsculas). |
| RF-14 | Las etiquetas DEBEN ir en JetBrains Mono, 12 px, mayúsculas, interletrado 0,14 em, precedidas por un cuadro de 8 px. Sobre fondo claro su texto va en Grafito. |
| RF-15 | El botón principal DEBE ser: fondo Bronce, texto Tinta, Archivo peso 600 a 15 px en caja normal, alto mínimo 50 px, sin esquinas redondeadas y con una flecha diagonal a la derecha. Sobre fondo Bronce o Niebla DEBE ir en Tinta con texto Piedra. |
| RF-16 | El enlace de acción ("Ver desarrollo", "Ver proyecto") DEBE ser texto con subrayado de 1 px y la misma flecha, con alto mínimo de 44 px. |
| RF-17 | Las fichas DEBEN tener borde de 1 px, alto de 44 px y texto de 14 px, y DEBEN ser enlaces cuando su destino existe y es público. |
| RF-18 | El cambio de tipografía NO DEBE mover la página al llegar las fuentes (prueba interna de 0,03). |

### B · Línea Excel y renumeración (rebanada 3)

| # | Requisito |
|---|---|
| RF-20 | DEBE existir la página `/servicios/excel` (`/en/services/excel`) con el contenido de `contenido/linea-excel.ts`, con metadatos, migas, hreflang, imagen OG y datos estructurados `Service`, y DEBE entrar al sitemap y a la prueba de humo. |
| RF-21 | Las líneas DEBEN ser seis, en este orden y con estos números: I Desarrollo, II Excel, III Diseño, IV Video y animación, V Minecraft, VI Discord. Las etiquetas de las imágenes OG y de las páginas DEBEN usar los números nuevos. |
| RF-22 | Excel DEBE aparecer en el desplegable de Servicios, el menú de celular, el índice de servicios, el pie, el cotizador (con sus seis tipos de proyecto) y como grupo propio en la página de preguntas. |
| RF-23 | Las páginas de Excel DEBEN mostrar en el pie el aviso de no afiliación con Microsoft, con la misma mecánica que los de Minecraft y Discord, y ninguna otra página DEBE mostrarlo. |
| RF-24 | Donde el sitio dice "cinco líneas" DEBE decir "seis líneas" (en inglés, "six"). |
| RF-25 | La página de Excel DEBE llevar una escena propia, con las reglas de RF-31. |

### C · Escenas, versión 2 (rebanada 4)

| # | Requisito |
|---|---|
| RF-30 | DEBEN existir seis escenas, una por línea, como componentes de servidor sin JavaScript, cada una con la pieza principal y las piezas flotantes de la tabla del brief ("Escenas (versión 2)"). |
| RF-31 | Cada escena DEBE tener proporción fija 16:11,5 en escritorio y escalar con su contenedor (`container-type: inline-size`; medidas en `cqw` y `em`), DEBE llevar `role="img"` con `aria-label` traducido y su interior oculto a lectores de pantalla, y sus palabras DEBEN estar traducidas y no ser texto del documento. |
| RF-32 | Las escenas NO DEBEN llevar nombres de clientes, cifras de resultados, arte oficial de Minecraft, ni la interfaz o el logo exactos de Discord o de Excel. |
| RF-33 | En celular cada escena DEBE mostrar la pieza principal y una sola pieza flotante, la que indica la tabla del brief. |
| RF-34 | Las piezas flotantes DEBEN tener un vaivén vertical de unos 5 px y las piezas DEBEN entrar al aparecer en pantalla (mejora con `animation-timeline: view()`). Dentro: cursor que parpadea, barras que suben, mensajes y líneas de consola en orden y cabezal de la línea de tiempo. |
| RF-35 | Toda página con escenas DEBE conservar un control visible que pausa el movimiento de todas las escenas de la página, sin JavaScript (WCAG 2.2.2). Con la pausa, cada escena queda en su composición completa. |

### D · Pantalla de línea y páginas de línea (rebanada 5)

| # | Requisito |
|---|---|
| RF-40 | DEBE existir un componente "pantalla de línea": ocupa al menos una pantalla (alto mínimo cercano a 100svh, con tope) con el fondo, el color de texto y el botón de su línea según la tabla del brief. |
| RF-41 | En escritorio DEBE ir en dos columnas (texto 0,9 y escena 1,1), con el texto a la izquierda en las líneas impares y a la derecha en las pares. En celular, texto arriba y escena debajo. |
| RF-42 | El lado del texto DEBE llevar, en orden: el marcador de línea (seis cuadros, relleno el de la línea) con la etiqueta "LÍNEA II · EXCEL", el título, una frase, las fichas, el botón de cotizar y el enlace de la línea. |
| RF-43 | La escena DEBE ir dentro de un marco de dos esquinas del corchete del logo (arriba a la izquierda y abajo a la derecha, 2 px). |
| RF-44 | En cada una de las seis páginas de línea la primera pantalla DEBE ser la pantalla de su línea, con su escena y con el `h1` que la página ya tiene. Debajo, las secciones de siempre con todo su texto, alternando fondos claros y oscuros. |
| RF-45 | El título de la pantalla de línea DEBE medir 76 px a 1440 px y 44 px a 390 px cuando es el título corto del inicio. El `h1` largo de una página de línea DEBE caber en su columna sin desbordarla y sin bajar de 32 px en escritorio. |

### E · Inicio (rebanada 6)

| # | Requisito |
|---|---|
| RF-50 | El inicio DEBE seguir las maquetas, con los textos exactos de la tabla del brief, en este orden: portada, seis pantallas de línea, "Qué podemos hacer por tu proyecto", "Cómo trabajamos", preguntas frecuentes y cierre. ("Trabajo reciente" entra en la rebanada 7, entre las líneas y los servicios.) |
| RF-51 | La portada DEBE llevar solo el `h1` en dos renglones (54 y 148 px a 1440; 24 y 60 px a 390) y el párrafo, centrados, sin etiqueta ni botones; abajo, "Desliza para explorar" que lleva a la primera pantalla de línea y, en escritorio, un índice de las seis líneas (número romano y nombre) que lleva a cada pantalla. |
| RF-52 | En el inicio el título de cada pantalla de línea DEBE ser un `h2`; su frase y sus fichas son las de la tabla del brief; las fichas enlazan a su subpágina cuando es pública y, si no, a la sección de servicios de la página de la línea. |
| RF-53 | "Qué podemos hacer por tu proyecto" DEBE ir en dos columnas: a la izquierda, fija al bajar, etiqueta, título, definición del estudio y enlace a Servicios; a la derecha, la lista numerada de ocho servicios, cada fila con enlace a su página o subpágina pública. La definición DEBE ser texto del documento. |
| RF-54 | "Cómo trabajamos" DEBE ir sobre Tinta con los cuatro pasos actuales, cada uno con un cuadro bronce y una línea que los une. |
| RF-55 | Las preguntas DEBEN ser las cuatro del brief, con sus respuestas actuales, en `<details>` a dos columnas, la primera abierta, y con enlace a la página completa. |
| RF-56 | El cierre DEBE ir en dos columnas: etiqueta, título ("tu proyecto." en bronce) y frase a la izquierda; frase, botón "Cotizar proyecto" y los tres canales en lista a la derecha. |
| RF-57 | La cabecera DEBE llevar: logo, Servicios (desplegable con las seis líneas), Nosotros, Contacto, ES / EN y el botón "Cotizar proyecto"; en celular, ES / EN y el botón del menú. El pie DEBE llevar logo, Servicios, Nosotros, Preguntas frecuentes, Privacidad, Términos, "Volver al inicio" y © del año. |
| RF-58 | El carrusel (componente, hoja de estilos y pruebas), sus pestañas, el título "Cinco líneas, un mismo criterio." y los botones de la primera pantalla DEBEN salir del inicio y del repositorio. |

### F · Casos y "Trabajo reciente" (rebanada 7)

| # | Requisito |
|---|---|
| RF-60 | DEBEN existir los seis casos de `contenido/casos.md`, con sus textos y el texto alternativo de cada imagen en los dos idiomas. Lo que el fundador no ha confirmado va como pendiente y NO se rellena: un caso muestra solo lo que tiene. |
| RF-61 | El caso de Excel DEBE llevar a la vista la nota de que las imágenes usan datos de prueba ficticios. |
| RF-62 | Las imágenes de los casos DEBEN pasar por el componente de imagen del proyecto, con ancho y alto declarados y carga diferida, respetar el tope de 2400 px y 800 KB, y ninguna DEBE estar en la primera pantalla del inicio. |
| RF-63 | `features.portfolio` DEBE quedar encendido: el portafolio y sus casos son públicos, entran al menú y al sitemap, y el filtro por línea incluye Excel. |
| RF-64 | El inicio DEBE mostrar "Trabajo reciente" con los seis casos en el orden del brief: Almario destacado a lo ancho, cuatro en dos columnas y las piezas para redes a lo ancho; cada tarjeta con imagen 16:10, etiqueta de línea, nombre, una frase y "Ver proyecto"; arriba a la derecha, "Ver todos los proyectos". |
| RF-65 | CUANDO una línea tiene al menos un caso, su página DEBE mostrar la sección "Trabajo de esta línea" con la misma tarjeta. |
| RF-66 | CON el portafolio encendido, el sitio NO DEBE poder abrirse a buscadores mientras una línea no tenga un caso publicado (hoy falta Video); cerrado, DEBE compilar y publicarse. |
| RF-67 | Lighthouse en celular medido sobre Railway con "Trabajo reciente" publicado DEBE dar 95 o más en el inicio; por debajo, la sección no queda publicada. |

### G · Subpáginas e índice de servicios (rebanada 8)

| # | Requisito |
|---|---|
| RF-70 | `features.serviceSubpages` DEBE quedar encendido: las seis subpáginas son públicas, entran al sitemap y quedan enlazadas desde su línea, el índice y el inicio. |
| RF-71 | Cada subpágina DEBE abrir con la pantalla de su línea (su color y su escena) y su propio `h1`; el resto, como la página de línea. Sus títulos y descripciones siguen provisionales. |
| RF-72 | El índice de servicios DEBE mostrar seis filas grandes, una por línea, cada una con su escena en pequeño, su frase, sus fichas y su botón. |

### H · Resto de páginas y buscadores (rebanada 9)

| # | Requisito |
|---|---|
| RF-80 | Nosotros, Contacto, preguntas frecuentes, portafolio, casos, guías, legales y 404 DEBEN heredar títulos, etiquetas, botones, pie y la entrada al bajar, sin escenas y sin cambiar su contenido ni su estructura. |
| RF-81 | CUANDO el sitio está abierto, `robots.txt` DEBE permitir todo y además nombrar y permitir a `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User` y `PerplexityBot`. MIENTRAS está cerrado DEBE seguir bloqueando todo. |
| RF-82 | NO se crea `llms.txt` ni marcado especial para IA. |
| RF-83 | La descripción del inicio DEBE mencionar también Excel, Minecraft y Discord; su título se conserva. |

## Decisiones (tomadas sin preguntar, según "Cómo decidir sin preguntar" del brief)

1. **El brief es la aprobación de esta spec.** Trae las decisiones del fundador y el encargo de ejecutarlo por
   rebanadas; no hay ronda de aprobación aparte.
2. **Con el portafolio encendido, "una pieza por línea" pasa a frenar solo la apertura (RF-66).** Hoy esa regla corta
   cualquier build (`assertPortfolioReady` en `next.config.ts`; spec 005, RF-7), abierto o cerrado, y Video no tiene
   pieza: con el código actual encender el flag rompería el despliegue. El brief describe el freno como "el sitio no
   podrá abrirse hasta tener una pieza por línea" y ordena encender el flag, así que la regla se mueve al freno de
   lanzamiento. Es el único cambio al freno; lo demás no se toca. **A confirmar por el fundador.**
3. **Entre la rebanada 3 y la 6 el inicio sigue con su carrusel y sus cinco líneas.** El carrusel está hecho para
   cinco escenas (duraciones, pestañas y pruebas) y sale en la rebanada 6: rehacerlo para seis sería trabajo que se
   tira. Excel aparece desde la rebanada 3 en todo lo demás (menús, índice, pie, cotizador, preguntas).
4. **La escena de Excel de la rebanada 3 es su pieza principal** (la hoja de inventario), dentro del marco 16:10
   que hoy tienen todas las escenas; las flotantes, la composición de celular y el marco nuevo llegan con las
   otras cinco en la rebanada 4.
5. **El título de las pantallas de línea del inicio no lleva punto** ("Desarrollo web", "Soluciones en Excel"): así
   está en la tabla de textos y en las maquetas. Los títulos de sección sí.
6. **Sobre la pantalla Bronce (Diseño) la parte acentuada del `h1` va en Tinta**, igual que el resto del título: no
   hay un tono de acento con contraste AA sobre Bronce (RF-6).
7. **El `h1` de las páginas de línea y de las subpáginas conserva sus cortes escritos** (`titleBeside`) y su tamaño
   sale del ancho de su columna, con tope en los 76 px del brief: los títulos largos ("Desarrollo web y software a la
   medida.") no caben a 76 px en la columna de texto.
8. **El control de pausa (RF-35) va junto a la primera escena de cada página**, como hoy en las páginas interiores.
   La maqueta no lo dibuja; es regla de accesibilidad.
9. **Los títulos pequeños en mayúsculas del sitio (filas de servicios, pasos, opciones) pasan también a caja normal**
   (RF-10): dos sistemas de título en el mismo sitio se verían como un error (mismo criterio de la decisión 24 de la
   spec 012).
10. **Las imágenes del paquete (`piezas/`) y el texto completo de Almario entran al repositorio con la rebanada 7**,
    no con esta spec: el repositorio es público y esas piezas se hacen visibles al publicar los casos.
11. **Los ítems 38, 41, 45 y 48 del backlog** eran condiciones para encender los flags. El brief los decide o los
    cubre: 38 (títulos provisionales de las subpáginas: el brief los acepta así), 45 (enlaces entre líneas y casos:
    RF-65), 48 (Lighthouse con imagen: RF-67). El 41 (la tabla de direcciones de las entradas viaja en todas las
    páginas) sigue abierto: se mide su peso en la rebanada 7 y se corrige solo si el documento del inicio no cabe.
12. **`verify-deploy` en verde, sin GitHub Actions.** Si GitHub no arranca los trabajos (la cuenta sigue con el aviso de
    facturación del 2026-11-17) o Railway no avisa del despliegue, no cuenta como fallo de la rebanada: se confirma
    que el commit desplegado es el subido y se corren desde este computador las comprobaciones del workflow corto
    contra producción (humo, Lighthouse de sus tres páginas y el subconjunto de navegador), como decidió el fundador
    en la tercera ronda de la spec 013. La corrida completa en GitHub sigue pendiente (backlog 81).
13. **La entrada al bajar de los bloques de texto es solo movimiento, sin fundido** (rebanada 2). Con fundido, un
    bloque que quedaba justo en el borde inferior de la pantalla se veía semitransparente, por debajo del contraste
    AA, con la página en reposo; cuál bloque era cambiaba con cada cambio de composición (tras los títulos nuevos:
    la página de preguntas y las dos legales en inglés). Era el "límite conocido" de la decisión 18 de la spec 012.
    Las piezas de las escenas sí funden: son dibujos, no texto.
14. **El botón con borde se conserva** para la acción secundaria donde ya existía (canales de Contacto, 404, cierre),
    con la tipografía nueva y sin flecha. El brief define el principal, el enlace de acción y las fichas; no retira
    el secundario.
15. **"Terminan en punto" aplica a los títulos de sección, no a los nombres** (una línea, un caso, un canal), ni a
    los títulos numerados de las páginas legales (el brief pide no tocarlas), ni a los encabezados que van en la
    tipografía de etiqueta. El único título de sección que no lo llevaba era "Cómo trabajamos." del inicio.
16. **La flecha del botón principal la dibuja la hoja de estilos**, no va escrita en cada botón: como icono en el
    documento viajaría dos veces por botón (decisión 20 de la spec 012). Los enlaces de acción sí llevan el icono,
    porque en las tarjetas su `::after` ya se usa para que toda la tarjeta sea el enlace.
17. **Fuentes de respaldo medidas de nuevo** (RF-18): una para los títulos (Archivo 108/500 mide 1,0926 veces Arial)
    y dos pesos más para el texto (500 y 600: 1,0138 y 1,0341). Sin ellas el par de botones bajo un título pasaba de
    una fila a dos al llegar la fuente (0,06 de salto en celular). **Límite conocido:** en celular los títulos de
    página parten donde el navegador decide, y un renglón que queda a menos de 1 % del ancho puede partir distinto
    con la fuente de respaldo: pasa en `/en/services/development` a 390 px (0,19 si la fuente llega tarde). Se
    resuelve en la rebanada 5, al escribir los cortes de celular de cada título junto con la pantalla de línea.
18. **Las escenas de la versión 2 se compilan desde una fuente** (rebanadas 3 y 4). Cada escena se escribe en
    `web/scenes/<línea>.<composición>.html` con sus estilos en línea y sus palabras adentro, tal como viene en la
    maqueta aprobada, y `web/scripts/build-scenes.mjs` la convierte en lo que el sitio usa: un esqueleto de etiquetas
    sin atributos (`scene-bodies.generated.ts`) y una hoja generada que encuentra cada caja por su lugar
    (`scenes.generated.css`), con las palabras dibujadas por idioma y el movimiento solo para quien no pidió
    movimiento reducido. Es la misma técnica de `scene.tsx` (decisiones 11 y 20 de la spec 012), hecha por un
    programa. Lo que se publica no lleva estilos en línea y los archivos generados no se editan a mano: una prueba
    falla si no son los que dan las fuentes. Por qué: las escenas nuevas tienen entre 75 y 177 cajas cada una; como
    esqueleto, las seis en sus dos composiciones suman unos 1.600 bytes al HTML del inicio (medido en la rebanada 6;
    la cifra de 1.664 que se anotó en la rebanada 4 no contaba la segunda copia, la de los datos de la página, que
    costaba otros 480 hasta la decisión 34), y escritas a mano serían
    unas 2.400 líneas de hoja de estilos que nadie podría comparar con la maqueta.
19. **El inglés de Excel dice "month-end closing"** donde el paquete decía "monthly closing": una prueba del sitio
    impide la palabra "monthly" en inglés (regla de no hablar de mensualidades) y se prefirió cambiar la palabra antes
    que aflojar la prueba. Es además el término contable usual.
20. **El inicio sigue con cinco líneas hasta la rebanada 6, también en "Lo que hacemos"** (precisa la decisión 3): con
    una tarjeta más, su documento pasaba el presupuesto de la primera ráfaga por 427 bytes. Excel sí está en los
    menús, el pie, el índice de servicios, el cotizador y la página de preguntas.
21. **La frase del índice de servicios nombra a Excel** ("Desarrollo, soluciones en Excel, diseño, video…"): enumera
    lo que hace el estudio y sin Excel quedaba incompleta. Es el único texto existente que se tocó además de
    "cinco" por "seis".
22. **En la rebanada 4 las escenas nuevas van en las páginas de línea, las subpáginas y el índice de servicios; el
    inicio conserva las suyas hasta la rebanada 6.** El inicio de hoy dibuja trece escenas (ocho en el carrusel y
    cinco en sus bloques): con los dibujos nuevos su documento pasaba de 13.526 a 18.245 bytes. Las escenas
    anteriores quedan aparte (`legacy-scene.tsx`, `scenes-legacy.css`, con su marco `scene1-frame`) y salen con el
    carrusel.
23. **Mientras no exista la pantalla de línea, una escena nueva va dentro de un marco 16:10 del color de su línea**
    (la tabla del brief), con el dibujo ajustado a su alto y siempre en su composición ancha. La composición de
    celular y el dibujo libre sobre el fondo de la pantalla llegan con la pantalla de línea (rebanada 5): los dibujos
    están hechos para el color de su línea, y sobre la primera pantalla en Tinta de hoy varios no se leían.
24. **Cada página enlaza una sola hoja para sus escenas**, generada: lo que todas comparten (`scenes.css`: el marco,
    los fotogramas clave, el control de pausa) y el dibujo de su línea, o los seis (`all.generated.css`) en el índice
    de servicios. Medido: al importar la parte común y los dibujos por separado, el empaquetador le daba un archivo
    propio a cada hoja compartida y el índice quedaba con nueve hojas enlazadas (cada una, una petición y tres
    menciones en el documento). Peso transferido: 4 KB en una página de línea, 17 KB en el índice de servicios.
25. **Las dos composiciones de una escena comparten un esqueleto.** La pieza flotante de celular es en las seis
    escenas una de las de escritorio, sin cambios: se escribe una vez y solo cambia de lugar. La pieza principal de
    celular es un dibujo propio en cinco de las seis.
26. **Dos caracteres de las maquetas se cambiaron** ("←" por "<" en el celular de la tienda, "×" por "x" en "Llaves
    x5"): solo los trae el segundo archivo de Archivo, y con ellos cada página con esa escena lo descargaba (74 KB).
    Una prueba lo vigila.
27. **Las dos tarjetas de presentación de la escena de Diseño se mecen**, como las piezas flotantes de las demás
    (lo pide el brief en "Escenas"); en la maqueta esa escena solo entraba. Así toda página con una escena tiene
    movimiento que su control puede pausar.
28. **La descripción de cada escena para lectores de pantalla es la de la maqueta de escritorio**, también en
    celular, donde el dibujo muestra una parte de lo que describe. El inglés es propio.
29. **El título de una página de línea tiene un solo tamaño y conserva sus renglones escritos en todo ancho, también
    en celular** (precisa la decisión 7 y cierra el límite de la 17). Su tamaño es el 10,2 % del ancho de su
    columna: el renglón escrito más ancho del sitio ("Custom ecommerce", 9,52 em medido en el navegador) ocupa ahí
    el 97 %, con la fuente de marca y con la de respaldo. Da 53 px a 1440 px y 36 px a 390 px. Los 44 px del brief en
    celular son para el título corto del inicio; un título largo a ese tamaño partía donde el navegador decidía y
    cambiaba de renglones al llegar la fuente (0,19 de salto; ahora 0,01).
30. **La pantalla de línea pasa a dos columnas desde 1024 px** (la maqueta solo define 1440 y 390). Entre 768 y
    1023 px va en una columna, con la escena en su composición ancha y 640 px de ancho como máximo.
31. **En la página de una línea, el enlace de su pantalla es "Ver servicios"** (baja a la sección de servicios de
    la página) y no "Ver línea", que ahí llevaría a la misma página; las fichas de tecnologías o formatos que la
    página ya tenía siguen bajo las dos columnas, con su rótulo.
32. **Colores de cada pantalla, tomados de la maqueta:** el marcador y el corchete van en Bronce sobre los fondos
    oscuros y sobre Piedra y `#E9E8E3`, y en Tinta sobre Niebla y Bronce. Sobre Niebla el Bronce oscuro alcanza
    4,4:1: sirve para la parte acentuada del título (texto grande, mínimo 3:1) y no para un enlace, que ahí va en
    Tinta, como en la maqueta. Sobre Bronce el texto secundario es el casi Tinta de la maqueta (`#2A2620`, 5,1:1).
    La etiqueta de la pantalla de Video va en Grafito, no en el gris de la maqueta (3,1:1 sobre Piedra).
33. **Las secciones de una página de línea alternan Piedra y Tinta contando desde el final**, para que la última
    sea siempre clara: después viene el cierre, que es Tinta. "Cómo trabajamos" lleva ahí su título completo con
    la etiqueta "Proceso", como en el inicio.
34. **El cuerpo del inicio es un componente de cliente** (`home-main.tsx`, rebanada 6), sin estado ni efectos. Por
    qué: Next escribe cada componente de servidor dos veces en el documento (el HTML y los datos con que el
    navegador rehace la página). Con el inicio nuevo entero como componentes de servidor el documento pesaba
    17.891 bytes en gzip, contra el tope de 13.560 de RF-8; como componente de cliente viaja una sola vez, como
    HTML, y sus textos llegan con su código, en un archivo aparte que no frena el primer pintado: 12.705 bytes.
    Sin JavaScript la página es la misma (el servidor la escribe entera; hay prueba). Consecuencias: (a) los
    textos del inicio y las descripciones de las escenas viven en `src/content` (`homeTexts`, `scenes.ts`) y no
    en los mensajes de la interfaz, que no llegan al navegador; (b) `Scene`, `MotionToggle` y `LineScreen` no leen
    mensajes; (c) el JavaScript del inicio lleva esos textos en los dos idiomas. Choca con la letra de dos reglas
    ("componentes de servidor por defecto" y "los componentes de cliente reciben sus textos como props") y
    cumple su razón: pasar los textos como props los habría vuelto a meter en el documento. Alternativa
    descartada: recortar texto o escenas del inicio hasta caber, que es cambiar lo que el brief pide mostrar.
    La cabecera, el pie y el cierre siguen en el servidor (unos 2.900 bytes de datos): son la reserva para
    "Trabajo reciente".
35. **La hoja de las seis escenas se enlaza desde el cuerpo, después de la primera pantalla** (inicio y
    `/servicios`; componente `ScenesSheet`). Son 17 KB que enlazados en la cabecera frenan el primer pintado de
    toda la página; desde el cuerpo solo frenan lo que viene después. El compilador de escenas la escribe sin
    comentarios ni espacios en `public/scenes/all.<hash>.css` (el nombre sale del contenido, así que se sirve con
    caché permanente) y deja en `boxes.generated.css`, dentro de la hoja de todas las páginas, el lugar de cada
    dibujo: su proporción en cada composición y `content-visibility: hidden` hasta que llega su hoja. Así nada
    se mueve cuando llega (hay prueba: cada escena y su bloque miden lo mismo con la hoja y sin ella, y con la hoja
    demorada 1,5 s la primera pantalla ya está pintada antes de que llegue). El aspecto del control
    de pausa pasó a la hoja de todas las páginas, para que nunca se vea sin vestir. Límite conocido: el
    Lighthouse simulado trata igual una hoja del cuerpo que una de la cabecera, así que su número no cambia
    (0,96 en local antes y después); la mejora es para el navegador real. Las páginas con una sola escena
    siguen importando la hoja de su línea (3 a 4 KB, y su escena está en la primera pantalla).
36. **Decisiones menores del inicio, la cabecera y el pie** (rebanada 6): (a) las flechas de "Desliza para
    explorar" y "Volver al inicio" se dibujan con CSS (la flecha de los botones, girada): "↓" y "↑" solo están en
    el archivo extendido de la fuente; (b) el ancla de cada pantalla de línea es el último tramo de la dirección
    de su línea en el idioma de la página (`#diseno`, `#design`), la misma de la página de preguntas; (c) una
    ficha lleva a su subpágina si es pública y, si no, a `<página de la línea>#servicios`; (d) la lista de
    canales del cierre se llama "¿Prefieres conversar primero?" para el lector de pantalla (la maqueta no la
    nombra) y un canal sin activar no lleva la flecha de enlace; (e) el cierre en dos columnas es el de todo el
    sitio (un solo cierre, decisión 8 de la spec 012), con sus variantes de siempre (orden de canales, franja de
    comunidad, correo escrito, nota de pendientes, enlace a preguntas); (f) el pie ya no lista las líneas (las
    lista Servicios, a un enlace) y conserva los avisos de marca de Excel, Minecraft y Discord en sus páginas;
    (g) los bloques del inicio no entran con movimiento al bajar: el movimiento lo llevan las escenas; (h) la
    portada mide una pantalla menos la cabecera, hasta 832 px, para que el índice de líneas quede a la vista.
37. **De los seis casos del brief se publican dos, los propios (Almario y el sistema de Excel); los cuatro
    reservados quedan escritos y sin publicar** (rebanada 7). Por qué: la prueba de humo exige la lista de nombres
    que el sitio nunca debe servir (`CONFIDENTIAL_TERMS`) en cuanto el portafolio tiene un caso reservado
    (spec 005), y `verify-deploy` la corre sin esa lista. Son los nombres de los dueños de esos trabajos: solo el
    fundador los conoce y no se versionan. Esa guarda no se convierte en aviso para pasar (se intentó y se
    descartó: es debilitar una comprobación de confidencialidad sin que el fundador lo haya decidido); se cumple
    cuando él entregue la lista. Además, de esos cuatro están en su lista de pendientes de quién son y si se pueden
    mostrar, y la página del portafolio dice "Cada proyecto aparece aquí con permiso del cliente". Quedan en
    `docs/handoff/ronda-5/casos-reservados/` con sus textos, sus datos pendientes, el guion que compone sus
    portadas y los pasos para publicarlos. El menú va ahí como "Menú para restaurante": un caso reservado no
    nombra a su cliente en el nombre, la dirección, los textos alternativos ni los archivos (spec 005), y si el
    restaurante se puede nombrar es una de las preguntas abiertas del brief. RF-60 y RF-64 quedan cumplidos en
    parte: dos casos de seis, con la sección y la tarjeta hechas para los seis.
    **Respuesta del fundador (2026-12-04):** (a) el menú es público y nombra a su cliente: vuelve a "Menú de La
    Gran Taquiza", con el id `menu-la-gran-taquiza` y los textos alternativos del paquete; **publicado**, tercera
    tarjeta de "Trabajo reciente". (b) Las piezas para redes son públicas, con el cliente nombrado y la
    autorización de la institución; el nombre llegó como plantilla sin llenar, así que el caso espera ese dato.
    (c) La plataforma de Minecraft y el sistema de Discord siguen reservados, con autorización del dueño; el
    secreto `CONFIDENTIAL_TERMS` que el mensaje daba por creado no existe en el repositorio (0 secretos), así que
    esperan a que exista. `verify-deploy.yml` ya se lo pasa a los dos pasos de `pnpm smoke`. Los tres que esperan
    están completos y probados en la rama local `feat/reserved-cases` (seis tarjetas: build, humo y navegador), y
    sus fuentes siguen en `docs/handoff/ronda-5/casos-reservados/`. RF-60 y RF-64: tres casos de seis.
    **Cierre (segunda respuesta del fundador, 2026-12-04):** (d) las piezas para redes son públicas con el cliente
    nombrado "Universidad Pontificia Bolivariana". (e) "Dracon" es el nombre del proyecto y se puede mostrar: los
    dos casos van como públicos, "Plataforma de tiendas de Dracon" y "Sistema de Discord de Dracon", con las
    capturas como están. No se nombra a ningún cliente y no hay nombre que proteger, así que no van como
    reservados ni necesitan `CONFIDENTIAL_TERMS`. (f) El fundador pidió esos dos casos "sin fila de cliente (o
    como Proyecto propio si el modelo exige una)". Se eligió lo primero y el modelo ganó un tipo de cliente,
    `{ kind: "project" }`: el caso va por el nombre de su proyecto y sus páginas no llevan línea de cliente. No
    se rotulan "Proyecto propio" porque se hicieron para alguien, y la página no dice lo contrario. (g) Las
    direcciones de esos dos casos se quedan como estaban (`/portafolio/plataforma-minecraft`,
    `/portafolio/sistema-discord`): dicen qué es el trabajo. (h) El portafolio queda sin casos reservados; la
    guarda de nombres y el paso del secreto en `verify-deploy.yml` se conservan para el primero que llegue.
    **Decisión cerrada: los seis casos del brief están publicados.** RF-60 y RF-64, cumplidos.
38. **Decisiones de la rebanada 7.** (a) El nombre de un caso va en los dos idiomas (`name` pasa a ser un par): un
    nombre que describe el trabajo se traduce; los nombres propios se repiten. (b) La tarjeta de un caso tiene su
    tipo (`CaseCard`) y las del inicio viven en `cases/cards.ts`: el inicio se dibuja en el navegador y con su
    código solo viaja ese archivo, no el registro de casos. (c) La portada de una tarjeta que muestra varias
    capturas es un solo archivo, compuesto como en la maqueta (dos capturas montadas, o las páginas en fila), para
    que cada tarjeta sea una imagen en el documento. (d) Las portadas del inicio piden su archivo por densidad de
    pantalla ("1x, 2x", `FixedImage`) y no por ancho: dos direcciones en el documento en lugar de diez; la regla
    de imágenes de la prueba de humo acepta esa forma sin `sizes`. (e) La portada en el índice del portafolio pasa
    a 16:10 cuando es una imagen, y las piezas de un caso se muestran enteras dentro de su caja de 4:3. (f) El
    cierre del inicio lo dibuja el mismo componente de cliente que el resto de la página, con una copia de sus
    textos vigilada por prueba: son 358 bytes menos de documento. (g) "Una pieza por línea" deja de frenar el
    build y frena el lanzamiento, nombrando cada línea sin caso (hoy Video y Discord). (h) La prueba de humo busca los términos confidenciales también en los guiones
    de las páginas, porque el inicio lleva sus textos ahí.
39. **Decisiones de la rebanada 8.** (a) La subpágina toma de la página de línea todo el sistema: su primera
    pantalla es la pantalla de la línea con el enlace "Otros canales" como segunda acción, y "Cómo trabajamos."
    lleva el título y la etiqueta del inicio con los pasos propios del servicio. (b) El índice de servicios va en
    filas sobre Tinta, con la escena enmarcada a la izquierda (36 % de la fila en escritorio, encima en celular);
    las fichas son las del inicio, para que el visitante vea los mismos servicios en los dos sitios. (c) La frase
    de cada fila es la corta de la línea, la de todo el sitio, no la del inicio.
40. **Decisiones de la rebanada 10, tras las revisiones del lote.** (a) En el inicio, el botón de una línea de
    comunidad ("Cotizar por Discord") lleva a donde lleva la página de su línea: a Discord cuando exista la
    invitación y, hasta entonces, a los canales del cierre de la misma página; antes llevaba al cotizador de
    WhatsApp, que no es lo que el botón dice. RF-52 queda así para Minecraft y Discord; las otras cuatro líneas
    siguen yendo al cotizador con su línea elegida. (b) "Cómo trabajamos" en celular es una línea de tiempo
    vertical, como en la maqueta de 390 px (el cuadro y la línea a la izquierda, el texto al lado), y de 1024 px en
    adelante las cuatro columnas con el cuadro y la línea encima. (c) La guarda de términos confidenciales de la
    prueba de humo lee también las hojas de estilo, donde viven las palabras de las escenas.
41. **Sitio para las seis tarjetas en el documento del inicio** (2026-12-04, al publicar los casos que faltaban).
    Con seis tarjetas el documento pesaba 14.124 bytes en gzip, 564 más que el tope de 13.560. No se recortó
    contenido: se quitó lo que viajaba en todas las páginas sin que nadie lo viera. (a) `app/not-found.tsx` que no
    dibuja nada: sin ese archivo Next manda en cada página su propia pantalla 404, con estilos en línea, y este
    sitio nunca la muestra (una dirección desconocida recibe `global-not-found.tsx`, y ninguna página llama a
    `notFound()`); 413 bytes. (b) Los dos menús arman las seis líneas en el navegador con los textos de
    `src/content` (la misma regla de la decisión 34) y del servidor solo reciben qué subpáginas son públicas: los
    flags de `site.config.ts` no viajan al navegador; 278 bytes. (c) Los mapas por idioma y slug de los casos
    (direcciones para ES / EN y avisos del pie) llegan a cada página solo con las entradas de su idioma, que son
    las únicas que consulta. Con los tres recortes, 13.382 bytes con seis tarjetas. (d) La altura que "Trabajo
    reciente" reserva antes de dibujarse sigue al número de tarjetas (`BAND_SIZE` en `home-work.tsx`): con la de
    dos tarjetas, las últimas quedaban sobre la banda siguiente y axe las leía ahí; un número de tarjetas sin
    medir detiene el build.
42. **Nueve casos: salen Kardenum y Kaelion, y las piezas para redes son cuatro casos** (decisión del fundador,
    2026-12-04; manda sobre "los seis casos" de RF-60 y RF-64 y sobre la línea de `contenido/casos.md` que
    conservaba Kardenum y Kaelion). (a) Kardenum y Kaelion dejan el portafolio, con sus datos pendientes. (b) El
    caso "Piezas para redes y campañas" desaparece y cada pieza es un caso, porque fueron trabajos distintos:
    Feria de pensiones, Día Mundial del Agua, Jornada de vacunación y Concurso de debate; públicos, de Diseño, con
    el cliente nombrado "Universidad Pontificia Bolivariana", una sola pieza y la etiqueta "Diseño · Pieza para
    redes". Su portada es la pieza centrada sobre el fondo oscuro de la tarjeta, en 16:10. Año, reto y resultado
    quedan pendientes; "qué hicimos" también, porque nadie lo ha escrito. (c) "Trabajo reciente" sigue con seis
    tarjetas (Almario, Excel, plataforma de Dracon, menú, sistema de Discord de Dracon y Día Mundial del Agua),
    por el tope de peso del inicio; el portafolio lista los nueve en ese orden, con las otras tres piezas al
    final, y "Trabajo de esta línea" de Diseño muestra los suyos. (d) Decisiones propias: las direcciones en
    inglés (`pension-fair`, `world-water-day`, `vaccination-day`, `debate-contest`); el texto de la tarjeta del
    índice conserva "trabajo previo del equipo", que es el rótulo que el paquete les dio y nadie retiró; solo la
    tarjeta del Día Mundial del Agua viaja con el código del inicio.

## Fuera de alcance

- Abrir el sitio a buscadores, variables de Railway, `features.guides`, `llms.txt`.
- Lo que el fundador tiene pendiente (brief, "Pendiente del fundador"): rótulos y dueños de la plataforma de Minecraft y
  del sistema de Discord, archivos sin marca de agua, piezas de Video, validación de palabras clave de Excel y la
  revisión legal del aviso sobre Microsoft.
- La rebanada de menos JavaScript en la cabecera (backlog 80).
- Mejora opcional del brief: el fondo que cambia de un color al siguiente al bajar. Solo si sobra presupuesto.

## Plan (una rebanada a la vez: clon limpio en verde → push → `verify-deploy` en verde)

| # | Rebanada | RF | Hecho cuando |
|---|---|---|---|
| 1 | Spec de la ronda, plan y bitácora | — | Commit de documentos en `main` (un push sin `web/**` no despliega) |
| 2 | Títulos, etiquetas, botones y enlaces en todo el sitio | RF-10 a RF-18 | Puerta completa; `titles.spec.ts`, `type-scale.test.ts` y `fonts.spec.ts` al sistema nuevo |
| 3 | Línea Excel y renumeración | RF-20 a RF-25 | Puerta completa; humo con la página nueva en sitemap y hreflang |
| 4 | Las seis escenas, versión 2 | RF-30 a RF-35 | Puerta completa; `scenes.spec.ts` y `motion-rules.test.ts`; capturas junto a la maqueta |
| 5 | Pantalla de línea y las seis páginas de línea | RF-40 a RF-45 | Puerta completa; `titles.spec.ts` y `lines.spec.ts` |
| 6 | Inicio completo, sin "Trabajo reciente"; retiro del carrusel | RF-50 a RF-58 | Puerta completa; `home.spec.ts`; documento del inicio dentro del presupuesto |
| 7 | Casos, `features.portfolio` y "Trabajo reciente" | RF-60 a RF-67 | Puerta completa; Lighthouse en Railway del inicio y de un caso |
| 8 | Subpáginas con el sistema, `features.serviceSubpages` e índice de servicios | RF-70 a RF-72 | Puerta completa; `subpages.spec.ts` |
| 9 | Resto de páginas y `robots.ts` | RF-80 a RF-83 | Puerta completa; humo del build abierto para `robots.txt` |
| 10 | Revisiones del lote: código, seguridad, navegador, SEO técnico y diseño contra las maquetas | — | Crítico y Alto aplicados; lo demás al backlog; informe final |

**Puerta completa** = en un clon limpio del commit: `pnpm build` (lint, tipos, unitarias y build), `pnpm start` +
`pnpm smoke`, y `pnpm test:e2e` a 1280 y 390 px. Después del push: el commit desplegado en Railway es el subido y
`verify-deploy` corto en verde (o su equivalente local, decisión 12).

Si una rebanada no pasa `verify-deploy` tras dos intentos de arreglo: `git revert`, se documenta y se sigue con la
siguiente que no dependa de ella. Dependencias: 5 necesita 4; 6 necesita 5; 7 necesita 6; 8 necesita 5.

## Validación

| RF | Prueba |
|---|---|
| RF-1 | `web/src/lib/no-inline-styles` (prueba de código fuente) · `pnpm smoke` · `web/e2e/security.spec.ts` |
| RF-2, RF-34 | `web/src/lib/motion-rules.test.ts` |
| RF-3, RF-35 | `web/e2e/scenes.spec.ts` (movimiento reducido y pausa) |
| RF-4 | `web/src/content/content.test.ts` · prueba de claves de `messages/` |
| RF-5, RF-6 | `web/e2e/accessibility.spec.ts` (axe en cada página, 1280 y 390 px) |
| RF-7, RF-67 | Lighthouse CI (`verify-deploy` o su equivalente local) · medición en Railway de la rebanada 7 |
| RF-8 | `pnpm smoke` (bytes del documento del inicio) |
| RF-10 a RF-17 | `web/src/lib/type-scale.test.ts` · `web/e2e/titles.spec.ts` · `web/e2e/navigation.spec.ts` |
| RF-18 | `web/e2e/fonts.spec.ts` |
| RF-20 a RF-25 | `web/src/content/content.test.ts` · `web/src/routes.test.ts` · `web/src/lib/notices.test.ts` · `web/src/lib/quote.test.ts` · `web/src/content/faq.test.ts` · `pnpm smoke` · `web/e2e/notices.spec.ts` |
| RF-30 a RF-33 | `web/e2e/scenes.spec.ts` · `pnpm smoke` (las escenas en el HTML) |
| RF-40 a RF-45 | `web/e2e/lines.spec.ts` · `web/e2e/titles.spec.ts` |
| RF-50 a RF-58 | `web/e2e/home.spec.ts` · `web/e2e/navigation.spec.ts` · `web/e2e/faq.spec.ts` |
| RF-60 a RF-66 | `web/src/lib/portfolio.test.ts` · `web/src/lib/launch.test.ts` · `web/src/lib/case-images.test.ts` · `web/e2e/portfolio.spec.ts` · `web/e2e/home.spec.ts` |
| RF-70 a RF-72 | `web/e2e/subpages.spec.ts` · `web/e2e/lines.spec.ts` · `web/src/routes.test.ts` |
| RF-80 | `web/e2e/accessibility.spec.ts` · capturas de la revisión de diseño |
| RF-81 a RF-83 | `web/src/lib/indexing.test.ts` (o la prueba de `robots.ts`) · `web/src/lib/seo/seo.test.ts` |

Los nombres de archivo de las pruebas son los previstos; la bitácora deja los definitivos con su salida.
