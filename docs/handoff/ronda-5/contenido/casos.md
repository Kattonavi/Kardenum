# Casos para "Trabajo reciente" y el portafolio (ronda 5)

Seis casos con piezas reales. Las imágenes están en `../piezas/<carpeta>/`, ya en tamaño web (máximo 1400 px de ancho). Cada caso se crea en `web/src/content/cases/` con el tipo `PortfolioCase`.

Lo que el fundador todavía no ha confirmado va como `pending` (mismo mecanismo que usa hoy `kaelion.ts`), no inventado. Los rótulos de cliente de esta tabla son provisionales hasta que él responda.

| id | Nombre | Líneas | Cliente (provisional) | Año |
|---|---|---|---|---|
| `almario` | Almario | desarrollo, diseno | propio | 2026 |
| `plataforma-minecraft` | Plataforma de tiendas para servidores de Minecraft | minecraft, desarrollo | reservado | pendiente |
| `sistema-excel` | Sistema de inventario y cierre en Excel | excel | propio | 2026 |
| `menu-la-gran-taquiza` | Menú de La Gran Taquiza | diseno | reservado | 2026 |
| `sistema-discord` | Sistema de Discord para comunidades de juego | discord | reservado | pendiente |
| `piezas-redes` | Piezas para redes y campañas | diseno | reservado, rotulado como trabajo previo del equipo | pendiente |

Orden en el inicio: Almario (destacado, a lo ancho), Excel, plataforma, menú, Discord y piezas para redes (a lo ancho, al final).

Los casos `kardenum` y `kaelion` que ya existen se conservan. No entran a "Trabajo reciente" mientras no tengan imagen.

## 0. Almario

Texto completo en `almario-texto.md` (reto, qué hicimos y resultado, en los dos idiomas). Se usa tal cual.

- **Resumen (es):** Gestor de contraseñas de escritorio, local y compatible con KeePass.
- **Resumen (en):** Local desktop password manager, compatible with KeePass.
- **Texto de tarjeta:** Gestor de contraseñas de escritorio: diseño y desarrollo / Desktop password manager: design and development
- **Etiqueta de la tarjeta:** DESARROLLO · DISEÑO / DEVELOPMENT · DESIGN
- **Piezas** (`almario/`, con datos de ejemplo `.example`):
  - `almario-principal.jpg` (portada del caso y de la tarjeta, 16:9). es: "Almario: la lista de entradas del gestor de contraseñas, en tema claro y oscuro" · en: "Almario: the password manager's entry list, in light and dark themes"
  - `almario-portada.jpg` (4:3). es: "Almario: logo y ventana principal" · en: "Almario: logo and main window"
  - `almario-lista.jpg`. es: "Lista de entradas con grupos, búsqueda y acciones" · en: "Entry list with groups, search and actions"
  - `almario-abrir.jpg`. es: "Pantalla para abrir la base con la clave maestra" · en: "Screen to open the database with the master password"
  - `almario-generador.jpg`. es: "Generador de contraseñas y de frases con medidor de fuerza" · en: "Password and passphrase generator with a strength meter"
  - `almario-historial.jpg`. es: "Edición de una entrada con su historial de cambios" · en: "Editing an entry with its change history"
  - `almario-temas.jpg`. es: "El tema Coral en claro y en oscuro" · en: "The Coral theme in light and dark"

## 1. Plataforma de tiendas para servidores de Minecraft

- **Resumen (es):** Tienda en línea, página web y panel de control en un solo lugar, con entrega automática dentro del juego.
- **Resumen (en):** Online store, website and control panel in one place, with automatic delivery inside the game.
- **Etiqueta de la tarjeta:** MINECRAFT · DESARROLLO / MINECRAFT · DEVELOPMENT
- **Qué hicimos (es):** tienda con catálogo, categorías y ofertas · entrega automática de las compras en el juego · varios métodos de pago · panel con ventas, pedidos, productos y servidores conectados · editor visual de la página web por bloques.
- **Qué hicimos (en):** store with catalog, categories and offers · automatic in-game delivery of purchases · several payment methods · panel with sales, orders, products and connected servers · block-based visual editor for the website.
- **Reto y resultado:** pendientes.
- **Piezas** (`plataforma-minecraft/`):
  - `plataforma-minecraft-web-servidor.jpg` (portada). es: "Página web de un servidor de Minecraft hecha con la plataforma" · en: "Website of a Minecraft server built with the platform"
  - `plataforma-minecraft-panel-inicio.jpg`. es: "Panel de control con ventas, pedidos y servidores conectados" · en: "Control panel with sales, orders and connected servers"
  - `plataforma-minecraft-tienda-catalogo.jpg`. es: "Catálogo de la tienda con productos y precios" · en: "Store catalog with products and prices"
  - `plataforma-minecraft-productos.jpg`. es: "Administración de productos y categorías" · en: "Product and category management"
  - `plataforma-minecraft-editor-web.jpg`. es: "Editor visual de la página web por bloques" · en: "Block-based visual website editor"

## 2. Sistema de inventario y cierre en Excel

Fuente completa: `descripcion-sistema-excel.md`.

- **Resumen (es):** Cuatro libros de Excel conectados para llevar el inventario diario, cerrar el mes, conciliar los pagos al proveedor y auditar la bodega.
- **Resumen (en):** Four connected Excel workbooks to track daily inventory, close the month, reconcile supplier payments and audit the warehouse.
- **Etiqueta de la tarjeta:** EXCEL
- **El reto (es):** Negocios que venden por paca o por caja y llevan las ventas en cuaderno, cuadrando a mano cada día y cada mes.
- **El reto (en):** Businesses that sell by the pack or by the case and keep their sales in a notebook, balancing every day and every month by hand.
- **Qué hicimos (es):** cierre diario con inventario, ventas, gastos y aviso de productos por pedir · informe de cierre de mes con el reparto entre socios · cuenta con el proveedor conciliada contra la contabilidad · auditoría de inventario contra el conteo físico.
- **Qué hicimos (en):** daily closing with inventory, sales, expenses and reorder warnings · monthly closing report with the split between partners · supplier account reconciled against the bookkeeping · inventory audit against the physical count.
- **Resultado (es):** Solo se digitan las celdas marcadas; todo lo demás son fórmulas, en el Excel que el negocio ya tiene.
- **Resultado (en):** Only the marked cells are typed in; everything else is formulas, in the Excel the business already has.
- **Nota visible en el caso:** "Las imágenes usan datos de prueba ficticios." / "The images use fictitious test data."
- **Piezas** (`sistema-excel/`):
  - `sistema-excel-cierre-diario.jpg` (portada). es: "Libro de Excel del cierre diario: inventario, ventas, utilidad y estado de cada producto" · en: "Daily closing workbook: inventory, sales, profit and status of each product"
  - `sistema-excel-cierre-de-mes.jpg`. es: "Libro de Excel del cierre de mes con el reparto entre socios y sus gráficos" · en: "Monthly closing workbook with the split between partners and its charts"
  - `sistema-excel-conciliacion.jpg`. es: "Cuenta con el proveedor conciliada contra el libro de la contadora" · en: "Supplier account reconciled against the accountant's ledger"
  - `sistema-excel-auditoria.jpg`. es: "Auditoría de inventario: sistema contra conteo físico" · en: "Inventory audit: system against physical count"

## 3. Menú de La Gran Taquiza

- **Resumen (es):** Menú de cinco páginas para restaurante: tacos, tortas, nachos, pizza y bebidas.
- **Resumen (en):** Five-page restaurant menu: tacos, tortas, nachos, pizza and drinks.
- **Etiqueta de la tarjeta:** DISEÑO / DESIGN
- **Reto, qué hicimos y resultado:** pendientes.
- **Piezas** (`menu-la-gran-taquiza/`, proporción 1:2): `menu-la-gran-taquiza-1.jpg` a `-5.jpg`. Texto alternativo: "Menú de La Gran Taquiza: portada", "…: tacos", "…: hamburguesa y tortas", "…: nachos, postre y bebidas", "…: pizza". En inglés: "La Gran Taquiza menu: cover", "…: tacos", "…: burger and tortas", "…: nachos, dessert and drinks", "…: pizza".
- Las cinco imágenes traen la marca de agua del estudio. Se usan así hasta recibir el archivo limpio.

## 4. Sistema de Discord para comunidades de juego

- **Resumen (es):** Bienvenidas con tarjeta gráfica, tickets de soporte, anuncios y eventos conectados con el servidor.
- **Resumen (en):** Welcome messages with a graphic card, support tickets, announcements and events connected to the game server.
- **Etiqueta de la tarjeta:** DISCORD
- **Qué hicimos (es):** bienvenida automática con tarjeta gráfica personalizable · tickets de soporte por categoría, en canal privado y con historial · anuncios públicos de compras y avisos privados al equipo · calendario de publicaciones y eventos del juego anunciados en Discord.
- **Qué hicimos (en):** automatic welcome with a customizable graphic card · support tickets by category, in a private channel and with history · public purchase announcements and private notices to the staff · publishing calendar and in-game events announced on Discord.
- **Reto y resultado:** pendientes.
- **Piezas** (`sistema-discord/`):
  - `sistema-discord-bienvenida.jpg` (portada). es: "Configuración de la bienvenida con tarjeta gráfica en Discord" · en: "Setup of the welcome message with a graphic card on Discord"
  - `sistema-discord-tickets.jpg`. es: "Configuración de los tickets de soporte en Discord" · en: "Setup of the support tickets on Discord"
  - `sistema-discord-anuncios.jpg`. es: "Configuración de anuncios públicos y avisos al equipo" · en: "Setup of public announcements and staff notices"
  - `sistema-discord-calendario.jpg`. es: "Calendario de publicaciones" · en: "Publishing calendar"

## 5. Piezas para redes y campañas

- **Resumen (es):** Once piezas para campañas institucionales: eventos, charlas y fechas especiales, en formato de historia, publicación y horizontal.
- **Resumen (en):** Eleven pieces for institutional campaigns: events, talks and special dates, in story, post and landscape formats.
- **Etiqueta de la tarjeta:** DISEÑO · PIEZAS PARA REDES / DESIGN · SOCIAL MEDIA PIECES
- **Reto, qué hicimos y resultado:** pendientes.
- **Piezas** (`piezas-redes/`): solo estas cuatro, que no muestran el nombre de la institución en el titular ni datos de ponentes.
  - `piezas-redes-feria-pensiones.jpg` (4:5). es: "Pieza para redes: publicación para una feria de pensiones" · en: "Social media piece: post for a pension fair"
  - `piezas-redes-dia-del-agua.jpg` (9:16). es: "Pieza para redes: historia para el Día Mundial del Agua" · en: "Social media piece: story for World Water Day"
  - `piezas-redes-vacunacion.jpg` (4:5). es: "Pieza para redes: publicación de una campaña de vacunación" · en: "Social media piece: post for a vaccination campaign"
  - `piezas-redes-concurso-debate.jpg` (9:16). es: "Pieza para redes: historia para un concurso de debate" · en: "Social media piece: story for a debate contest"
- Las cuatro traen la marca de agua del estudio. Se usan así hasta recibir los archivos limpios.
