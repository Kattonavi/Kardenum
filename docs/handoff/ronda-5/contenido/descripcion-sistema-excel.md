# Kardenum · Sistema de inventario y cierre en Excel

**Para quién:** distribuidoras y depósitos de bebidas (o cualquier negocio que venda por paca o por caja) que hoy llevan las ventas en cuaderno y cuadran a mano.

**Qué es:** cuatro libros de Excel conectados entre sí. Solo se digitan las celdas en azul; todo lo demás son fórmulas. No hay que instalar programas: funciona en el Excel que el negocio ya tiene.

**Flujo:** hoja de venta del vendedor → cierre diario → informe de cierre de mes → reparto entre socios. En paralelo, la cuenta con el proveedor (Regla de 3) y la auditoría de bodega.

---

## 1. Cierre diario · `Inventario_Diario_D_MM_AAAA.xlsx` (uno por día)

| Hoja | Qué hace |
|---|---|
| Productos | Catálogo con costo, precio de depósito 1 y 2, precio de venta, margen y stock mínimo. |
| Inventario | Existencia + entradas − ventas = inventario del día, con venta total, utilidad y estado (OK / PEDIR / SIN STOCK). |
| Venta Depósito | Pacas vendidas a depósito, con dos precios distintos el mismo día si hace falta. |
| Facturas Entrada | Valor de cada factura de mercancía recibida. |
| Gastos | Gastos operativos del día (combustible, fletes, cargue). |
| Informe Venta | Resumen del día: venta total, ganancia, costo a consignar al proveedor, gastos y control por vendedor. |

**Se digita:** existencias, entradas, pacas vendidas (por vendedor y a depósito) y gastos.
**Beneficios:** el día se cierra en minutos; se sabe al instante cuánto se vendió, cuánto se ganó y cuánto hay que consignar; avisa qué productos hay que pedir; el control por vendedor detecta si las pacas no cuadran.

## 2. Cierre de mes · `Informe_Cierre_Mes_AAAA.xlsx` (uno por mes)

| Hoja | Qué hace |
|---|---|
| Resumen | Ventas, lo que se paga al proveedor, ganancia neta, descuentos a depósito, gastos, nómina, servicios, lo que realmente queda y el reparto entre socios por porcentaje (verificado al 100%), con gráficos de Excel. |
| Día por día | Una fila por cada cierre diario del mes, con totales. |
| Nómina | Salarios y comisiones del mes. |
| Servicios | Arriendo, luz, agua, internet. |

**Se digita:** nómina, servicios y porcentajes de los socios; lo demás sale de los cierres diarios.
**Beneficios:** los socios ven el resultado real del mes y su parte sin cuentas a mano; queda listo para presentar en la reunión de socios.

## 3. Cuenta con el proveedor · `ReglaD3_Mes_AAAA.xlsx` (cuenta corriente)

| Hoja | Qué hace |
|---|---|
| Movimientos | Costo a consignar por día, consignaciones y fletes, con saldo acumulado. |
| Libro contadora | La cuenta que lleva la contadora, tal como llega (aunque venga desordenada o agrupada). |
| Conciliación | Cruce línea por línea y lista de diferencias: valores distintos y movimientos faltantes. |

**Se digita:** consignaciones y fletes con su fecha, y la cuenta de la contadora.
**Beneficios:** ningún pago al proveedor se pierde; las diferencias con la contabilidad salen a la luz con fecha y valor; se mantiene separada del informe de cierre para no mezclar utilidad con pagos.

## 4. Auditoría de inventario · `Auditoria_Inventario.xlsx` (cuando se necesite)

| Hoja | Qué hace |
|---|---|
| Conteo físico | Pacas contadas en bodega. |
| Comparativo | Sistema vs. físico, con diferencias en pacas y en pesos. |
| Historial | Exactitud de cada auditoría, para ver si mejora mes a mes. |

**Se digita:** el conteo físico de cada producto.
**Beneficios:** detecta faltantes y sobrantes a tiempo, los valora en pesos y muestra dónde buscar el error (ventas no registradas, facturas mal digitadas).

---

## Textos cortos para redes / portafolio

- **Cierre diario:** "Cierra el día en minutos, no en horas. Inventario, ventas, depósitos y gastos en un solo Excel."
- **Cierre de mes:** "El mes completo en una sola hoja, con el reparto entre socios calculado."
- **Conciliación:** "Cada peso al proveedor, cuadrado contra la contadora."
- **Auditoría:** "Lo que dice el sistema vs. lo que hay en bodega."

*Todas las imágenes usan datos de prueba ficticios (Distribuidora Demo S.A.S., Proveedor Demo, Socios A–D).*
