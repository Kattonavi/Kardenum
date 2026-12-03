# Casos reservados de la ronda 5: escritos, sin publicar

Cuatro de los seis casos de `../contenido/casos.md` son de cliente reservado: la plataforma de tiendas para
servidores de Minecraft, el menú para restaurante, el sistema de Discord y las piezas para redes. Están escritos
(textos en los dos idiomas, imágenes convertidas y portadas compuestas como en la maqueta) y **no están en el sitio**.

## Por qué no se publicaron

La prueba de humo exige la lista de nombres que el sitio nunca debe servir (`CONFIDENTIAL_TERMS`) en cuanto el
portafolio tiene un caso reservado o privado (`docs/specs/005-portafolio-y-casos.md`; `web/scripts/smoke.mjs`).
Sin esa lista falla, y `verify-deploy` corre la prueba de humo sin ella. La lista son los nombres de los dueños de
esos trabajos, que solo el fundador conoce y que no se versionan. Esa guarda no se debilita para pasar: se cumple.

## Qué falta para publicarlos (del fundador)

1. Los nombres que no deben aparecer (dueños de la plataforma, del sistema de Discord, la institución de las piezas
   y, si no se va a nombrar, el restaurante), como secreto `CONFIDENTIAL_TERMS` del repositorio en GitHub, y pasar
   ese secreto a los pasos de `pnpm smoke` de `.github/workflows/verify-deploy.yml`.
2. Confirmar que cada dueño autorizó mostrar su trabajo. La página del portafolio dice "Cada proyecto aparece aquí
   con permiso del cliente".
3. Decidir si el menú lleva el nombre del restaurante. Aquí va como "Menú para restaurante" (un caso reservado no
   nombra a su cliente en el nombre, la dirección, los textos alternativos ni los archivos); sus páginas, que son
   la pieza, muestran el logo del restaurante. Las capturas de la plataforma muestran el nombre de un servidor.

## Cómo se publican (unos minutos, con lo anterior resuelto)

1. Los cuatro `*.ts.txt` de esta carpeta vuelven a `web/src/content/cases/` sin el `.txt`, y se listan en
   `web/src/content/cases/index.ts` después de `sistemaExcelCase`.
2. El contenido de `cards.ts.txt` vuelve a `web/src/content/cases/cards.ts`, y `recentWork` queda en el orden del
   brief: Almario, Excel, plataforma, menú, Discord y piezas para redes.
3. Las líneas de `site.config.pending.ts.txt` vuelven a `portfolioPending` en `web/src/site.config.ts`.
4. Las imágenes: de `../piezas/<carpeta>/` a `web/src/assets/cases/<id>/` en WebP (las del menú, en la carpeta
   `menu-restaurante` y con el nombre `menu-restaurante-N.webp`), más la portada compuesta de cada caso con `compose-case-covers.mjs.txt` (se corre
   desde `web/`, renombrado a `.mjs`), y sus importaciones en `web/src/components/portfolio/case-images.ts`.
5. `pnpm build` y `CONFIDENTIAL_TERMS="…" pnpm smoke <url> --expect=noindex`.

La tarjeta, la sección "Trabajo reciente" y "Trabajo de esta línea" ya los muestran solos: la primera tarjeta va a
lo ancho, las siguientes en dos columnas y la última a lo ancho cuando las del medio llenan sus columnas, como en
la maqueta (una, cuatro, una).
