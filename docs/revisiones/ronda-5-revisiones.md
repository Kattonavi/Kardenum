# Ronda 5 · Revisiones del lote (rebanada 10)

Una ronda por revisor sobre el `main` de la rebanada 9 (`12225c6`), cada uno con la especificación y el código, sin
la conclusión de quien construyó. Se aplican los hallazgos Crítico y Alto; Medio y Bajo van a `docs/BACKLOG.md`, salvo los que se arreglaban en
minutos, que también se aplicaron (se dice en cada uno). **Total: 0 Críticos, 1 Alto (aplicado), 9 Medios y 19 Bajos.**

| Revisor | Qué miró | Crítico | Alto | Medio | Bajo |
|---|---|---|---|---|---|
| SEO técnico (`seo-technical`) | 21 páginas en español y sus pares en inglés, con `curl` sobre el HTML servido | 0 | 0 | 0 | 2 |
| Diseño contra maquetas (`impeccable-finish-reviewer`) | Las dos maquetas del inicio contra estilos y componentes, sin navegador | 0 | 1 | 7 | 6 |
| Seguridad (`security-engineer`) | El diff `365c79b..HEAD`, el build y el servidor local y el de Railway | 0 | 0 | 0 | 2 |
| Código (`code-reviewer`, veredicto final) | El diff `365c79b..HEAD` contra la spec 014; typecheck, lint, unitarias, `home.spec` y humo | 0 | 0 | 2 | 6 |
| Navegador (`ui-qa`) | 12 páginas a 390, 320, 1280 y 1024 px, más `/en` y `/en/services` | 0 | 0 | 0 | 3 |

## SEO técnico

Sin defectos Críticos, Altos ni Medios. Comprobado sin hallazgos: un `h1` por página y jerarquía sin saltos; títulos
(33 a 58 caracteres) y descripciones (128 a 156) únicos en las 38 direcciones; `canonical` propio; `hreflang` es, en
y `x-default` con las direcciones traducidas; JSON-LD válido y coherente con lo visible (Organization, WebSite,
BreadcrumbList, Service, CreativeWork); el inicio lleva en su HTML inicial los seis `h2` de línea, la definición del
estudio y las cuatro preguntas con sus respuestas, y enlaces reales a las seis líneas y a las seis subpáginas; `alt`
en las imágenes de los casos; `/llms.txt` responde 404; el sitemap abierto lista 44 direcciones (22 páginas en dos
idiomas) y todas responden 200.

- **Bajo.** Desde el inicio no hay enlace directo a los casos Kardenum y Kaelion (no tienen imagen y no entran a
  "Trabajo reciente"): se llega desde `/portafolio`. Queda con el pendiente 94.
- **Bajo.** El cierre muestra "[Canales por activar]" mientras Discord y el correo no existan: es el dato pendiente
  de `site.config.ts`, que frena el lanzamiento.

## Diseño contra las maquetas

Coinciden: la portada (54 y 148 px; 24 y 60 en celular), las seis superficies de línea con el color de botón y de
enlace de cada una, las columnas 0,9 y 1,1 con su alternancia, los títulos, las esquinas del marco de la escena, las
tarjetas de proyecto, los títulos de sección, el acento `#7A5C14` sobre fondos claros, el título del cierre y los
textos del brief en los dos idiomas.

- **Alto, aplicado.** "Cómo trabajamos" en celular: la maqueta dibuja una línea de tiempo vertical (el cuadro bronce
  y una línea a la izquierda, el texto al lado) y lo construido repetía la cabecera horizontal de escritorio.
  Verificado contra `maquetas/inicio-celular.html` y corregido en `home-steps`; en escritorio los pasos quedan a 12
  px para que la línea los una, como en la maqueta.
- **No es hallazgo.** "Portafolio" en la cabecera: el brief lo pide ("'Portafolio' entra al menú porque el flag queda
  encendido").
- **Medio, al backlog (95):** la cabecera mide unos 92 px y la maqueta 72 (símbolo, nombre y separaciones algo
  mayores); el margen lateral de página es 48 px y en la maqueta 56; las filas de servicios, las preguntas y sus
  separaciones difieren en pocos píxeles de la maqueta; el proceso y las listas de las páginas de línea y de las
  subpáginas usan el lenguaje anterior (número gris, barra) y no el del inicio ("PASO 01" en acento, cuadro y
  línea); las fichas de las subpáginas son las de mono en mayúsculas.
- **Medio, decisión del fundador (96):** el botón de cada línea en el inicio. La maqueta dice "Cotizar desarrollo",
  "Cotizar para Minecraft" y "Cotizar para Discord"; el brief dice que es el `hero.cta` de la línea, que hoy es
  "Cotizar proyecto" y "Cotizar por Discord". Se siguió la regla del brief.
- **Bajo, al backlog (95):** párrafos de 19 px donde la maqueta tiene 18; el botón del cierre de 50 px (52 en la
  maqueta) y sin ancho completo en celular; el enlace de línea a 15 px (16 en la maqueta); relleno y texto de las
  tarjetas de caso en celular; separaciones del inicio de 4 a 16 px distintas; tonos de los filetes.

## Seguridad

El diff no introduce ni agrava ningún riesgo Crítico, Alto ni Medio. Comprobado sin hallazgos: la hoja estática de
las escenas lleva las mismas cabeceras que cualquier página (política de contenido, HSTS, `nosniff`, `noindex`) y su
caché inmutable solo en el archivo que existe; el HTML de las escenas solo tiene `i`, `br` y SVG, sin atributos de
evento, y su `line` nunca sale de la dirección; en el JavaScript del inicio no viaja nada del registro de casos (la
configuración del sitio ya viajaba antes de la ronda, por la cabecera); los cuatro casos reservados no se sirven
(sus nombres, direcciones e imágenes dan cero resultados en el build y sus ocho direcciones dan 404); el optimizador
de imágenes rechaza todo lo que no sean los anchos y la calidad configurados; `robots.txt` bloquea todo; ninguna
dependencia nueva. Abrió 9 de las 12 imágenes publicadas: datos de demostración en todas, sin EXIF ni XMP.

- **Bajo, aplicado.** La guarda de términos confidenciales de la prueba de humo no leía las hojas de estilo, y las
  palabras de las escenas viven ahí (`content: "…"`). Ya pasaba antes de la ronda. Ahora las lee: con una frase que
  solo está en la hoja de escenas, la prueba falla nombrando `all.<hash>.css`.
- **Bajo en su informe; sube de peso al comprobar un dato.** El nombre del restaurante del caso reservado está
  versionado en `contenido/casos.md` y en las dos maquetas (paquete del fundador, rebanada 1) y estaba en el guion
  de portadas agregado en la rebanada 7. El revisor lo dio por Bajo porque `docs/PROYECTO.md` decía que el
  repositorio es privado; **GitHub dice que es público** (`gh repo view`: `"visibility":"PUBLIC"`). El sitio no lo
  sirve, pero cualquiera que abra el repositorio lo lee. Hecho ahora: el guion ya no lo nombra, `piezas/` pasó de la
  exclusión local a `.gitignore`, y `PROYECTO.md` dice la verdad. **Queda para el fundador (97):** el nombre sigue
  en `casos.md`, en las maquetas y en la historia de git; quitarlo de verdad es volver privado el repositorio o
  reescribir la historia, y ninguna de las dos cosas se hace sin su decisión.

## Código (veredicto final)

**Apto con reservas.** Nada Crítico ni Alto. Corrió `pnpm typecheck`, `pnpm lint`, `pnpm test` (175 de 175),
`build-scenes --check`, `home.spec.ts` (24 pasan) y la prueba de humo (1501). No alcanzó a leer `globals.css`
completo, las fuentes de las escenas, la página 404, los menús ni el resto de las pruebas de navegador.

- **Medio, aplicado.** Las pruebas que comprueban a dónde llevan las fichas del inicio y las ocho filas de
  servicios solo corrían con las subpáginas apagadas, y desde la rebanada 8 están encendidas. Ahora afirman el
  destino en los dos estados.
- **Medio, aplicado.** En el inicio, el botón "Cotizar por Discord" de Minecraft y de Discord llevaba al cotizador
  de WhatsApp. Ahora lleva a donde lleva la página de su línea: a Discord cuando exista la invitación y, hasta
  entonces, a los canales del cierre. Hay prueba de que el dato del inicio y el tipo de la línea coinciden.
- **Bajo, aplicado.** `minify` del compilador de escenas partía por comillas antes de quitar comentarios: una
  comilla dentro de un comentario habría quitado espacios a las palabras de las escenas. No pasaba hoy (las 601
  cadenas son idénticas, y la hoja generada no cambió con el arreglo). Ahora encuentra cadenas y comentarios en
  una sola pasada, con prueba.
- **Bajo, aplicado.** Pruebas nuevas: el título del cierre termina con su parte en acento; cada portada del inicio
  es un archivo del registro de imágenes de los casos; entre 768 y 1023 px la escena va bajo el texto y mide como
  máximo 640 px (se había quedado sin prueba). Fuera la propiedad `heading` sin uso y el mensaje `Footer.legalLabel`.
- **Bajo, al backlog (98):** la rama partida de `PageHero` y sus estilos (`hero-split`, `hero-text`,
  `title-beside`) ya no los usa nadie; la búsqueda de términos confidenciales no ve un guion que se cargue después
  de la página.

## Navegador

Sin fallas Críticas, Altas ni Medias. Comprobado sin hallazgos: ningún desborde a lo ancho en los cuatro anchos ni
con el texto al 200 %; objetivos táctiles de 44 px o más; el menú de celular abre, atrapa el foco y lo devuelve; foco
visible; "Pausar animación" detiene las escenas; con movimiento reducido nada se mueve; sin JavaScript el inicio
muestra sus once secciones; todas las imágenes de los casos cargan; 74 enlaces internos responden 200; cero errores
de consola y de hidratación. No corrió axe (lo corre la suite). Capturas en `.impeccable/review/ronda-5/` (local).

- **Bajo, al backlog (99):** en la 404 a 320 px la cabecera deja solo el símbolo (el nombre se oculta y "Cotizar
  proyecto" ocupa el resto de la fila); con el texto al 200 % a 390 px "Un solo estudio." se parte a mitad de
  palabra; en las páginas que no usan la hoja de las seis escenas el navegador avisa que la precargó sin usarla
  (la trae al adelantar la página de inicio o la de servicios).

## Después de los arreglos

Al pasar el proceso del inicio a línea de tiempo vertical, la prueba de accesibilidad marcó contraste insuficiente
en el cuarto paso en celular: el alto estimado de esa banda (576 px) quedó corto frente al real (741 px) y, mientras
la banda no se dibuja, su último párrafo caía sobre la banda clara que sigue. Corregido dando a la banda su alto por
ancho. Build con 177 unitarias; accesibilidad, inicio y títulos: 692 passed.
