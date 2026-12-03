import type { Localized } from "../i18n/locales";
import type { AppPathname } from "../routes";
import type { Faq, ProcessStep, ServiceLineId } from "./types";

/**
 * A chip of a line screen of the home page: a service of the line. It leads to the page of that
 * service when it is public and, until then (or when the service has no page), to the services
 * of the page of its line (spec 014, RF-52).
 */
export type HomeChip = { readonly label: Localized<string>; readonly subpage?: AppPathname };

/**
 * What each line says on its screen of the home page (docs/handoff/ronda-5/BRIEF-RONDA-5.md,
 * "Textos nuevos del inicio"): the title is the search of the line, and the sentence replaces,
 * only here, the short one of service-lines.ts. `quote` is the label of the main button of the
 * page of the line (its hero.cta; content.test.ts checks they are the same). The English says
 * "month-end closing" where the brief said "monthly closing" (spec 014, decision 19).
 */
export const homeLines: Record<ServiceLineId, { readonly title: Localized<string>; readonly text: Localized<string>; readonly quote: Localized<string>; /** A community line is quoted on Discord, like its page: its button leads there, not to the quote form. */ readonly community?: true; readonly view: Localized<string>; readonly chips: readonly HomeChip[] }> = {
  desarrollo: {
    title: { es: "Desarrollo web", en: "Web development" },
    text: {
      es: "Sitios web, tiendas online, aplicaciones web y software a la medida. El código fuente siempre es tuyo.",
      en: "Websites, online stores, web apps and custom software. The source code is always yours.",
    },
    quote: { es: "Cotizar proyecto", en: "Get a quote" },
    view: { es: "Ver desarrollo", en: "View development" },
    chips: [
      { label: { es: "Sitios web", en: "Websites" } },
      { label: { es: "Tiendas online", en: "Online stores" }, subpage: "/servicios/desarrollo/tiendas-online" },
      { label: { es: "Aplicaciones web", en: "Web apps" } },
      { label: { es: "Software a la medida", en: "Custom software" }, subpage: "/servicios/desarrollo/software-a-la-medida" },
    ],
  },
  excel: {
    title: { es: "Soluciones en Excel", en: "Excel solutions" },
    text: {
      es: "Mejoramos el Excel que ya usas o armamos uno a la medida: inventario diario, cierre de mes, conciliación y auditoría. Funciona en el Excel que ya tienes, sin instalar nada.",
      en: "We improve the Excel you already use or build one around you: daily inventory, month-end closing, reconciliation and audits. It works in the Excel you already have, with nothing to install.",
    },
    quote: { es: "Cotizar Excel", en: "Get an Excel quote" },
    view: { es: "Ver Excel", en: "View Excel" },
    chips: [
      { label: { es: "Inventario y cierre diario", en: "Inventory and daily closing" } },
      { label: { es: "Cierre de mes", en: "Month-end closing" } },
      { label: { es: "Conciliación de pagos", en: "Payment reconciliation" } },
      { label: { es: "Auditoría de inventario", en: "Inventory audit" } },
    ],
  },
  diseno: {
    title: { es: "Diseño de marca", en: "Brand design" },
    text: {
      es: "Identidad visual, piezas para redes, presentaciones y catálogos, con archivos editables.",
      en: "Brand identity, social media pieces, presentations and catalogs, with editable files.",
    },
    quote: { es: "Cotizar diseño", en: "Get a design quote" },
    view: { es: "Ver diseño", en: "View design" },
    chips: [
      { label: { es: "Identidad visual", en: "Brand identity" } },
      { label: { es: "Piezas para redes", en: "Social media pieces" } },
      { label: { es: "Presentaciones", en: "Presentations" } },
      { label: { es: "Catálogos", en: "Catalogs" } },
    ],
  },
  video: {
    title: { es: "Video y animación", en: "Video and animation" },
    text: {
      es: "Edición de video, motion graphics y animación 2D, en el formato de cada red.",
      en: "Video editing, motion graphics and 2D animation, in each platform's format.",
    },
    quote: { es: "Cotizar video", en: "Get a video quote" },
    view: { es: "Ver video y animación", en: "View video and animation" },
    chips: [
      { label: { es: "Edición de video", en: "Video editing" } },
      { label: { es: "Motion graphics", en: "Motion graphics" } },
      { label: { es: "Animación 2D", en: "2D animation" } },
    ],
  },
  minecraft: {
    title: { es: "Servidores de Minecraft", en: "Minecraft servers" },
    text: {
      es: "Plugins a la medida, configuración de servidores y networks, launchers y tiendas Tebex.",
      en: "Custom plugins, server and network setup, launchers and Tebex stores.",
    },
    quote: { es: "Cotizar por Discord", en: "Get a quote on Discord" },
    community: true,
    view: { es: "Ver Minecraft", en: "View Minecraft" },
    chips: [
      { label: { es: "Plugins", en: "Plugins" }, subpage: "/servicios/minecraft/plugins" },
      { label: { es: "Servidores y networks", en: "Servers and networks" }, subpage: "/servicios/minecraft/servidores" },
      { label: { es: "Tiendas Tebex", en: "Tebex stores" }, subpage: "/servicios/minecraft/tebex" },
      { label: { es: "Launchers", en: "Launchers" } },
    ],
  },
  discord: {
    title: { es: "Bots de Discord", en: "Discord bots" },
    text: {
      es: "Bots a la medida, configuración de servidores, sistemas de tickets y seguridad.",
      en: "Custom bots, server setup, ticket systems and security.",
    },
    quote: { es: "Cotizar por Discord", en: "Get a quote on Discord" },
    community: true,
    view: { es: "Ver Discord", en: "View Discord" },
    chips: [
      { label: { es: "Bots a la medida", en: "Custom bots" }, subpage: "/servicios/discord/bots" },
      { label: { es: "Configuración de servidores", en: "Server setup" } },
      { label: { es: "Tickets", en: "Tickets" } },
      { label: { es: "Seguridad", en: "Security" } },
    ],
  },
};

/** One row of "Qué podemos hacer por tu proyecto": a service, what it is, and the page it leads to. */
export type HomeService = {
  readonly title: Localized<string>;
  readonly text: Localized<string>;
  readonly line: ServiceLineId;
  /** Its own page, once public; until then the row leads to the page of its line. */
  readonly subpage?: AppPathname;
};

/** The eight services of the home page, in the order of the brief of round 5. */
export const homeServices: readonly HomeService[] = [
  {
    title: { es: "Sitios web", en: "Websites" },
    text: { es: "La presencia oficial de tu negocio: quién eres, qué ofreces y cómo contactarte.", en: "Your business's official presence: who you are, what you offer and how to reach you." },
    line: "desarrollo",
  },
  {
    title: { es: "Tiendas online", en: "Online stores" },
    text: { es: "Catálogo, carrito y pagos en un mismo lugar.", en: "Catalog, cart and payments in one place." },
    line: "desarrollo",
    subpage: "/servicios/desarrollo/tiendas-online",
  },
  {
    title: { es: "Aplicaciones y software a la medida", en: "Custom apps and software" },
    text: { es: "Plataformas y sistemas para operar, gestionar y ordenar procesos.", en: "Platforms and systems to operate, manage and organize processes." },
    line: "desarrollo",
    subpage: "/servicios/desarrollo/software-a-la-medida",
  },
  {
    title: { es: "Soluciones en Excel", en: "Excel solutions" },
    text: {
      es: "Inventario diario, cierre de mes, conciliación y auditoría sobre el Excel que ya usas.",
      en: "Daily inventory, month-end closing, reconciliation and audits on the Excel you already use.",
    },
    line: "excel",
  },
  {
    title: { es: "Identidad visual y piezas gráficas", en: "Brand identity and graphic pieces" },
    text: { es: "Marca, piezas para redes, presentaciones y catálogos.", en: "Branding, social media pieces, presentations and catalogs." },
    line: "diseno",
  },
  {
    title: { es: "Edición de video y animación 2D", en: "Video editing and 2D animation" },
    text: { es: "Videos, motion graphics y animación para redes y marcas.", en: "Videos, motion graphics and animation for social media and brands." },
    line: "video",
  },
  {
    title: { es: "Plugins y servidores de Minecraft", en: "Minecraft plugins and servers" },
    text: { es: "Plugins, servidores y networks, launchers y tiendas Tebex.", en: "Plugins, servers and networks, launchers and Tebex stores." },
    line: "minecraft",
  },
  {
    title: { es: "Bots y servidores de Discord", en: "Discord bots and servers" },
    text: { es: "Bots, roles y permisos, tickets y seguridad.", en: "Bots, roles and permissions, tickets and security." },
    line: "discord",
  },
];

/** The questions the home page shows, of the seven general ones, in the order of the brief of round 5. The first one is open. */
export const homeFaqIds = ["que-necesito", "mejorar-sitio", "software-a-la-medida", "garantia"] as const;

/**
 * The texts of the home page that are not part of a list (docs/handoff/ronda-5/BRIEF-RONDA-5.md,
 * "Textos nuevos del inicio"). They live here, with the rest of its content, and not in the
 * interface messages: the home page is drawn by a client component (home-main.tsx), which takes
 * its texts from the code it is bundled with, and the messages never reach the browser.
 * `servicesId` and `quoteId` are the anchors of the services of a line page and of the quote
 * form, the same ones the messages name (content.test.ts checks it).
 */
export const homeTexts = {
  heroTitle: { es: "Software, diseño y video.", en: "Software, design and video." },
  heroTitleAccent: { es: "Un solo estudio.", en: "One studio." },
  heroText: { es: "Un estudio para llevar tu proyecto de la idea a algo que puedas mostrar con orgullo. Escuchamos, proponemos y construimos contigo cada parte.", en: "A studio to take your project from an idea to something you can show with pride. We listen, propose and build every part with you." },
  heroScroll: { es: "Desliza para explorar", en: "Scroll to explore" },
  indexLabel: { es: "Líneas de servicio", en: "Service lines" },
  workLabel: { es: "Proyectos", en: "Projects" },
  workTitle: { es: "Trabajo reciente.", en: "Recent work." },
  workAll: { es: "Ver todos los proyectos", en: "View all projects" },
  viewProject: { es: "Ver proyecto", en: "View project" },
  studioLabel: { es: "El estudio", en: "The studio" },
  studioTitle: { es: "Qué podemos hacer por tu proyecto.", en: "What we can do for your project." },
  studioText: {
    es: "Kardenum es un estudio independiente de desarrollo web, diseño, video y animación, con soluciones en Excel y servicios para Minecraft y Discord. Trabajamos en español y en inglés, y cada proyecto se cotiza a la medida.",
    en: "Kardenum is an independent studio for web development, design, video and animation, with Excel solutions and services for Minecraft and Discord. We work in Spanish and English, and every project is quoted to measure.",
  },
  studioLink: { es: "Explorar todos los servicios", en: "Explore all services" },
  processLabel: { es: "Proceso", en: "Process" },
  processTitle: { es: "Cómo trabajamos.", en: "How we work." },
  stepLabel: { es: "Paso", en: "Step" },
  faqLabel: { es: "Antes de empezar", en: "Before we start" },
  faqTitle: { es: "Preguntas frecuentes.", en: "Frequently asked questions." },
  faqLink: { es: "Ver todas las preguntas", en: "View all questions" },
  servicesId: { es: "servicios", en: "services" },
  quoteId: { es: "cotizador", en: "quote" },
} as const satisfies Record<string, Localized<string>>;

/**
 * The texts of the closing band, as the home page needs them: a copy of the interface messages
 * (ContactCta and Channels), which never reach the browser, where the home page is drawn.
 * content.test.ts fails if a copy and its message stop saying the same.
 */
export const homeClosing = {
  id: { es: "contacto", en: "contact" },
  label: { es: "Contacto", en: "Contact" },
  title: { es: "Hablemos de tu proyecto.", en: "Let's talk about your project." },
  titleAccent: { es: "tu proyecto.", en: "your project." },
  lead: { es: "No necesitas tenerlo todo definido. Cuéntanos la idea y te ayudamos a darle forma.", en: "You don't need to have it all figured out. Tell us the idea and we'll help you shape it." },
  text: { es: "Elige el canal de tu preferencia. Analizamos tu solicitud y respondemos con una cotización a la medida.", en: "Choose the channel you prefer. We review your request and reply with a quote made to fit." },
  faq: { es: "¿Tienes dudas? Ver preguntas frecuentes", en: "Any questions? Read the FAQ" },
  quote: { es: "Cotizar proyecto", en: "Get a quote" },
  channelsLabel: { es: "¿Prefieres conversar primero?", en: "Prefer to talk first?" },
  whatsappAction: { es: "Escríbenos por WhatsApp", en: "Message us on WhatsApp" },
  discordAction: { es: "Únete al servidor del estudio", en: "Join the studio's server" },
  whatsappChannel: { es: "WhatsApp", en: "WhatsApp" },
  discordChannel: { es: "Discord", en: "Discord" },
  emailChannel: { es: "Correo", en: "Email" },
  pendingChannels: { es: "Canales por activar", en: "Channels coming soon" },
} as const satisfies Record<string, Localized<string>>;

/** How we work, in four steps (texts approved in docs/handoff/docs/textos-sitio.md). */
export const processSteps: readonly ProcessStep[] = [
  {
    number: "01",
    title: { es: "Nos cuentas", en: "You tell us" },
    text: {
      es: "Escuchamos tu idea y qué quieres lograr.",
      en: "We listen to your idea and what you want to achieve.",
    },
  },
  {
    number: "02",
    title: { es: "Cotización", en: "Quote" },
    text: {
      es: "Revisamos los requerimientos y te enviamos una propuesta a la medida.",
      en: "We review the requirements and send you a proposal made to fit.",
    },
  },
  {
    number: "03",
    title: { es: "Producción", en: "Production" },
    text: {
      es: "Trabajamos con revisiones hasta dejarlo listo.",
      en: "We work in review rounds until it is ready.",
    },
  },
  {
    number: "04",
    title: { es: "Entrega", en: "Delivery" },
    text: {
      es: "Recibes el proyecto listo para usar y respaldado por 30 días de garantía.",
      en: "You receive the project ready to use, backed by a 30-day warranty.",
    },
  },
];

/**
 * General questions, shown on the home page (approved in docs/handoff/docs/plan-sitio-web.md §4).
 * Prices, deadlines and payments are not here: they are defined with each client in the quote.
 */
export const homeFaqs: readonly Faq[] = [
  {
    id: "sitio-web",
    question: { es: "¿Qué es un sitio web?", en: "What is a website?" },
    answer: {
      es: "Es la presencia oficial de tu empresa en internet. Presenta quién eres, qué ofreces y por qué elegirte, y convierte esa primera impresión en un contacto. Es el punto de partida para toda empresa que necesita ser encontrada y tomada en serio.",
      en: "It is your company's official presence on the internet. It presents who you are, what you offer and why to choose you, and turns that first impression into a contact. It is the starting point for any company that needs to be found and taken seriously.",
    },
  },
  {
    id: "tienda-online",
    question: { es: "¿Qué es una tienda online?", en: "What is an online store?" },
    answer: {
      es: "Es un sitio web preparado para vender. Reúne catálogo, carrito y medios de pago en un mismo lugar, de modo que tu cliente puede comprar en cualquier momento y sin intermediarios. Es la opción indicada cuando el producto se puede elegir y pagar sin asesoría previa.",
      en: "It is a website built to sell. It brings catalog, cart and payment methods together in one place, so your customer can buy at any time and without intermediaries. It is the right choice when the product can be chosen and paid for without prior advice.",
    },
  },
  {
    id: "aplicacion-web",
    question: { es: "¿Qué es una aplicación web?", en: "What is a web application?" },
    answer: {
      es: "Es una plataforma que funciona desde el navegador y a la que cada persona entra con su propia cuenta. No está hecha para informar, sino para operar: reservar, gestionar, consultar o hacer seguimiento. Es la opción indicada cuando tus clientes o tu equipo necesitan hacer algo, y no solo leer.",
      en: "It is a platform that runs in the browser, where each person signs in with their own account. It is not made to inform but to operate: booking, managing, looking things up or tracking. It is the right choice when your customers or your team need to do something, not just read.",
    },
  },
  {
    id: "software-a-la-medida",
    question: { es: "¿Qué es un software a la medida?", en: "What is custom software?" },
    answer: {
      es: "Es un sistema construido alrededor de la forma en que opera tu empresa, y no al revés. Ordena procesos internos como inventario, facturación o logística, y reemplaza hojas de cálculo y tareas manuales por una sola herramienta confiable. Es la opción indicada cuando ningún programa del mercado se ajusta a tu operación.",
      en: "It is a system built around the way your company operates, not the other way around. It organizes internal processes such as inventory, invoicing or logistics, and replaces spreadsheets and manual tasks with a single reliable tool. It is the right choice when no off-the-shelf program fits your operation.",
    },
  },
  {
    id: "que-necesito",
    question: {
      es: "No tengo claro qué necesito. ¿Me pueden ayudar?",
      en: "I am not sure what I need. Can you help me?",
    },
    answer: {
      es: "Sí, y es lo habitual. Antes de proponer una solución entendemos el objetivo de tu empresa. A partir de ahí recomendamos el tipo de proyecto que realmente conviene, aunque resulte más sencillo de lo que tenías en mente.",
      en: "Yes, and that is the usual case. Before proposing a solution we understand your company's goal. From there we recommend the type of project that truly fits, even if it turns out simpler than what you had in mind.",
    },
  },
  {
    id: "mejorar-sitio",
    question: {
      es: "Ya tengo un sitio web. ¿Lo pueden mejorar?",
      en: "I already have a website. Can you improve it?",
    },
    answer: {
      es: "Sí. Hacemos un diagnóstico de lo que existe y definimos si conviene optimizarlo, reestructurarlo o reconstruirlo. La recomendación y su alcance quedan claros antes de cotizar.",
      en: "Yes. We assess what exists and define whether it is best to optimize, restructure or rebuild it. The recommendation and its scope are clear before quoting.",
    },
  },
  {
    id: "garantia",
    question: { es: "¿Qué cubre la garantía?", en: "What does the warranty cover?" },
    answer: {
      es: "Todo proyecto tiene 30 días de garantía. En ese periodo corregimos sin costo cualquier falla atribuible a nuestro trabajo. Las fallas de origen externo también se atienden, mediante una cotización nueva.",
      en: "Every project has a 30-day warranty. During that period we fix, at no cost, any fault attributable to our work. Faults of external origin are also handled, through a new quote.",
    },
  },
];
