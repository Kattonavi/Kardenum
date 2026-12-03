// Contenido de la línea nueva "Excel" (ronda 5). Referencia para crear
// `web/src/content/lines/excel.ts`: mismas claves que `LinePageContent`.
// El inglés es provisional, como en el resto del sitio, hasta validar las palabras clave.
// `hero.visual` queda sin definir aquí: lleva la escena de Excel (ver el brief).
//
// Reglas que ya cumple: no usa "plan" ni "mensualidad", no menciona el país y no cita clientes.

export const excel = {
  line: "excel",
  kind: "service",
  hero: {
    titleLines: { es: ["Soluciones en Excel"], en: ["Excel solutions"] },
    titleAccent: { es: "a la medida.", en: "built for you." },
    titleBeside: { es: "Soluciones en Excel / a la medida.", en: "Excel solutions / built for you." },
    text: {
      es: "Mejoramos el Excel que tu negocio ya usa o armamos uno nuevo a tu medida. Inventario, cierres y cuentas con fórmulas que hacen el trabajo, sin instalar programas ni cambiar tu forma de trabajar.",
      en: "We improve the Excel your business already uses, or build a new one around you. Inventory, closings and accounts with formulas that do the work, with no software to install and no change to how you work.",
    },
    cta: { es: "Cotizar Excel", en: "Get an Excel quote" },
  },
  strip: {
    label: { es: "Para lo que tu negocio lleva a mano", en: "For what your business tracks by hand" },
    items: {
      es: ["Inventario", "Cierre diario", "Cierre de mes", "Conciliación", "Auditoría"],
      en: ["Inventory", "Daily closing", "Monthly closing", "Reconciliation", "Audit"],
    },
  },
  services: {
    title: { es: "Lo que podemos ordenar en tu Excel.", en: "What we can put in order in your Excel." },
    items: [
      {
        title: { es: "Inventario y cierre diario", en: "Inventory and daily closing" },
        text: {
          es: "Existencias, entradas y ventas en un libro por día, con la venta total, la utilidad y el aviso de qué productos hay que pedir.",
          en: "Stock, incoming goods and sales in one workbook per day, with total sales, profit and a warning for the products you need to reorder.",
        },
      },
      {
        title: { es: "Cierre de mes", en: "Monthly closing" },
        text: {
          es: "Las ventas, los gastos, la nómina y los servicios del mes en una sola hoja, con lo que realmente queda y el reparto entre socios.",
          en: "The month's sales, expenses, payroll and utilities on a single sheet, with what is really left and how it is split between partners.",
        },
      },
      {
        title: { es: "Conciliación de pagos", en: "Payment reconciliation" },
        text: {
          es: "La cuenta con tu proveedor, día por día, cruzada contra la de tu contabilidad para que las diferencias salgan con fecha y valor.",
          en: "Your account with your supplier, day by day, matched against your bookkeeping so every difference shows up with its date and amount.",
        },
      },
      {
        title: { es: "Auditoría de inventario", en: "Inventory audit" },
        text: {
          es: "Lo que dice el sistema contra lo que hay en bodega, producto por producto, con las diferencias en unidades y en dinero.",
          en: "What the system says against what is in the warehouse, product by product, with the differences in units and in money.",
        },
      },
      {
        title: { es: "Mejora de tu Excel actual", en: "Improving your current Excel" },
        text: {
          es: "Revisamos el archivo que ya usas, corregimos sus fórmulas, lo ordenamos y lo dejamos más fácil de llenar.",
          en: "We review the file you already use, fix its formulas, tidy it up and make it easier to fill in.",
        },
      },
      {
        title: { es: "Reportes y gráficos", en: "Reports and charts" },
        text: {
          es: "Resúmenes y gráficos listos para presentar, que se actualizan solos con lo que digitas.",
          en: "Summaries and charts ready to present, updated automatically from what you type in.",
        },
      },
    ],
  },
  deliverables: {
    title: { es: "Listo para usar desde el primer día.", en: "Ready to use from day one." },
    items: [
      {
        es: "Los libros de Excel terminados, con tus productos y tus datos de partida.",
        en: "The finished Excel workbooks, with your products and your starting data.",
      },
      {
        es: "Las celdas que se digitan marcadas en color: todo lo demás son fórmulas.",
        en: "The cells you type into marked in color: everything else is formulas.",
      },
      { es: "Una explicación de cómo se llena cada hoja.", en: "An explanation of how to fill in each sheet." },
      { es: "Rondas de revisión hasta su aprobación.", en: "Review rounds until it is approved." },
      { es: "30 días de garantía sobre nuestro trabajo.", en: "A 30-day warranty on our work." },
    ],
  },
  processFirstStep: {
    es: "Escuchamos cómo llevas hoy tus cuentas y qué quieres dejar de hacer a mano.",
    en: "We listen to how you keep your accounts today and what you want to stop doing by hand.",
  },
  faq: {
    title: { es: "Sobre tu Excel.", en: "About your Excel." },
    items: [
      {
        id: "instalar",
        question: { es: "¿Tengo que instalar algo?", en: "Do I need to install anything?" },
        answer: {
          es: "No. Todo funciona en el Excel que tu negocio ya tiene, sin programas adicionales.",
          en: "No. Everything works in the Excel your business already has, with no additional software.",
        },
      },
      {
        id: "mejorar-actual",
        question: { es: "¿Pueden mejorar el Excel que ya uso?", en: "Can you improve the Excel I already use?" },
        answer: {
          es: "Sí. Revisamos tu archivo y definimos si conviene corregirlo, reorganizarlo o rehacerlo. La recomendación y su alcance quedan claros antes de cotizar.",
          en: "Yes. We review your file and define whether it is better to fix it, reorganize it or rebuild it. The recommendation and its scope are clear before we quote.",
        },
      },
      {
        id: "sistema-completo",
        question: {
          es: "¿Y si más adelante necesito un sistema completo?",
          en: "What if I need a full system later on?",
        },
        answer: {
          es: "Lo que se ordena en Excel sirve de base. Cuando tu negocio lo pida, lo convertimos en un software a la medida.",
          en: "What we put in order in Excel becomes the foundation. When your business calls for it, we turn it into custom software.",
        },
      },
    ],
  },
  meta: {
    title: {
      es: "Soluciones en Excel a la medida — Kardenum",
      en: "Custom Excel solutions — Kardenum",
    },
    description: {
      es: "Inventario, cierre diario y de mes, conciliación y auditoría sobre el Excel que tu negocio ya usa, sin instalar programas. Cotiza tu Excel.",
      en: "Inventory, daily and monthly closing, reconciliation and audits on the Excel your business already uses, with nothing to install. Get a quote for your Excel.",
    },
    og: {
      es: { label: "II · Excel", lines: ["Soluciones en Excel"], accent: "a la medida." },
      en: { label: "II · Excel", lines: ["Excel solutions"], accent: "built for you." },
    },
  },
};

// Registro en `service-lines.ts` (va de segunda, después de Desarrollo):
//   id "excel" · numeral "II" · pathname "/servicios/excel" (en: "/en/services/excel")
//   name y shortName: "Excel" en los dos idiomas · subpages: []
//   summary es: "Inventario, cierres, conciliación y auditoría sobre el Excel que ya usas."
//   summary en: "Inventory, closings, reconciliation and audits on the Excel you already use."
//
// Cotizador, tipos de proyecto para la línea Excel:
//   es: Inventario y cierre diario · Cierre de mes · Conciliación de pagos · Auditoría de inventario · Mejorar mi Excel actual · Otro
//   en: Inventory and daily closing · Monthly closing · Payment reconciliation · Inventory audit · Improve my current Excel · Other
//
// Aviso en las páginas de Excel (misma mecánica que el de Minecraft y el de Discord):
//   es: "Kardenum no está afiliado a Microsoft. Excel es una marca de Microsoft."
//   en: "Kardenum is not affiliated with Microsoft. Excel is a trademark of Microsoft."
