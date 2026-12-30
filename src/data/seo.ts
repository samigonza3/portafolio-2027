// ============================================================
// SEO: fuente única de títulos, descripciones y contenido estático
// de cada ruta. La usan dos consumidores:
//   1) RouteMeta.tsx (cambia title/description/canonical al navegar).
//   2) scripts/prerender.mjs (genera un HTML real por ruta en el build,
//      con contenido legible sin JavaScript para Google, ChatGPT,
//      Perplexity, etc.).
// Para publicar una página nueva: agrégala a PAGES, súmale su <Route>
// en App.tsx y vuelve a hacer build. El sitemap se genera solo.
// Los posts del blog salen de posts.ts, no hay que tocarlos aquí.
// ============================================================
import { MENTORIA, BLUEPRINT, GRUPO_NOMBRE } from './oferta';

export const SITE_URL = 'https://samuelgonzalez.org';
export const SITE_NAME = 'Samuel González';
export const DEFAULT_DESCRIPTION =
  'Samuel González, Paid Media & Data Analyst en Cali, Colombia. Google Ads, Meta Ads, TikTok Ads, analítica de datos, desarrollo web y mentoría para vender en internet.';

export type PageKind = 'home' | 'blog' | 'landing' | 'tool' | 'hub' | 'legal' | 'utility';

export interface PageSeo {
  path: string;
  title: string;
  description: string;
  kind: PageKind;
  h1: string;
  /** HTML estático (sin JS) que ve el rastreador antes de que cargue React. */
  body: string;
  noindex?: boolean;
  /** Si la ruta es un alias, apunta a la URL canónica real. */
  canonicalPath?: string;
  lastmod: string;
  priority: string;
  changefreq: string;
  /** Solo kind 'tool': datos para el schema WebApplication. */
  tool?: { name: string; category: string };
  /** Solo landings: genera FAQPage y Service. */
  faq?: 'dropshipping' | 'mentoria';
  service?: { name: string; price: string; currency: string };
}

const LASTMOD = '2026-10-24';

export const PAGES: PageSeo[] = [
  {
    path: '/',
    kind: 'home',
    title: 'Samuel González | Marketing Digital, Data y Desarrollo Web',
    description:
      'Samuel González, Paid Media & Data Analyst en Cali, Colombia. +15 años en Google Ads, Meta Ads y TikTok Ads, analítica de datos, desarrollo web y mentoría para vender en internet.',
    h1: 'Samuel González: Data, Marketing y Código',
    lastmod: '2026-11-22',
    priority: '1.0',
    changefreq: 'weekly',
    body: `
<p>Soy Samuel González, Paid Media &amp; Data Analyst con base en Cali, Colombia. Llevo más de 15 años conectando adquisición pagada, analítica de datos y desarrollo web para marcas nacionales e internacionales.</p>
<h2>Servicios</h2>
<h3>Data Science</h3><p>Análisis predictivo, Machine Learning y visualización de datos para impulsar decisiones basadas en datos.</p>
<h3>Marketing Digital</h3><p>Estrategias SEM, Social Media Marketing, Growth CRO y análisis de métricas para maximizar tu presencia digital en Google Ads, Meta Ads, TikTok Ads y Microsoft Advertising.</p>
<h3>Desarrollo Full Stack</h3><p>Desarrollo web de punta a punta con las últimas tecnologías.</p>
<h2>Experiencia</h2>
<p>Actualmente lidero la ejecución de TikTok Ads y apoyo campañas de Meta y Microsoft Advertising en IFMG (Interactive Financial Marketing Group). Antes trabajé como Paid Media Specialist en Telefónica Hispam y UNICEF Colombia, y CRO Growth Hacker en Banco de Occidente.</p>
<h2>Docencia</h2>
<p>Enseño visualización de datos en la Universidad de San Buenaventura Cali y Manejo de Plataformas Digitales en la Universidad Icesi.</p>
<h2>Empieza por aquí</h2>
<ul>
<li><a href="/vender-en-internet">Vender en internet: grupo gratis, Blueprint y mentoría 1 a 1</a></li>
<li><a href="/empieza-aqui-tu-mentoria">Mentoría privada 1 a 1 para vender en internet</a></li>
<li><a href="https://academy.samuelgonzalez.org">SG Academy: cursos de paid media, datos y ecommerce</a></li>
<li><a href="/diagnostico">Diagnóstico gratuito para vender en internet</a></li>
<li><a href="/herramientas">Herramientas gratuitas de marketing e IA</a></li>
<li><a href="/blog">Blog sobre paid media, datos, ecommerce y dropshipping</a></li>
<li><a href="/google-ads-checklist">Checklist gratuito de Google Ads</a></li>
</ul>`,
  },
  {
    path: '/vender-en-internet',
    kind: 'landing',
    title: 'Vender en internet sin dejar tu trabajo | Samuel González',
    description:
      `Elige qué vender, sea un producto físico, una artesanía, un producto digital o un servicio, y sigue 10 etapas en orden. Grupo gratis, Blueprint de ${BLUEPRINT.precio} y mentoría 1 a 1.`,
    h1: 'Aprende a vender en internet un producto o un servicio sin dejar tu trabajo',
    lastmod: LASTMOD,
    priority: '0.9',
    changefreq: 'monthly',
    faq: 'dropshipping',
    body: `
<p>Más de 40 páginas que te enseñarán desde cero a construir tus propios ingresos adicionales.</p>
<h2>Tres formas de empezar</h2>
<h3>1. Grupo ${GRUPO_NOMBRE} (gratis)</h3><p>Un grupo de WhatsApp para preguntar lo básico sin pena, recibir una lección por semana y enterarte de las clases en vivo. Es el lugar para quien todavía no sabe qué vender.</p>
<h3>2. ${BLUEPRINT.nombre} (${BLUEPRINT.precio}, pago único)</h3><p>Una guía de 40 páginas y un mapa resumido en una imagen. Te dice en qué orden hacer las cosas, desde elegir qué vender hasta medir tus primeras ventas. Pagas por llave Bre-B y te lo envío el mismo día que confirmo tu pago.</p>
<h3>3. Mentoría 1 a 1 (${MENTORIA.precio} COP ${MENTORIA.periodo}, ${MENTORIA.precioUsd})</h3><p>${MENTORIA.horasMes} horas al mes conmigo para revisar tu sistema, tus números y tus tareas. Hay ${MENTORIA.cupos} cupos. <a href="/empieza-aqui-tu-mentoria">Ver la mentoría</a>.</p>
<h2>Qué hay dentro del Blueprint</h2>
<p>Etapa 00: qué voy a vender, entre producto físico, artesanía, producto digital o servicio. Etapas 01 a 04: si estás listo, tu oferta y tu precio, tu marca y dónde te van a comprar. Etapas 05 y 06: contenido y marketing. Etapas 07 a 09: confirmar cada venta, acompañar al cliente y entregar bien. Etapa 10: cómo multiplicar lo que ya funciona. Al final: los números del negocio, un plan de 4 semanas y una lista para revisar antes de publicar.</p>
<h2>Quién es Samuel González</h2>
<p>Más de 15 años en marketing digital, ecommerce y desarrollo web, y operador de sus propias tiendas en Colombia. Magíster en Tecnologías de la Información para la Analítica de Datos de la Universidad de San Buenaventura Cali. Ha trabajado con Telefónica Hispam, UNICEF Colombia, Banco de Occidente y Smartmuscle Lab, y ha dado clase en la Universidad Icesi, la Universidad de San Buenaventura Cali y Partners Academy.</p>
<p>Entre abril y septiembre de 2026 sus tiendas generaron 4.305 pedidos de producto físico.</p>
<p>Este material es educativo. No promete ingresos: el resultado depende de tu oferta, tu ejecución y tu constancia.</p>`,
  },
  {
    path: '/empieza-aqui-tu-mentoria',
    kind: 'landing',
    title: 'Mentoría Privada 1 a 1 para Vender en Internet | Samuel González',
    description: `Acompañamiento 1 a 1 para vender en internet un producto o un servicio: ${MENTORIA.horasMes} horas al mes, tareas, plan de entrenamiento y revisión de tus números. ${MENTORIA.precio} COP ${MENTORIA.periodo}.`,
    h1: 'Deja de probar solo. Vende en internet con acompañamiento',
    lastmod: LASTMOD,
    priority: '0.9',
    changefreq: 'monthly',
    faq: 'mentoria',
    service: { name: 'Mentoría privada 1 a 1 para vender en internet', price: String(MENTORIA.valorCop), currency: 'COP' },
    body: `
<p>${MENTORIA.horasMes} horas al mes conmigo para decidir qué probar, qué apagar y qué escalar con tus propios números, con tareas y un plan de entrenamiento hecho para lo que vendes, sea un producto o un servicio.</p>
<ul>
<li>Inversión: ${MENTORIA.precio} COP ${MENTORIA.periodo}, o ${MENTORIA.precioUsd} (${MENTORIA.precioHora} por hora)</li>
<li>${MENTORIA.horasMes} horas de sesiones privadas al mes, siempre 1 a 1 por videollamada</li>
<li>${MENTORIA.cupos} cupos al mes</li>
<li>Se renueva mes a mes, sin compromiso de varios meses</li>
</ul>
<p>Revisamos tu oferta, tus campañas de Meta y TikTok y tus números, y armamos un sistema para escalar. Si todavía no has vendido nada, la primera sesión se enfoca en elegir qué vender y montar la base correctamente.</p>
<p>No se garantizan resultados: dependen de tu oferta, tu mercado, tu ejecución y tu constancia. ¿Primera vez? Empieza con el <a href="/vender-en-internet">Blueprint Vender en Internet</a> o haz el <a href="/diagnostico">diagnóstico gratuito</a>.</p>`,
  },
  {
    path: '/diagnostico',
    kind: 'tool',
    title: 'Diagnóstico Gratis para Vender en Internet | Samuel González',
    description:
      'Responde según lo que vendes o quieres vender: producto, artesanía, algo digital o servicio. El diagnóstico calcula tu conversión, tu costo por venta y tu retorno, y te da un plan de 14 días para tu cuello de botella.',
    h1: 'Descubre qué te falta para vender en internet lo que ya sabes hacer',
    lastmod: LASTMOD,
    priority: '0.8',
    changefreq: 'monthly',
    tool: { name: 'Diagnóstico para Vender en Internet (Ruta Clara)', category: 'BusinessApplication' },
    body: `
<p>Cuéntame qué haces y en qué punto estás. En unos 4 minutos sabrás qué resolver primero y tendrás un plan de 14 días para avanzar sin dejar tu trabajo. Es gratis.</p>
<p>Si ya vendes, respondes sobre lo que vendes, tus visitas, ventas, pauta, herramientas y habilidades. El diagnóstico calcula tu conversión, tu costo por venta y tu retorno, y te dice dónde está tu cuello de botella real.</p>
<ul><li>13 a 17 preguntas según tu etapa</li><li>4 minutos con números aproximados</li><li>Plan de 14 días para tu punto más débil</li></ul>
<p>Gratis. Si luego quieres acompañamiento, mira la <a href="/empieza-aqui-tu-mentoria">mentoría privada</a>.</p>`,
  },
  {
    path: '/recursos/ruta-clara',
    kind: 'tool',
    canonicalPath: '/diagnostico',
    title: 'Diagnóstico Gratis para Vender en Internet | Samuel González',
    description:
      'Responde según lo que vendes o quieres vender: producto, artesanía, algo digital o servicio. El diagnóstico calcula tu conversión, tu costo por venta y tu retorno, y te da un plan de 14 días para tu cuello de botella.',
    h1: 'Diagnóstico para Vender en Internet',
    lastmod: LASTMOD,
    priority: '0.1',
    changefreq: 'yearly',
    body: '<p>Esta herramienta vive en <a href="/diagnostico">/diagnostico</a>.</p>',
  },
  {
    path: '/herramientas',
    kind: 'hub',
    title: 'Herramientas Gratuitas de Marketing y Ventas en Internet | Samuel González',
    description:
      'Herramientas gratuitas: Documentos Fundacionales con IA, diagnóstico para vender en internet, convertidor de imágenes a WebP, lector de texto a voz y checklist de Google Ads.',
    h1: 'Herramientas gratuitas para marketing y ventas en internet',
    lastmod: LASTMOD,
    priority: '0.8',
    changefreq: 'monthly',
    body: `
<p>Utilidades que uso y construyo para mi trabajo en paid media, datos y ecommerce. Todas son gratuitas.</p>
<ul>
<li><a href="/herramientas/foundational-docs">Documentos Fundacionales con IA</a>: genera los 4 documentos de tu marca.</li>
<li><a href="/diagnostico">Diagnóstico para Vender en Internet</a>: descubre qué frena tus ventas, vendas un producto o un servicio.</li>
<li><a href="https://webp-converter.samuelgonzalez.org/">WiPi Converter</a>: convierte tus imágenes a WebP gratis.</li>
<li><a href="/herramientas/text-reader">Lector de Texto</a>: convierte cualquier texto a voz con controles de reproducción.</li>
<li><a href="/google-ads-checklist">Google Ads ROAS+ Checklist</a>: 21 elementos críticos para campañas rentables.</li>
</ul>`,
  },
  {
    path: '/herramientas/foundational-docs',
    kind: 'tool',
    title: 'Documentos Fundacionales con IA: Generador Gratis | Samuel González',
    description:
      'Herramienta gratuita que genera tu prompt para crear los 4 Documentos Fundacionales de tu marca con IA: Deep Research, Avatar, Offer y Necessary Beliefs.',
    h1: 'Tu próximo anuncio empieza en 4 documentos',
    lastmod: LASTMOD,
    priority: '0.8',
    changefreq: 'monthly',
    tool: { name: 'Generador de Documentos Fundacionales con IA', category: 'BusinessApplication' },
    body: `
<h2>¿Qué es un documento fundacional?</h2>
<p>Es una hoja donde queda escrito lo que tu negocio ya sabe: contra quién compite, a quién le vende, qué ofrece y qué dudas resuelve.</p>
<h2>Por qué tenerlos en un Proyecto de Claude</h2>
<p>Claude no conoce tu negocio hasta que se lo cuentas. Si subes tus 4 documentos a un Proyecto, los usa como contexto en cada chat y no tienes que explicarle todo otra vez.</p>
<p>Los Documentos Fundacionales ponen en orden tu mercado, tu cliente, tu oferta y las dudas que frenan la compra, para que escribas con evidencia y no a ciegas. Son 4:</p>
<ol><li>Investigación de mercado (Deep Research): ¿dónde hay un hueco?</li><li>Cliente ideal (Avatar): ¿a quién le duele?</li><li>Oferta (Offer): ¿qué le vas a dar?</li><li>Creencias necesarias (Necessary Beliefs): ¿qué debe creer para comprar?</li></ol>
<p>Respondes 23 preguntas y recibes un solo prompt, listo para pegar en un Proyecto de Claude, que genera los 4 documentos. Gratis y sin registro, para un producto o un servicio.</p>`,
  },
  {
    path: '/herramientas/text-reader',
    kind: 'tool',
    title: 'Lector de Texto a Voz Gratis (PDF y texto) | Samuel González',
    description:
      'Sube un archivo o pega tu texto y escúchalo en voz alta con controles de reproducción. Lector de texto a voz gratuito para PDF y texto.',
    h1: 'TextReader: lector de texto a voz',
    lastmod: LASTMOD,
    priority: '0.7',
    changefreq: 'monthly',
    tool: { name: 'TextReader, lector de texto a voz', category: 'UtilitiesApplication' },
    body: `
<p>Sube un archivo (incluye PDF) o pega tu texto y te lo leo en voz alta, con controles de reproducción. Gratis. Más herramientas en <a href="/herramientas">/herramientas</a>.</p>`,
  },
  {
    path: '/google-ads-checklist',
    kind: 'tool',
    title: 'Google Ads ROAS+ Checklist: 21 Puntos para Campañas Rentables | Samuel González',
    description:
      'Checklist gratuito de 21 elementos críticos para auditar y optimizar tus campañas de Google Ads y mejorar el ROAS.',
    h1: 'Google Ads ROAS+ Checklist: 21 elementos críticos para campañas rentables',
    lastmod: LASTMOD,
    priority: '0.7',
    changefreq: 'monthly',
    tool: { name: 'Google Ads ROAS+ Checklist', category: 'BusinessApplication' },
    body: `
<p>Checklist interactivo con 21 elementos críticos para auditar y optimizar tus campañas de Google Ads y aumentar el retorno sobre la inversión publicitaria (ROAS). Gratis.</p>
<p>¿Quieres ayuda implementando la estrategia? <a href="/#contacto">Escríbeme</a>. Más herramientas en <a href="/herramientas">/herramientas</a>.</p>`,
  },
  {
    path: '/recursos/google-ads-checklist',
    kind: 'tool',
    canonicalPath: '/google-ads-checklist',
    title: 'Google Ads ROAS+ Checklist: 21 Puntos para Campañas Rentables | Samuel González',
    description:
      'Checklist gratuito de 21 elementos críticos para auditar y optimizar tus campañas de Google Ads y mejorar el ROAS.',
    h1: 'Google Ads ROAS+ Checklist',
    lastmod: LASTMOD,
    priority: '0.1',
    changefreq: 'yearly',
    body: '<p>Esta herramienta vive en <a href="/google-ads-checklist">/google-ads-checklist</a>.</p>',
  },
  {
    path: '/blog',
    kind: 'blog',
    title: 'Blog de Paid Media, Datos y Dropshipping | Samuel González',
    description:
      'Ideas prácticas sobre paid media, Meta Ads, analítica, ecommerce y dropshipping, escritas por Samuel González desde la operación real.',
    h1: 'Blog: paid media, datos, ecommerce y dropshipping',
    lastmod: LASTMOD,
    priority: '0.9',
    changefreq: 'weekly',
    body: '', // el prerender inserta aquí el listado de artículos
  },
  {
    path: '/privacidad',
    kind: 'legal',
    title: 'Política de Privacidad | Samuel González',
    description: 'Cómo se recolectan, usan y protegen tus datos personales en samuelgonzalez.org.',
    h1: 'Política de Privacidad',
    lastmod: LASTMOD,
    priority: '0.2',
    changefreq: 'yearly',
    body: '<p>Cómo se recolectan, usan y protegen tus datos personales en samuelgonzalez.org.</p>',
  },
  {
    path: '/terminos',
    kind: 'legal',
    title: 'Términos y Condiciones | Samuel González',
    description: 'Condiciones de uso del sitio, sus herramientas gratuitas y servicios.',
    h1: 'Términos y Condiciones',
    lastmod: LASTMOD,
    priority: '0.2',
    changefreq: 'yearly',
    body: '<p>Condiciones de uso del sitio, sus herramientas gratuitas y servicios.</p>',
  },
  {
    path: '/gracias',
    kind: 'utility',
    noindex: true,
    title: 'Gracias por escribirme | Samuel González',
    description: DEFAULT_DESCRIPTION,
    h1: 'Gracias por escribirme',
    lastmod: LASTMOD,
    priority: '0.0',
    changefreq: 'yearly',
    body: '<p>Recibí tu mensaje. Te responderé pronto.</p>',
  },
  {
    path: '/reservar-espacio',
    kind: 'utility',
    noindex: true,
    title: 'Reservar un espacio | Samuel González',
    description: 'Agenda una sesión 1:1 con Samuel González: mentoría, consultoría o clase de marketing digital.',
    h1: 'Reservar un espacio',
    lastmod: LASTMOD,
    priority: '0.0',
    changefreq: 'yearly',
    body: '<p>Agenda una sesión 1:1 con Samuel González.</p>',
  },
  {
    path: '/admin/calendario',
    kind: 'utility',
    noindex: true,
    title: 'Admin · Calendario | Samuel González',
    description: DEFAULT_DESCRIPTION,
    h1: 'Admin · Calendario',
    lastmod: LASTMOD,
    priority: '0.0',
    changefreq: 'yearly',
    body: '',
  },
];

export const PAGE_BY_PATH: Record<string, PageSeo> = Object.fromEntries(PAGES.map((p) => [p.path, p]));
