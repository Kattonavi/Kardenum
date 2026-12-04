# Casos de la ronda 5 que esperan un dato del fundador

De los seis casos de `../contenido/casos.md` hay tres publicados: Almario, el sistema de Excel y el menú de
La Gran Taquiza (público y con su cliente nombrado desde el 2026-12-04, por respuesta del fundador). Los otros tres
están escritos, con sus imágenes convertidas y sus portadas compuestas, y **no están en el sitio**. Cada uno espera
un dato concreto.

## Qué respondió el fundador (2026-12-04)

- **Menú:** público, con el cliente nombrado "La Gran Taquiza". Publicado.
- **Piezas para redes:** público, con el cliente nombrado; la institución autorizó mostrarlas. **Falta el nombre de
  la institución tal como debe aparecer:** en el mensaje llegó la plantilla sin llenar.
- **Plataforma de Minecraft y sistema de Discord:** siguen reservados, sin nombrar al cliente; el dueño autorizó
  mostrar el trabajo. **Falta el secreto `CONFIDENTIAL_TERMS`:** el mensaje decía que ya existía, y el repositorio no
  tiene ningún secreto (comprobado con `gh api repos/Kattonavi/Kardenum/actions/secrets`: 0).

## Qué falta, y de quién

1. **El nombre de la institución de las piezas para redes.** Con él, `piezas-redes.ts.txt` pasa a
   `visibilidad: "publico"` y `client: { kind: "named", name: "…" }`.
2. **El secreto `CONFIDENTIAL_TERMS`** del repositorio (GitHub → Settings → Secrets and variables → Actions): los
   nombres que el sitio nunca debe servir, separados por comas. Al menos el dueño de la plataforma y del sistema de
   Discord, y el nombre del servidor que se ve en las capturas de la plataforma. `verify-deploy.yml` ya se lo pasa a
   los dos pasos de `pnpm smoke`; mientras no exista, la prueba de humo falla en cuanto haya un caso reservado
   (`docs/specs/005-portafolio-y-casos.md`). Esa guarda no se debilita para pasar: se cumple.

3. **El nombre del servidor que se ve en las capturas de la plataforma.** La página web y el panel de las capturas
   lo muestran en letra grande, con su dirección, y la portada de la tarjeta lo hereda. La guarda de nombres busca
   texto, no imágenes: si ese servidor es el cliente reservado, la lista no lo protege y hay que cambiar esas
   capturas o tapar el nombre. Si es un servidor de demostración, se publica como está.

## Cómo se publican (unos minutos, con lo anterior resuelto)

1. Los tres `*.ts.txt` de esta carpeta vuelven a `web/src/content/cases/` sin el `.txt`, y se listan en
   `web/src/content/cases/index.ts` en el orden del brief: Almario, Excel, plataforma, menú, Discord y piezas.
2. El contenido de `cards.ts.txt` vuelve a `web/src/content/cases/cards.ts`, y `recentWork` queda en ese orden.
3. Las líneas de `site.config.pending.ts.txt` vuelven a `portfolioPending` en `web/src/site.config.ts`.
4. Las imágenes: de `../piezas/<carpeta>/` a `web/src/assets/cases/<id>/` en WebP, más la portada compuesta de cada
   caso con `web/scripts/compose-case-covers.mjs`, y sus importaciones en
   `web/src/components/portfolio/case-images.ts` y `recent-covers.ts`.
5. La altura que reserva "Trabajo reciente" para seis tarjetas ya está medida (`BAND_SIZE` en
   `web/src/components/home/home-work.tsx`), y el documento del inicio cabe con las seis: 13.382 de 13.560 bytes
   (spec 014, decisión 41).
6. `pnpm build` y `CONFIDENTIAL_TERMS="…" pnpm smoke <url> --expect=noindex`. La lista va solo por entorno, también
   en la puerta de clon limpio: nunca en un archivo.

Todo esto ya está hecho y probado en la rama local `feat/reserved-cases` (sin subir: el repositorio es público).
