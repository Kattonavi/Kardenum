# Brief · Ronda 5: el sitio en formato landing

3 de diciembre de 2026. Para Claude Code. Trabajo pensado para una sesión larga sin supervisión: lee todo antes de empezar.

## Qué es

El fundador aprobó una dirección nueva para el inicio y pidió llevarla a todo el sitio, subpáginas incluidas. El sitio pasa a leerse como una landing: una idea por pantalla, mucho más visual y directo. La marca no cambia (logo, bronce, paleta, Archivo y JetBrains Mono). Cambian la composición, el tamaño y el estilo de los títulos, las escenas y el inicio completo. Además entra una línea de servicio nueva, **Excel**, y por primera vez hay piezas reales para mostrar.

Este brief manda sobre `docs/handoff/fase-2/` donde se contradigan (carrusel, cinco líneas, preguntas fuera del inicio, títulos en mayúsculas).

**No se toca:** rutas existentes, idiomas, canonical y hreflang, cabeceras de seguridad y CSP, freno de lanzamiento, workflow `verify-deploy`, cotizador (salvo la línea nueva), páginas legales, ni los textos que no estén listados aquí. El sitio sigue cerrado a buscadores.

## Qué hay en este paquete

- `maquetas/inicio-escritorio.html` y `maquetas/inicio-celular.html`: el inicio aprobado, a 1440 y 390 px. Cargan sus imágenes desde `piezas/`.
- `contenido/linea-excel.ts`: el contenido completo de la página de la línea Excel, en los dos idiomas, con las claves de `LinePageContent`.
- `contenido/casos.md`: los seis casos con piezas reales, sus textos y el texto alternativo de cada imagen.
- `contenido/almario-texto.md`: el texto completo del caso Almario, en los dos idiomas, escrito por el fundador.
- `contenido/descripcion-sistema-excel.md`: la descripción original del sistema de Excel, escrita por el fundador.
- `piezas/`: las imágenes de los casos, ya en tamaño web.

**Las maquetas son la referencia visual, no código para copiar.** Están hechas con estilos en línea y la CSP del sitio los bloquea. Todo va con clases y CSS del proyecto.

## Reglas técnicas (no negociables)

Siguen las siete de la fase 2: CSP estricta sin `style` en línea, animación solo con CSS sobre `transform` y `opacity`, `prefers-reduced-motion`, presupuesto (Lighthouse 95 o más en las cuatro categorías, CLS hasta 0,1, LCP hasta 2,5 s, INP hasta 200 ms, en celular), accesibilidad AA con un solo H1 y objetivos de 44 px, sin dependencias nuevas y los dos idiomas a la par. Se agregan:

8. **Las imágenes de los casos** pasan por el componente de imagen del proyecto, con ancho y alto declarados y carga diferida. Ninguna va en la primera pantalla. Hay que medir Lighthouse en Railway con la sección "Trabajo reciente" visible y no dejarla publicada por debajo de 95.
9. **Bronce como fondo de una pantalla completa** (línea de Diseño): el texto encima va en Tinta, nunca en Piedra. Sobre los fondos claros el texto de acento sigue siendo `#7A5C14`.
10. **Las animaciones de la maqueta que mueven `left`** (cabezal de la línea de tiempo) van con `transform` en el código.

## Decisiones del fundador (3 de diciembre)

1. La dirección del inicio es la de las maquetas de este paquete. El carrusel sale del inicio.
2. Las líneas pasan de cinco a **seis**. Entra **Excel**, de segunda. El orden y los números quedan: I Desarrollo, II Excel, III Diseño, IV Video y animación, V Minecraft, VI Discord.
3. Los proyectos reales se muestran en el inicio, en "Trabajo reciente".
4. El rediseño se aplica a todas las páginas, subpáginas incluidas.

Por las decisiones 3 y 4, en esta ronda **sí se encienden dos flags**: `features.portfolio` y `features.serviceSubpages`. `features.guides` sigue apagado. `SITE_INDEXABLE` no se toca. El freno de lanzamiento sigue igual: con el portafolio encendido, el sitio no podrá abrirse hasta tener una pieza por línea (hoy falta Video).

## El sistema nuevo

### Títulos

- H1 y H2 pasan a caja normal, sin mayúsculas forzadas: Archivo, ancho 108, peso 500, interletrado −0,03 em, interlineado entre 0,95 y 1,05.
- Tamaños de referencia en escritorio: H1 de la portada 54 px la primera línea y 148 px la segunda; H2 de pantalla de línea 76 px; H2 de sección 56 px; H3 de tarjeta entre 26 y 38 px. En celular: 24 y 60, 44, 36 y 24.
- Los títulos terminan en punto, como en las maquetas.
- El nombre "KARDENUM" del logo y las etiquetas no cambian: el logo sigue en ancho 125 y peso 600.
- Esto aplica a **todo el sitio**, no solo al inicio. Ajusta `titles.spec.ts` y lo que dependa de las mayúsculas.

### Etiquetas

JetBrains Mono, 12 px, mayúsculas, interletrado 0,14 em, precedidas por un cuadro de 8 px (el cuadro del logo). Sobre fondo claro el texto va en Grafito.

### Botones y enlaces

- Botón principal: fondo bronce, texto Tinta, Archivo peso 600 a 15 px en caja normal, alto mínimo 50 px, sin esquinas redondeadas, con una flecha diagonal a la derecha. Sobre fondo bronce o Niebla el botón va en Tinta con texto Piedra.
- Enlace de acción ("Ver desarrollo", "Ver proyecto"): texto con subrayado de 1 px y la misma flecha, alto mínimo 44 px.
- Fichas (chips): borde de 1 px, alto 44 px, 14 px. Son enlaces cuando su destino existe.

### Pantalla de línea (componente nuevo)

Es la pieza central del sistema. Se usa en el inicio (seis veces) y como primera pantalla de cada página de línea y de cada subpágina.

- Ocupa al menos una pantalla (`min-height` cercano a 100svh, con tope) y tiene un color de fondo propio por línea:

| Línea | Fondo | Texto | Botón |
|---|---|---|---|
| Desarrollo | Tinta `#111110` | Piedra | Bronce |
| Excel | Niebla `#D9D8D2` | Tinta | Tinta |
| Diseño | Bronce `#B8923A` | Tinta | Tinta |
| Video y animación | Piedra `#F4F4F1` | Tinta | Bronce |
| Minecraft | `#1C1B19` | Piedra | Bronce |
| Discord | `#E9E8E3` | Tinta | Bronce |

- Dos columnas en escritorio (texto 0,9 y escena 1,1), alternando el lado en cada línea: en las impares el texto va a la izquierda. En celular, texto arriba y escena debajo.
- Contenido del lado del texto, en este orden: marcador de línea (seis cuadritos, relleno el de la línea actual) con la etiqueta "LÍNEA II · EXCEL"; el título; una frase; las fichas; el botón "Cotizar" y el enlace "Ver línea".
- La escena va dentro de un marco hecho con dos esquinas del corchete del logo (arriba a la izquierda y abajo a la derecha, 2 px).
- En el inicio el título es un H2. En la página de línea y en la subpágina es el H1 de la página, con el texto que ya tiene esa página.
- Mejora opcional, solo si no cuesta presupuesto: en el inicio, que el fondo cambie de un color al siguiente al bajar, con CSS. Sin ella las pantallas simplemente se suceden, y así está bien.

### Escenas (versión 2)

Las cinco escenas actuales se rehacen con más detalle y se agrega la de Excel. Siguen las mismas reglas de construcción de la fase 2: `container-type: inline-size`, medidas en `cqw` y `em`, `role="img"` con `aria-label` traducido, textos interiores traducidos, sin nombres de clientes ni cifras de resultados, sin arte oficial de Minecraft y sin la interfaz ni el logo exactos de Discord o de Excel. Proporción 16:11,5 en escritorio.

Se mantiene la técnica de `scene.tsx` (spec 012, decisiones 11 y 20): el interior de cada escena es una pieza fija de HTML y sus palabras las dibuja la hoja de estilos según el idioma, no van en el documento. Las escenas nuevas tienen más piezas y más texto, así que el peso importa más que antes: el inicio muestra seis escenas (ya no trece) y su documento debe seguir cabiendo en el primer envío. Si una escena no cabe en el presupuesto, se simplifica la escena, no la regla.

Cada escena tiene una pieza principal y dos o tres piezas flotantes que se le montan encima, con sombra. En celular se queda la principal y una secundaria.

| Línea | Pieza principal | Piezas flotantes | En celular |
|---|---|---|---|
| Desarrollo | Navegador con una tienda: menú, banner "Hecho para tu casa.", rejilla de productos con nombre, precio y botón | Celular con el detalle de un producto; tarjeta de código `productos.ts` | Navegador y código |
| Excel | Hoja de inventario: barra de fórmula, encabezados, nueve productos con entradas, salidas, existencia y estado (OK / Pedir), pestañas | Tarjeta "Cierre del día" con barras; tarjeta de fórmulas; tarjeta "Cierre guardado" con botón | Hoja y fórmulas |
| Diseño | Tablero en rejilla: logo con área de respeto, tipografía, paleta con códigos | Pieza para redes, diapositiva de presentación y dos tarjetas de presentación giradas | Sin la diapositiva |
| Video y animación | Editor: capas, visor 16:9 con título y tercio inferior, línea de tiempo con tres pistas y onda de audio | Versión vertical 9:16; versión cuadrada 1:1 | Editor y vertical |
| Minecraft | Panel: menú lateral, tres indicadores y consola con registro | Tienda del servidor con tres paquetes; tarjeta de código `Bienvenida.java` | Panel y código |
| Discord | Ventana de chat: servidores, canales y un bot que abre un ticket en tres mensajes | Tarjeta de roles y permisos; registro de seguridad | Chat y seguridad |

Movimiento: cada pieza entra al aparecer en pantalla (`animation-timeline: view()`, como mejora) y las flotantes tienen un vaivén vertical de unos 5 px. Dentro: cursor que parpadea, barras que suben, mensajes y líneas de consola que aparecen en orden, cabezal de la línea de tiempo. Los textos y precios de ejemplo de las maquetas se pueden usar tal cual.

## El inicio, sección por sección

Sigue las maquetas. Textos exactos en la tabla del final.

1. **Cabecera:** logo; Servicios (desplegable, ahora con seis líneas), Nosotros, Contacto, ES / EN y el botón "Cotizar proyecto". En celular, ES / EN y el botón del menú. "Contacto" es nuevo en la barra; "Portafolio" entra al menú porque el flag queda encendido.
2. **Portada:** solo el H1 en dos líneas y el párrafo, centrados. Sin etiqueta, sin botones y sin carrusel. Abajo, "Desliza para explorar ↓" enlaza a la primera pantalla de línea. En escritorio, al pie de la portada va un índice con las seis líneas (número romano en bronce y nombre) que enlaza a cada pantalla.
3. **Seis pantallas de línea**, en orden.
4. **Trabajo reciente:** los seis casos de `contenido/casos.md`. Almario va primero, destacado a lo ancho (imagen a la izquierda, texto a la derecha); siguen cuatro en dos columnas (Excel, plataforma, menú y Discord); cierra piezas para redes, a lo ancho y con el texto a la izquierda. Cada tarjeta: imagen 16:10, etiqueta de línea, nombre, una frase y "Ver proyecto". Composición de la imagen: una sola imagen a sangre (Almario), dos capturas montadas (plataforma, Excel, Discord), las cinco páginas en fila y escalonadas (menú) o las cuatro piezas en fila y escalonadas (redes). Arriba a la derecha, "Ver todos los proyectos".
5. **Qué podemos hacer por tu proyecto:** dos columnas. A la izquierda, fija al bajar, la etiqueta, el título, la definición del estudio y el enlace a Servicios. A la derecha, la lista numerada de ocho servicios; cada fila enlaza a su página o subpágina.
6. **Cómo trabajamos:** sobre Tinta. Los cuatro pasos de siempre, cada uno con un cuadro bronce y una línea que los une.
7. **Preguntas frecuentes:** cuatro de las aprobadas, en `<details>`, a dos columnas, la primera abierta. Enlace a la página completa. Las preguntas son: "No tengo claro qué necesito. ¿Me pueden ayudar?", "Ya tengo un sitio web. ¿Lo pueden mejorar?", "¿Qué es un software a la medida?" y "¿Qué cubre la garantía?", con sus respuestas actuales.
8. **Cierre:** dos columnas. Izquierda: etiqueta, título y frase. Derecha: frase, botón "Cotizar proyecto" y los tres canales en lista.
9. **Pie:** logo, Servicios, Nosotros, Preguntas frecuentes, Privacidad, Términos, "Volver al inicio ↑" y © 2026 Kardenum.

Sale del inicio: el carrusel (componente, CSS y pruebas), sus pestañas, el título "Cinco líneas, un mismo criterio." y los botones de la primera pantalla.

## Trabajo reciente y casos

- Crea los seis casos y copia sus imágenes desde `piezas/` al lugar donde el proyecto guarda las de los casos. Respeta el tope de 2400 px y 800 KB.
- `ServiceLineId` gana `"excel"`, así que el filtro del portafolio y las etiquetas lo incluyen.
- Un caso con `pending` en reto o resultado muestra solo lo que tiene; no se rellena.
- El caso de Excel lleva la nota de que las imágenes usan datos de prueba.
- La página de caso y la del portafolio toman los títulos y botones nuevos. Su estructura no cambia.

## El resto de las páginas

No hay maqueta para cada una. Aplica el sistema con estas reglas, sin cambiar su contenido:

- **Páginas de línea (seis):** la primera pantalla es la pantalla de línea, con su color, su escena y el H1 actual de la página. Debajo, las secciones de siempre con los títulos y botones nuevos, alternando fondos claros y oscuros para que cada sección se lea como una pantalla. **Todo el texto se conserva.** Si la línea tiene un caso, se muestra en una sección "Trabajo de esta línea" con la misma tarjeta del inicio.
- **Subpáginas (seis, ahora visibles):** misma primera pantalla, con el color y la escena de su línea y su propio H1. El resto, igual que la página de línea. Sus títulos y descripciones siguen siendo provisionales.
- **Índice de servicios:** seis filas grandes, una por línea, cada una con su escena en pequeño, su frase, sus fichas y su botón.
- **Nosotros, Contacto, preguntas frecuentes, portafolio, casos, guías, legales y 404:** heredan títulos, etiquetas, botones, pie y la entrada al bajar. Sin escenas.

## La línea Excel

- Página nueva `/servicios/excel` y `/en/services/excel`, con el contenido de `contenido/linea-excel.ts`. Se registra como cualquier página nueva (`routes.ts`, `pages.ts`, `buildPageMetadata`), así entra al sitemap, al hreflang, a las imágenes OG y a la prueba de humo.
- Entra de segunda en `service-lines.ts`. **Los números romanos de las demás cambian** (Diseño III, Video IV, Minecraft V, Discord VI): actualiza las etiquetas de las imágenes OG y cualquier prueba que los compare.
- Toca además: desplegable de Servicios, menú de celular, índice de servicios, pie, cotizador (tipos de proyecto al final de `linea-excel.ts`), grupo propio en la página de preguntas frecuentes y datos estructurados `Service`.
- Aviso de no afiliación con Microsoft en las páginas de Excel, con la misma mecánica que el de Minecraft y el de Discord. El texto está al final de `linea-excel.ts`.
- No tiene subpáginas. Sus fichas en el inicio enlazan a la sección de servicios de su página.
- Donde el sitio diga "cinco líneas", pasa a "seis líneas".

## SEO y buscadores con IA

- Cada pantalla de línea del inicio es un H2 con la búsqueda de esa línea, y sus fichas enlazan a las subpáginas: es el enlazado interno principal.
- La definición del estudio (sección 5) y las preguntas en `<details>` son texto real en el HTML.
- `robots.ts`, **solo para cuando el sitio esté abierto**: además de permitir todo, nombra y permite a los rastreadores de búsqueda de IA (`OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`). Con el sitio cerrado sigue bloqueando todo, como hoy.
- No se crea `llms.txt` ni marcado especial para IA.
- Título y descripción del inicio, provisionales: "Kardenum — estudio de desarrollo, diseño y video" se conserva; la descripción menciona también Excel, Minecraft y Discord.

## Orden de trabajo

Una rebanada a la vez. Cada una termina con puerta de clon limpio, push y `verify-deploy` en verde antes de empezar la siguiente.

1. Spec de la ronda (`docs/specs/014-…`) y plan.
2. Títulos, etiquetas, botones y enlaces nuevos en todo el sitio.
3. Línea Excel: tipos, registro, página, menú, pie, cotizador, preguntas, aviso y OG. Renumeración de las demás.
4. Las seis escenas, versión 2, con sus pruebas.
5. Pantalla de línea como componente, y las seis páginas de línea con ella.
6. El inicio completo, sin "Trabajo reciente". Retiro del carrusel.
7. Casos nuevos, `features.portfolio` encendido y "Trabajo reciente" en el inicio y en las páginas de línea. Medición de Lighthouse.
8. Subpáginas con el sistema y `features.serviceSubpages` encendido. Índice de servicios.
9. Resto de páginas y `robots.ts`.
10. Revisiones del lote: código, seguridad, navegador, SEO técnico y diseño contra las maquetas. Aplica lo Crítico y lo Alto.

## Cómo decidir sin preguntar

- Si algo no está definido, elige la opción más cercana a la maqueta y a estas reglas, y anótala en el informe como decisión tuya.
- Si la maqueta y una regla técnica chocan, gana la regla técnica.
- Si una rebanada no pasa `verify-deploy` después de dos intentos de arreglo, revierte esa rebanada, déjala documentada y sigue con la siguiente que no dependa de ella.
- No abras el sitio a buscadores ni cambies variables de Railway. Los únicos flags que se encienden son los dos de este brief.
- Todo lo que no entre queda en `docs/BACKLOG.md` con su razón.

## Pendiente del fundador (no bloquea)

1. De quién son la plataforma de Minecraft y el sistema de Discord, cómo se llaman y cómo se rotulan.
2. Si el menú se muestra con el nombre del restaurante, y el archivo sin marca de agua.
3. De quién son las piezas para redes, si la institución autorizó mostrarlas, y los archivos limpios.
4. Piezas para Video. Sin ellas el sitio no puede abrirse con el portafolio encendido.
5. Confirmar el nombre de la línea ("Excel") y validar sus palabras clave.
6. Que el abogado revise el aviso sobre Microsoft.
7. Las imágenes de promoción del sistema de Excel usan un ícono "K" verde que no es el logo aprobado. En el sitio solo se usan los recortes de las hojas, sin ese ícono.

## Informe final

Al terminar, deja un resumen corto con: qué rebanadas quedaron en producción, la evidencia (pruebas, Lighthouse por página, corridas de `verify-deploy`), las decisiones que tomaste por tu cuenta, lo que quedó en el backlog y qué páginas conviene revisar a ojo.

## Textos nuevos del inicio

Los párrafos de cada línea reemplazan, solo en el inicio, a la frase corta de `service-lines.ts`.

| Dónde | Español | Inglés |
|---|---|---|
| Cabecera | Contacto | Contact |
| Portada, enlace | Desliza para explorar | Scroll to explore |
| Etiqueta de línea | LÍNEA I · DESARROLLO | LINE I · DEVELOPMENT |
| I, título | Desarrollo web | Web development |
| I, frase | Sitios web, tiendas online, aplicaciones web y software a la medida. El código fuente siempre es tuyo. | Websites, online stores, web apps and custom software. The source code is always yours. |
| I, fichas | Sitios web · Tiendas online · Aplicaciones web · Software a la medida | Websites · Online stores · Web apps · Custom software |
| II, título | Soluciones en Excel | Excel solutions |
| II, frase | Mejoramos el Excel que ya usas o armamos uno a la medida: inventario diario, cierre de mes, conciliación y auditoría. Funciona en el Excel que ya tienes, sin instalar nada. | We improve the Excel you already use or build one around you: daily inventory, monthly closing, reconciliation and audits. It works in the Excel you already have, with nothing to install. |
| II, fichas | Inventario y cierre diario · Cierre de mes · Conciliación de pagos · Auditoría de inventario | Inventory and daily closing · Monthly closing · Payment reconciliation · Inventory audit |
| III, título | Diseño de marca | Brand design |
| III, frase | Identidad visual, piezas para redes, presentaciones y catálogos, con archivos editables. | Brand identity, social media pieces, presentations and catalogs, with editable files. |
| III, fichas | Identidad visual · Piezas para redes · Presentaciones · Catálogos | Brand identity · Social media pieces · Presentations · Catalogs |
| IV, título | Video y animación | Video and animation |
| IV, frase | Edición de video, motion graphics y animación 2D, en el formato de cada red. | Video editing, motion graphics and 2D animation, in each platform's format. |
| IV, fichas | Edición de video · Motion graphics · Animación 2D | Video editing · Motion graphics · 2D animation |
| V, título | Servidores de Minecraft | Minecraft servers |
| V, frase | Plugins a la medida, configuración de servidores y networks, launchers y tiendas Tebex. | Custom plugins, server and network setup, launchers and Tebex stores. |
| V, fichas | Plugins · Servidores y networks · Tiendas Tebex · Launchers | Plugins · Servers and networks · Tebex stores · Launchers |
| VI, título | Bots de Discord | Discord bots |
| VI, frase | Bots a la medida, configuración de servidores, sistemas de tickets y seguridad. | Custom bots, server setup, ticket systems and security. |
| VI, fichas | Bots a la medida · Configuración de servidores · Tickets · Seguridad | Custom bots · Server setup · Tickets · Security |
| Botón de cada línea | El `hero.cta` de la línea ("Cotizar desarrollo", "Cotizar Excel"…) | El mismo en inglés |
| Enlace de cada línea | Ver desarrollo · Ver Excel · Ver diseño · Ver video y animación · Ver Minecraft · Ver Discord | View development · View Excel · View design · View video and animation · View Minecraft · View Discord |
| Proyectos, etiqueta y título | PROYECTOS · Trabajo reciente. | PROJECTS · Recent work. |
| Proyectos, enlaces | Ver todos los proyectos · Ver proyecto | View all projects · View project |
| Servicios, etiqueta y título | EL ESTUDIO · Qué podemos hacer por tu proyecto. | THE STUDIO · What we can do for your project. |
| Servicios, definición | Kardenum es un estudio independiente de desarrollo web, diseño, video y animación, con soluciones en Excel y servicios para Minecraft y Discord. Trabajamos en español y en inglés, y cada proyecto se cotiza a la medida. | Kardenum is an independent studio for web development, design, video and animation, with Excel solutions and services for Minecraft and Discord. We work in Spanish and English, and every project is quoted to measure. |
| Servicios, enlace | Explorar todos los servicios | Explore all services |
| Servicio 01 | Sitios web: La presencia oficial de tu negocio: quién eres, qué ofreces y cómo contactarte. | Websites: Your business's official presence: who you are, what you offer and how to reach you. |
| Servicio 02 | Tiendas online: Catálogo, carrito y pagos en un mismo lugar. | Online stores: Catalog, cart and payments in one place. |
| Servicio 03 | Aplicaciones y software a la medida: Plataformas y sistemas para operar, gestionar y ordenar procesos. | Custom apps and software: Platforms and systems to operate, manage and organize processes. |
| Servicio 04 | Soluciones en Excel: Inventario diario, cierre de mes, conciliación y auditoría sobre el Excel que ya usas. | Excel solutions: Daily inventory, monthly closing, reconciliation and audits on the Excel you already use. |
| Servicio 05 | Identidad visual y piezas gráficas: Marca, piezas para redes, presentaciones y catálogos. | Brand identity and graphic pieces: Branding, social media pieces, presentations and catalogs. |
| Servicio 06 | Edición de video y animación 2D: Videos, motion graphics y animación para redes y marcas. | Video editing and 2D animation: Videos, motion graphics and animation for social media and brands. |
| Servicio 07 | Plugins y servidores de Minecraft: Plugins, servidores y networks, launchers y tiendas Tebex. | Minecraft plugins and servers: Plugins, servers and networks, launchers and Tebex stores. |
| Servicio 08 | Bots y servidores de Discord: Bots, roles y permisos, tickets y seguridad. | Discord bots and servers: Bots, roles and permissions, tickets and security. |
| Proceso, etiqueta y título | PROCESO · Cómo trabajamos. | PROCESS · How we work. |
| Proceso, pasos | PASO 01 a PASO 04, con los títulos y textos actuales | STEP 01 to STEP 04 |
| Preguntas, etiqueta y título | ANTES DE EMPEZAR · Preguntas frecuentes. | BEFORE WE START · Frequently asked questions. |
| Preguntas, enlace | Ver todas las preguntas | View all questions |
| Cierre, etiqueta y título | CONTACTO · Hablemos de tu proyecto. ("tu proyecto." en bronce) | CONTACT · Let's talk about your project. |
| Cierre, izquierda | No necesitas tenerlo todo definido. Cuéntanos la idea y te ayudamos a darle forma. | You don't need to have it all figured out. Tell us the idea and we'll help you shape it. |
| Cierre, derecha | Elige el canal de tu preferencia. Analizamos tu solicitud y respondemos con una cotización a la medida. | El texto actual en inglés |
| Cierre, canales | ¿Prefieres conversar primero? · Escríbenos por WhatsApp · Únete al servidor del estudio · el correo de `site.config.ts` | Prefer to talk first? · Message us on WhatsApp · Join the studio's server |
| Pie | Volver al inicio | Back to top |
