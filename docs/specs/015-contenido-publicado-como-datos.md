# 015 · Contenido publicado como datos y pieza de video

**Estado:** aprobada por el fundador el 2026-12-04, con las decisiones de la sección "Decisiones del fundador". Rebanada 1 (casos como datos) en producción y verificada el 2026-12-04 (`dd302eb`, `verify-deploy` en verde): `docs/revisiones/evidencia-015-rebanada-1.txt`. **Fuente:** encargo del fundador del 4 de
diciembre de 2026 (ronda 6) y el código del sitio a esa fecha (`a76e018`, nueve casos publicados).
**Modifica** de la spec 005: dónde viven los casos (de archivos de código a datos), cómo se llevan los datos que un
caso no tiene (RF-7 de la 005, ver la decisión 6) y la lista de tipos de pieza (gana el video).

Los casos del portafolio dejan de ser archivos TypeScript escritos a mano y pasan a ser **datos**: un archivo por caso
más un índice con el orden. Así una **herramienta de publicación** puede agregar, cambiar, retirar y reordenar casos
escribiendo solo datos e imágenes, nunca código, y cada publicación pasa por las mismas puertas que cualquier cambio:
tipos, pruebas de contenido, build, prueba de humo y `verify-deploy`. El sitio sigue siendo 100 % estático y se
construye solo con su repositorio.

**No se toca:** rutas, idiomas, canonical y hreflang, sitemap, imágenes OG, freno de lanzamiento por datos de contacto
y legales, flags, cotizador, cabeceras de seguridad (salvo `frame-src` en la rebanada 3), variables de Railway ni el
workflow `verify-deploy`.

## Requisitos

### A · Casos como datos (rebanada 1: **sin ningún cambio visible**)

| # | Requisito |
|---|---|
| RF-1 | Cada caso publicado DEBE vivir en un archivo de datos propio, `web/src/content/published/cases/<id>.json`, y el orden del portafolio y las tarjetas de "Trabajo reciente" en `web/src/content/published/index.json`. Ningún archivo de código DEBE nombrar un caso concreto. |
| RF-2 | El esquema de esos archivos DEBE vivir en el repositorio (`web/src/content/published/schema/`), llevar un número de versión, y ser lo único que define qué es un archivo válido: campos, tipos, obligatorios, largos máximos y valores permitidos. |
| RF-3 | CUANDO un archivo de datos no cumple el esquema, el build DEBE fallar con un mensaje que diga qué caso, qué campo y qué regla (`cases/<id>.json › summary.en: más de N caracteres`). |
| RF-4 | El build DEBE fallar, nombrando el caso, CUANDO: un caso del índice no tiene archivo o un archivo no está en el índice; un `id` no coincide con el nombre de su archivo; dos casos comparten una dirección en un idioma; "Trabajo reciente" nombra un caso que no existe, que no tiene portada o más casos de los que la sección admite. |
| RF-5 | La lista de imágenes de los casos DEBE generarse en el build a partir de las carpetas de `web/src/assets/cases/<id>/`. El build DEBE fallar CUANDO un caso nombra una imagen que no existe, CUANDO una carpeta tiene una imagen que ningún caso nombra, CUANDO una imagen está en la carpeta de otro caso o CUANDO dos imágenes comparten nombre. |
| RF-6 | La lista corta de portadas de "Trabajo reciente" DEBE generarse también, solo con las portadas que el inicio muestra. Con el código del inicio DEBEN viajar solo sus tarjetas y sus portadas, nunca el texto de todos los casos ni la lista de todas las imágenes (spec 014, decisión 41). |
| RF-7 | Año, reto, "Qué hicimos" y resultado DEBEN poder faltar en un caso. La página DEBE omitir lo que falta, como hace hoy con lo pendiente, sin corchetes ni notas. |
| RF-8 | Las pruebas de contenido (palabras vetadas, país, corchetes, los dos idiomas a la par, largos de título y descripción, unicidad de títulos, descripciones y direcciones) DEBEN seguir corriendo sobre los casos, ahora leídos de los datos. |
| RF-9 | La lista de palabras vetadas DEBE vivir en un solo archivo de datos del repositorio, que usan las pruebas de contenido; no DEBE quedar escrita dentro de una prueba. |
| RF-10 | Lo que se genera en el build NO DEBE versionarse: quien publica escribe datos e imágenes y nada más. Cada comando que lee los casos (`build`, `typecheck`, `test`, `lint`, `smoke`, `test:e2e`) DEBE generar antes lo que necesita, y fallar con un mensaje claro si no puede. |
| RF-11 | Con los nueve casos de hoy migrados a datos, el sitio que resulta DEBE ser idéntico al anterior: la misma tabla de rutas, el mismo HTML en cada página de los dos idiomas (salvo los nombres con huella de los archivos de script y de estilo), los mismos archivos de imagen con los mismos nombres, el mismo sitemap y las mismas imágenes OG. |
| RF-12 | Un caso de cliente reservado DEBE seguir sin tener dónde escribir el nombre del cliente, y su `id`, sus direcciones y los nombres de sus imágenes DEBEN seguir siendo genéricos (spec 005). La comprobación de términos confidenciales de la prueba de humo sigue igual. |
| RF-13 | Un caso que no se puede mostrar NO DEBE existir como dato: los datos publicados solo contienen lo que es público. |

### B · "Trabajo reciente" de tres a seis tarjetas (rebanada 2)

| # | Requisito |
|---|---|
| RF-14 | "Trabajo reciente" DEBE admitir de tres a seis tarjetas, con nombres y frases de cualquier largo dentro de los máximos del esquema, en los dos idiomas, sin que el build falle y sin que sus tarjetas queden sobre la banda siguiente a ningún ancho (320, 390, 768, 1024, 1280 y 1440 px). |
| RF-15 | Con las seis tarjetas de hoy, la sección DEBE verse y medir lo mismo que antes de este cambio. |
| RF-16 | CUANDO el índice nombra menos de tres tarjetas para el inicio, o más de seis, el build DEBE fallar y decirlo: la sección no está diseñada para una o dos. |

### C · Pieza de video (rebanada 3)

| # | Requisito |
|---|---|
| RF-17 | Un caso DEBE poder llevar videos entre sus piezas, y un video como imagen principal de su página. Un video se describe con: proveedor (YouTube o Vimeo), identificador, formato (horizontal 16:9, vertical 9:16 o cuadrado 1:1), una miniatura que es una imagen del propio caso, y una descripción en los dos idiomas. |
| RF-18 | El esquema DEBE aceptar solo identificadores con la forma del proveedor y nunca una dirección completa. |
| RF-19 | Una pieza de video DEBE mostrar su miniatura (archivo local, con ancho, alto y texto alternativo) y un botón real de reproducir, con un nombre accesible que diga qué video es, operable con teclado y con 44 px de área. |
| RF-20 | MIENTRAS el visitante no haya pulsado reproducir, la página NO DEBE hacer ninguna petición al proveedor del video: ni marco, ni script, ni imagen, ni fuente. |
| RF-21 | CUANDO el visitante pulsa reproducir, la página DEBE cargar en ese lugar el reproductor del proveedor (`www.youtube-nocookie.com` o `player.vimeo.com`), con título, y poner el foco en él. |
| RF-22 | La política de contenido DEBE permitir marcos solo de esos dos orígenes (`frame-src`) y seguir bloqueando cualquier otro. Las demás directivas no cambian. |
| RF-23 | La pieza de video NO DEBE usar estilos en línea; sus tres formatos se resuelven con clases. Sus textos ("Reproducir video") DEBEN llegar como props, en el idioma de la página. |
| RF-24 | La tarjeta de un caso DEBE seguir siendo siempre una imagen, también cuando su página abre con un video. |
| RF-25 | Una página de caso con video DEBE dar 95 o más en Lighthouse en celular y pasar axe sin violaciones. |
| RF-26 | SIN JavaScript, la pieza de video DEBE ofrecer un enlace al video en el sitio del proveedor. |

### D · Qué escribe la herramienta de publicación

| # | Requisito |
|---|---|
| RF-27 | Una publicación DEBE ser un solo commit en `main` que toca únicamente `web/src/content/published/**` y `web/src/assets/cases/**`, con el mensaje `content: publish <id>`, `content: unpublish <id>` o `content: reorder`. |
| RF-28 | Retirar un caso DEBE quitar su archivo de datos, su entrada en el índice y su carpeta de imágenes en el mismo commit; su dirección responde entonces el 404 de marca, como cualquier dirección que no existe (spec 005, RF-8). |
| RF-31 | `main` NO DEBE admitir que se reescriba ni se borre su historia. Una publicación DEBE llegar en una rama temporal (`publish/*`), y `main` avanza a ese mismo commit solo cuando una comprobación obligatoria confirma que cumple RF-27: toca únicamente esas dos rutas, con archivos normales. La comprobación vive en el propio workflow, sin llamar a scripts del repositorio. **Se comprueba en laboratorio antes de construirla** que GitHub permite este flujo. |
| RF-29 | Las imágenes que llegan DEBEN cumplir lo de hoy: WebP o AVIF, 2.400 px de ancho como máximo y 800 KB por archivo (`case-images.test.ts`). |
| RF-30 | El paso de generación DEBE tratar los datos como datos: los escribe serializados, nunca intercalando un texto dentro de código. El `id` de un caso y el nombre de cada imagen DEBEN cumplir un formato fijo (minúsculas, cifras y guiones) antes de usarse en una ruta o en un `import`; lo que no lo cumple detiene el build. |

## Lo que se encontró al leer el código (y corrige el encargo)

1. **No hay una lista de imágenes escrita a mano, sino dos**, y además un archivo de tarjetas aparte.
   `case-images.ts` lista las 37 imágenes; `recent-covers.ts` repite las seis portadas del inicio; y `cards.ts` separa
   la cabeza de seis casos. Están así a propósito: el inicio se dibuja en el navegador y con su código solo deben viajar
   sus seis tarjetas y sus seis portadas (decisión 41 de la spec 014; lección registrada el 2026-11-15). El paso
   generado tiene que conservar esa separación (RF-6), y `portfolio.test.ts`, que hoy lee esos dos archivos como
   texto, se adapta a los generados.
2. **"Trabajo reciente" solo admite hoy tres o seis tarjetas.** `home-work.tsx` reserva el alto de la sección con una
   tabla medida a mano para esos dos números, con los textos de hoy, y detiene el build con cualquier otro. Si el
   inicio pasa a cinco tarjetas, o entra un nombre más largo, el build falla o la sección se monta sobre la banda
   siguiente. Por eso existe la rebanada 2, y hasta entonces el índice exige exactamente las seis de hoy.
3. **Las piezas de la galería se muestran enteras**, no recortadas a 4:3: cada una va completa dentro de una caja 4:3
   (una historia 9:16 o una página de menú 1:2 se ven con márgenes a los lados). La imagen principal de un caso es hoy
   su portada 16:10 recortada a 16:9 por la página. Un recorte de galería sería un comportamiento nuevo: no entra en
   esta spec mientras el fundador no lo decida.
4. **La tarjeta del índice del portafolio usa un texto propio** (`cardText`: "Gestor de contraseñas de
   escritorio: diseño y desarrollo"), distinto de la frase de la tarjeta del inicio (`summary`). Los nueve casos lo tienen. El
   esquema lo conserva; qué pasa con los casos nuevos lo decide el fundador.
5. **La etiqueta de una tarjeta puede estar escrita a mano en los dos idiomas** ("Diseño · Pieza para redes" /
   "Design · Social media piece" en cuatro casos); cuando no hay, sale de los nombres de las líneas.
6. **Los datos pendientes de los casos ya no se muestran, pero todavía frenan el lanzamiento.** Las 25 notas de
   `portfolioPending` son año, reto, "Qué hicimos" y resultado de siete casos. Las páginas ya los omiten; su único
   efecto hoy es que un build con `SITE_INDEXABLE=true` falla y los nombra (spec 005, RF-7). Con RF-7 de esta spec
   esos campos pasan a ser opcionales de verdad y las notas sobran: se retiran junto con el tipo `PendingRef` de los
   casos. El lanzamiento sigue frenado por lo demás (una línea sin caso, datos de contacto y legales).
   **Necesita la confirmación del fundador**, porque cambia una regla que él fijó.
7. **Hay contenido publicado que supera límites que se quieren poner.** La frase del sistema de Excel mide 136
   caracteres en español y 126 en inglés. El esquema de la rebanada 1 acepta lo que ya está publicado (frase hasta
   140); bajar ese máximo es una decisión de contenido.
8. **La descripción de un caso tiene mínimo, no solo máximo:** entre 110 y 155 caracteres (`portfolio.test.ts`), y
   títulos y descripciones no se repiten en todo el sitio. Lo primero entra al esquema; lo segundo lo comprueba el
   build, porque depende de las demás páginas.
9. **`CONFIDENTIAL_TERMS` no existe como secreto del repositorio** (0 secretos al 2026-12-04) y la prueba de humo falla
   cuando hay un caso reservado y no recibe esa lista. Hoy no hay ningún caso reservado publicado. El día que se
   publique uno, `verify-deploy` fallará mientras el secreto no exista.
10. **`verify-deploy` no cambia, pero conviene saber cómo se comporta con publicaciones seguidas:** un despliegue más
    nuevo cancela la verificación del anterior, y un fallo abre un issue público en el repositorio.
11. **Tiempos reales** (despliegue de `03c8da4`, 2026-12-04): de "en curso" a "correcto" pasó un minuto, y la revisión
    corta tardó casi seis. Una publicación tarda, de punta a punta, más que el build solo.
12. **La política de contenido no tiene hoy `frame-src`**: los marcos caen en `default-src 'self'`. La afirman
    `security-headers.test.ts` (unitaria) y `e2e/security.spec.ts`; la prueba de humo solo comprueba que la cabecera
    exista. Las dos primeras se actualizan en la rebanada 3.

## Decisiones

1. **Dos archivos de datos por diseño:** uno por caso y un índice único con dos listas, `portfolio` (todos, en su
   orden) y `home` (los de "Trabajo reciente", en su orden). Un solo índice evita que el orden del portafolio y el del
   inicio queden en commits distintos.
2. **Forma de un caso.** Los campos de hoy, con estos cambios: la visibilidad no se escribe (sale del tipo de cliente:
   `reserved` es reservado, los demás públicos); `year`, `challenge`, `work`, `result`, `label` y `picturesNote` son
   opcionales; las piezas admiten `image` y, desde la rebanada 3, `video`. Los tipos de pieza `mark`, `palette`,
   `typeface` y `pending` siguen en el código (spec 005) pero no en el esquema de datos: ningún caso publicado los usa.
3. **El esquema es JSON Schema (2020-12)**, porque es un dato y no código: lo puede leer cualquier herramienta sin
   ejecutar nada del sitio. El build lo aplica con Ajv, como dependencia de desarrollo fijada a una versión con más de
   30 días. Alternativa descartada: un validador escrito a mano (sin dependencias), porque obligaría a quien publica
   a copiar código en lugar de leer un dato.
4. **Un paso de generación al principio de cada comando** (`scripts/build-content.mjs`): valida los datos y escribe
   los módulos que el resto del sitio importa (casos, tarjetas del inicio, imágenes, portadas del inicio). Los módulos
   generados no se versionan (RF-10). Se descarta leer los JSON en tiempo de ejecución: el inicio se dibuja en el
   navegador y sus datos tienen que quedar dentro del build. **Antes de construir se comprueba en laboratorio** que
   Turbopack y las pruebas en Node cargan los módulos generados y que las imágenes salen con el mismo nombre con huella.
5. **El tipo del dominio y el del dato son distintos.** `PortfolioCase` sigue siendo el tipo con que trabajan las
   páginas y las pruebas (incluido el caso privado que las pruebas fabrican); el cargador convierte el dato validado
   en ese tipo. Cambiar un nombre interno no cambia el contrato.
6. **Lo que un caso no tiene, falta** (ver el hallazgo 6): sin corchetes y sin notas. Espera confirmación.
7. **Enlace al proveedor sin JavaScript** (RF-26): sigue la regla del sitio de que nada dependa del script para ser
   útil. La maqueta del caso no dibuja el video; el botón usa los estilos de botón que ya existen.
8. **La miniatura del video es un archivo del caso**, como cualquier otra imagen: `img-src` sigue siendo `'self'`.
9. **Títulos y descripciones únicos** se comprueban en el build y no en el esquema. Si una publicación choca con otra
   página, el build falla y lo dice.

## Fuera de alcance

- Cualquier descripción de la herramienta de publicación: no es parte de este repositorio.
- Recorte de las piezas de la galería (hallazgo 3) y texto propio del índice para casos nuevos (hallazgo 4): esperan
  decisión.
- Imagen social propia por caso (sigue la del portafolio).
- Redirecciones cuando un caso cambia de dirección: la anterior responde 404.
- Proteger `main`, "Wait for CI" y entorno `staging`: siguen en el backlog, para después del lanzamiento.
- Texto de la política de privacidad sobre los reproductores de video: pendiente con el resto de textos legales.

## Plan (una rebanada a la vez: clon limpio en verde → push → `verify-deploy` en verde)

| # | Rebanada | Qué deja a la vista | Hecho cuando |
|---|---|---|---|
| 0 | Laboratorio | Nada en el sitio | Un ejercicio fuera del repositorio demuestra la decisión 4 (módulos generados, Turbopack, pruebas en Node, mismas huellas de imagen) |
| 1 | Casos como datos (RF-1 a RF-13) | Nada: el sitio es el mismo | `pnpm build` en verde; la comparación de builds (abajo) sin diferencias; humo y navegador completos en local; después del push, `verify-deploy` corto en verde |
| 2 | "Trabajo reciente" de tres a seis tarjetas (RF-14 a RF-16). Va antes de que el índice pueda cambiar de número de tarjetas | Nada con las seis de hoy | Medición en local a los seis anchos con tres, cuatro, cinco y seis tarjetas de textos máximos, en los dos idiomas, sin solapes; con las seis de hoy, mismas medidas que antes |
| 4 | Regla de publicación (RF-31) | Nada en el sitio | Probada primero en una copia privada del repositorio: una publicación válida avanza, una que toca otra ruta no. Después, activada en `main` por el fundador |
| 3 | Pieza de video (RF-17 a RF-26) | Nada hasta que un caso lleve un video. Se comprueba con un caso de prueba que no se publica | Unitarias de la política, navegador (sin peticiones antes del clic, teclado, axe) y Lighthouse en local sobre el caso de prueba |

**Comparación de builds (RF-11), en local, sin GitHub Actions.** Se construye el commit anterior y el nuevo en dos
carpetas, en la misma máquina, y se compara: la tabla de rutas que imprime `next build`; cada HTML prerenderizado de
`.next/server/app` (todas las rutas de los dos idiomas, el 404 y el sitemap), después de reemplazar los nombres con
huella de scripts y estilos por un marcador; y la lista y el contenido de `.next/static/media`. El resultado esperado
es cero diferencias. La salida se guarda en `docs/revisiones/`.

## Pruebas

| Requisito | Prueba |
|---|---|
| RF-1 a RF-5, RF-10, RF-13 | unitarias del paso de generación con datos de prueba (uno bueno y uno malo por regla), fuera de `published/` |
| RF-6 | `portfolio.test.ts` (lo que viaja con el inicio) y la prueba de humo de términos sobre los scripts |
| RF-7, RF-12 | `portfolio.test.ts`, `e2e/portfolio.spec.ts` |
| RF-8, RF-9 | `content.test.ts`, que carga todo módulo de `src/content`, los generados incluidos |
| RF-11 | la comparación de builds, guardada en `docs/revisiones/` |
| RF-14 a RF-16 | medición en navegador en local (`e2e/home.spec.ts`, `accessibility.spec.ts`) |
| RF-17 a RF-26 | `security-headers.test.ts`, `e2e/security.spec.ts`, una prueba de navegador nueva para el video, Lighthouse en local |
| RF-31 | la prueba en la copia privada, guardada en `docs/revisiones/` |
| RF-27 a RF-30 | unitarias del paso de generación (incluido un dato con comillas, saltos de línea y `${}` que debe salir como texto) y `case-images.test.ts` |

## Decisiones del fundador (2026-12-04)

- **Piezas de la galería (hallazgo 3):** siguen enteras. No cambia nada en el sitio; una pieza que llega recortada se
  muestra como llega.
- **Texto del índice (hallazgo 4):** `cardText` pasa a ser opcional. Los nueve casos conservan el suyo; cuando falta,
  el índice del portafolio usa la frase de la tarjeta (`summary`).
- **Notas pendientes (hallazgo 6):** se retiran y dejan de frenar el lanzamiento. Año, reto y resultado son opcionales.
- **Frase de la tarjeta (hallazgo 7):** máximo de 140 caracteres.
- **Descripción (hallazgo 8):** entre 110 y 155 caracteres, en el esquema.
- **`CONFIDENTIAL_TERMS` (hallazgo 9):** el fundador crea el secreto cuando se publique el primer caso reservado.
- **"Trabajo reciente":** de tres a seis tarjetas. El sitio debe construir bien con cuatro y con cinco; no se diseña
  para una o dos.
- **Regla de publicación (RF-31):** aprobada. `verify-deploy` sigue sin tocarse; la comprobación es un workflow aparte
  y corto.
