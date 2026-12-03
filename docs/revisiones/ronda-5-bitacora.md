# Ronda 5 · Bitácora: el sitio en formato landing

Sesión del 2026-12-03. Encargo: `docs/handoff/ronda-5/BRIEF-RONDA-5.md`. Spec:
`docs/specs/014-ronda-5-sitio-en-formato-landing.md`. Este archivo se actualiza al cerrar cada rebanada.

## Estado por rebanada

| # | Rebanada | Estado | Commit | Puerta de clon limpio | `verify-deploy` |
|---|---|---|---|---|---|
| 1 | Spec 014, plan y bitácora | hecha | (este commit) | — (solo documentos; línea base: `pnpm build` de `365c79b` con 155 unitarias, 0 fallos) | — (un push sin `web/**` no despliega) |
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

Se llena por rebanada: pruebas, capturas, Lighthouse y corridas de `verify-deploy`.
