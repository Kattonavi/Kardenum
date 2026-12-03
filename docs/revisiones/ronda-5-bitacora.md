# Ronda 5 · Bitácora: el sitio en formato landing

Sesión del 2026-12-03. Encargo: `docs/handoff/ronda-5/BRIEF-RONDA-5.md`. Spec:
`docs/specs/014-ronda-5-sitio-en-formato-landing.md`. Este archivo se actualiza al cerrar cada rebanada.

## Estado por rebanada

| # | Rebanada | Estado | Commit | Puerta de clon limpio | `verify-deploy` |
|---|---|---|---|---|---|
| 1 | Spec 014, plan y bitácora | hecha | `65b2c8a` | — (solo documentos; línea base: `pnpm build` de `365c79b` con 155 unitarias, 0 fallos) | — (un push sin `web/**` no despliega) |
| 2 | Títulos, etiquetas, botones y enlaces | pendiente | | | |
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
- **GitHub Actions:** las últimas corridas de `verify-deploy` (2026-11-17) no arrancaron por el aviso de facturación de
  la cuenta. Se comprueba en el primer despliegue de la ronda (rebanada 2); si sigue igual aplica la decisión 12 de la
  spec.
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
