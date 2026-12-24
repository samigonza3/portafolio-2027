import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BLUEPRINT,
  GRUPO_NOMBRE,
  MENTORIA,
  WHATSAPP_LINK,
  WHATSAPP_SAMUEL,
} from '../data/oferta';
import { FAQS_DROPSHIPPING as FAQS } from '../data/faqs';
import { teaching } from '../data/trayectoria';
import { ArrowRight, MessageCircle, BookOpen, Video, Linkedin, Wallet, X, ZoomIn, Compass, RotateCcw, Check } from 'lucide-react';

// ============================================================
// Página de la oferta: Vender en internet sin dejar tu trabajo.
// Escalera: grupo gratis, Blueprint Vender en Internet (pago por
// llave Bre-B con comprobante por WhatsApp) y mentoría 1 a 1.
// Tono neutral (carril B): es la página a la que llega la pauta.
// ============================================================

const waLink = (text: string) =>
  `https://wa.me/${WHATSAPP_SAMUEL}?text=${encodeURIComponent(text)}`;

const BUY_LINK = waLink(`Hola Samuel, quiero el ${BLUEPRINT.nombre}`);
const RECEIPT_LINK = waLink('Hola Samuel, ya pagué el Blueprint. Te envío mi comprobante.');

const track = (name: string) => window.gtag?.('event', name, { page: 'vender-en-internet' });

const STAGES = [
  {
    label: 'Etapa 00.',
    text: '¿Qué voy a vender? Eliges entre producto físico, artesanía, producto digital o servicio, con una tabla para decidir con números y no con ganas.',
  },
  {
    label: 'Etapas 01 a 04.',
    text: 'Si estás listo, tu oferta y tu precio, tu marca y dónde te van a comprar.',
  },
  { label: 'Etapas 05 y 06.', text: 'Contenido y marketing para llegar a las personas correctas.' },
  { label: 'Etapas 07 a 09.', text: 'Confirmar cada venta, acompañar al cliente y entregar bien.' },
  { label: 'Etapa 10.', text: 'Cómo multiplicar lo que ya funciona.' },
  {
    label: 'Al final.',
    text: 'Los números del negocio, un plan de 4 semanas y una lista para revisar antes de publicar.',
  },
];

// Páginas reales del Blueprint completo que se muestran como muestra.
// Cada una existe en /public/blueprint como <file>.webp y <file>-540.webp.
const PAGES = [
  {
    file: 'decidir-que-vender',
    title: 'Decide qué vender',
    text: 'Calificas tus ideas de 1 a 5 en los cuatro caminos y te quedas con una.',
  },
  {
    file: 'mensajes-para-copiar',
    title: 'Mensajes para copiar',
    text: 'Textos de WhatsApp para confirmar pedidos, encargos, accesos y citas.',
  },
  {
    file: 'plan-4-semanas',
    title: 'Plan de 4 semanas',
    text: 'Qué haces cada semana y cómo sabes que ya terminaste.',
  },
];

// Clientes reales de la mentoría, contados por Samuel. No son citas: solo se
// pasan a formato de cita con palabras aprobadas por cada persona.
// Sus avances fueron en la mentoría: `guide` dice qué trae el Blueprint para quien
// está en ese mismo punto, sin atribuirle a la guía el resultado de ellos.
const STORIES = [
  {
    name: 'Yamilet',
    age: 45,
    text: 'Desde hace tiempo quería montar una tienda virtual con su esposo. Ya dieron el primer paso.',
    guide: 'Un plan de 4 semanas para dar tu primer paso en orden.',
  },
  {
    name: 'Martha',
    age: 65,
    text: 'No sabía usar inteligencia artificial. Hoy trabaja más enfocada y más rápido en su emprendimiento de joyas.',
    guide: 'Cómo elegir tu pieza estrella y ponerle precio, si vendes lo que haces a mano.',
  },
  {
    name: 'Andrés',
    age: 20,
    text: 'Su sueño era vender por internet. Lo cumplió y generó ingresos propios.',
    guide: 'Cómo decidir qué vender y a qué precio, con números.',
  },
];

const FOR_YOU = [
  {
    icon: Compass,
    label: 'Si vas a empezar',
    title: 'Tienes un solo ingreso y quieres sumar otro sin renunciar',
    text: 'Te falta saber por dónde empezar.',
  },
  {
    icon: RotateCcw,
    label: 'Si ya lo intentaste',
    title: 'Ya intentaste vender y te frenaste',
    text: 'Quieres un orden que no dependa de la suerte.',
  },
];

const FACTS = [
  { value: '+15', label: 'años en marketing digital' },
  { value: '4.305', label: 'pedidos generados en mis tiendas de abril a septiembre de 2026' },
  { value: `${teaching.length}`, label: 'instituciones donde he dado clase' },
  { value: 'Magíster', label: 'en TI para la Analítica de Datos, Universidad de San Buenaventura Cali' },
];

const EXPERIENCE = [
  { name: 'Telefónica Hispam', text: 'Pauta digital para la región Hispanoamérica.' },
  { name: 'UNICEF Colombia', text: 'Captación de donantes por el canal digital.' },
  { name: 'Banco de Occidente', text: 'Mejora de la conversión en su canal digital.' },
  { name: 'Smartmuscle Lab', text: 'Creación de su tienda en línea y sus redes.' },
];

// Capturas reales de los paneles de las tiendas de Samuel (/public/resultados).
const RESULTS = [
  {
    src: '/resultados/pedidos-jul-sep-2026.webp',
    alt: 'Panel de pedidos del 1 de julio al 26 de septiembre de 2026: 2.802 pedidos generados, 2.183 entregados y $252.911.013 vendidos',
    caption: 'Jul a sep 2026: 2.802 pedidos generados y 2.183 entregados',
  },
  {
    src: '/resultados/pedidos-abr-jun-2026.webp',
    alt: 'Panel de pedidos de abril a junio de 2026: 1.503 pedidos generados, 1.290 entregados y $138.922.159 vendidos',
    caption: 'Abr a jun 2026: 1.503 pedidos generados y 1.290 entregados',
  },
  {
    src: '/resultados/ventas-tienda-2026.webp',
    alt: 'Ventas totales de la tienda online del 1 de enero al 26 de septiembre de 2026: $408.835.124',
    caption: 'Ene a sep 2026: $408,8 M en ventas totales de la tienda',
  },
  {
    src: '/resultados/sesiones-tienda-2026.webp',
    alt: 'Sesiones de la tienda online del 1 de enero al 26 de septiembre de 2026: 159.422',
    caption: 'Ene a sep 2026: 159.422 visitas a la tienda',
  },
  {
    src: '/resultados/rendimiento-jul-sep-2026.webp',
    alt: 'Gráfica diaria de julio a septiembre de 2026 con pedidos, utilidad y entregados',
    caption: 'Pedidos día a día, jul a sep 2026',
  },
  {
    src: '/resultados/rendimiento-abr-jun-2026.webp',
    alt: 'Gráfica diaria de abril a junio de 2026 con pedidos, utilidad y entregados',
    caption: 'Pedidos día a día, abr a jun 2026',
  },
];

// Fila que se desliza con el dedo en celular y pasa a cuadrícula en pantallas grandes.
const SWIPE_ROW =
  'flex gap-4 overflow-x-auto snap-x snap-mandatory -mx-3 px-3 scroll-px-3 pb-4 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:gap-5 sm:overflow-visible';

function BuyButton({ className = '' }: { className?: string }) {
  return (
    <a
      href={BUY_LINK}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('click_comprar_blueprint')}
      className={`btn-star justify-center ${className}`}
    >
      Quiero el Blueprint por {BLUEPRINT.precio} <ArrowRight className="w-4 h-4" />
    </a>
  );
}

// Galería de páginas: al tocar una se abre en grande para poder leerla.
function PagesGallery() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<(typeof PAGES)[number] | null>(null);

  const show = (page: (typeof PAGES)[number]) => {
    setOpen(page);
    track('ver_pagina_blueprint');
    dialogRef.current?.showModal();
  };

  return (
    <>
      <div className={`${SWIPE_ROW} sm:grid-cols-3`}>
        {PAGES.map((p) => (
          <button
            key={p.file}
            type="button"
            onClick={() => show(p)}
            className="group snap-start shrink-0 w-[74%] sm:w-auto text-left"
          >
            <span className="relative block rounded-xl overflow-hidden border border-star-light/25">
              <img
                src={`/blueprint/${p.file}-540.webp`}
                alt={`Página del Blueprint: ${p.title}`}
                width={540}
                height={764}
                loading="lazy"
                className="w-full h-auto"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-star-dark px-3 py-1.5 text-xs font-bold text-white">
                <ZoomIn className="w-3.5 h-3.5" /> Ampliar
              </span>
            </span>
            <span className="block font-extrabold text-frost mt-3">{p.title}</span>
            <span className="block text-ice text-sm leading-relaxed mt-1">{p.text}</span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-label={open?.title}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="w-full max-w-2xl max-h-[94dvh] p-0 m-auto rounded-xl bg-[#F5F6F2] backdrop:bg-black/85"
      >
        <form method="dialog" className="sticky top-0 h-0 z-10 flex justify-end">
          <button
            aria-label="Cerrar"
            className="m-2 w-11 h-11 shrink-0 rounded-full bg-star-dark text-white inline-flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </form>
        {open && (
          <img
            src={`/blueprint/${open.file}.webp`}
            alt={`Página del Blueprint: ${open.title}`}
            width={1080}
            height={1528}
            className="w-full h-auto"
          />
        )}
      </dialog>
    </>
  );
}

export default function DropshippingMentoria() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-space-950 to-nebula text-frost">
      {/* Encabezado */}
      <section className="max-w-5xl mx-auto px-3 sm:px-6 pt-8 md:pt-16 pb-12 md:pb-16 text-center md:text-left md:grid md:grid-cols-[1.15fr_0.85fr] md:gap-x-10 md:items-center">
        <h1 className="display-xl text-[1.9rem] sm:text-5xl md:self-end">
          Aprende a{' '}
          <span className="text-cyan-400 drop-shadow-[0_0_18px_rgba(34,211,238,0.45)]">
            vender en internet
          </span>{' '}
          un producto o un servicio sin dejar tu trabajo
        </h1>
        <div className="relative my-6 md:my-0 md:col-start-2 md:row-start-1 md:row-span-2">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(closest-side,rgba(62,123,255,0.5),transparent)]"
          />
          <img
            src="/blueprint/ebook-800.webp"
            srcSet="/blueprint/ebook-400.webp 400w, /blueprint/ebook-800.webp 800w"
            sizes="(min-width: 768px) 360px, 210px"
            alt={`Portada del ebook ${BLUEPRINT.nombre}, guía completa edición 2027`}
            width={800}
            height={1243}
            fetchPriority="high"
            className="relative w-[210px] md:w-full md:max-w-[360px] h-auto mx-auto"
          />
        </div>
        <div className="md:self-start md:mt-6">
          <p className="text-ice text-base sm:text-lg max-w-xl mx-auto md:mx-0 mb-6">
            <strong className="text-frost">Más de 40 páginas</strong> que te enseñarán desde cero a construir tus
            propios ingresos adicionales.
          </p>
          <div className="flex flex-col gap-3 sm:items-center md:items-start">
            <BuyButton />
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('click_grupo_gratis')}
              className="btn-ghost justify-center"
            >
              <MessageCircle className="w-4 h-4 shrink-0" /> Entrar gratis al grupo {GRUPO_NOMBRE}
            </a>
          </div>
          <a href="#quien-soy" className="mt-6 inline-flex items-center gap-3 text-left group">
            <img
              src="/samuel-instagram.webp"
              alt=""
              width={44}
              height={44}
              className="w-11 h-11 rounded-full object-cover border border-star-light/30"
            />
            <span className="text-sm text-ice leading-snug">
              Por <strong className="text-frost group-hover:underline">Samuel González</strong>
              <br />
              +15 años en marketing digital y docente universitario
            </span>
          </a>
        </div>
      </section>

      {/* Casos de clientes, con lo que trae el Blueprint para cada punto de partida */}
      <section className="max-w-5xl mx-auto px-3 sm:px-6 py-14 border-t border-star-light/15">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 text-center">
          ¿Te pareces a <span className="text-star-light">alguno de ellos</span>?
        </h2>
        <p className="text-ice text-center max-w-xl mx-auto mb-8 leading-relaxed">
          Son clientes de mi mentoría y te cuento sus casos. Si estás en un punto parecido, el Blueprint te
          muestra por dónde empezar.
        </p>
        <ul className="grid md:grid-cols-3 gap-4 md:gap-6">
          {STORIES.map((c) => (
            <li key={c.name} className="card-galaxy overflow-hidden flex flex-col">
              <div className="p-6 flex-1">
                <p className="text-lg font-extrabold text-frost">
                  {c.name}, <span className="text-star-light">{c.age} años</span>
                </p>
                <p className="text-ice leading-relaxed mt-3">{c.text}</p>
              </div>
              <div className="p-6 bg-star/20 border-t border-star-light/30 md:min-h-[9.5rem]">
                <p className="flex items-center gap-2 text-star-light text-sm font-bold mb-2">
                  <BookOpen aria-hidden="true" className="w-4 h-4" /> Para ti, en el Blueprint
                </p>
                <p className="text-frost font-semibold leading-snug">{c.guide}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex justify-center">
          <BuyButton className="w-full sm:w-auto" />
        </div>
        <p className="text-muted text-sm text-center max-w-xl mx-auto mt-6">
          Ellos avanzaron con la mentoría. Cada caso es distinto: el resultado depende de tu oferta, tu
          ejecución y tu constancia.
        </p>
      </section>

      {/* Vistazo del mapa resumido */}
      <section className="max-w-5xl mx-auto px-3 sm:px-6 py-14 border-t border-star-light/15">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-3 text-center">
          Un primer vistazo al mapa resumido
        </h2>
        <p className="text-ice text-center max-w-xl mx-auto mb-8">
          Todo el camino en una sola imagen, para tenerla en el celular mientras avanzas.
        </p>
        <div className="grid md:grid-cols-2 gap-8 md:gap-10 items-center">
          <div className="relative max-w-sm w-full mx-auto max-h-[780px] md:max-h-[640px] overflow-hidden rounded-2xl border border-star-light/25">
            <img
              src="/blueprint/mapa-resumido-vistazo.webp"
              alt="Inicio del mapa resumido: etapa 00 con los cuatro caminos (producto físico, artesanía, producto digital y servicio) y las primeras etapas"
              width={760}
              height={1893}
              loading="lazy"
              className="w-full h-auto"
            />
            <p className="absolute inset-x-0 bottom-0 pt-28 pb-5 px-4 text-center text-sm font-bold text-white bg-gradient-to-t from-[#040817] via-[#040817]/90 to-transparent">
              El mapa sigue hasta la etapa 10
            </p>
          </div>
          <div>
            <h3 className="text-lg font-extrabold mb-4">Qué recorres, en orden</h3>
            <dl className="divide-y divide-star-light/15">
              {STAGES.map((s) => (
                <div key={s.label} className="py-3">
                  <dt className="font-bold text-frost text-sm">{s.label}</dt>
                  <dd className="text-ice text-sm leading-relaxed mt-0.5">{s.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Galería de páginas del Blueprint completo */}
      <section className="max-w-5xl mx-auto px-3 sm:px-6 py-14 border-t border-star-light/15">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-3 text-center">
          Páginas para usar, no solo para leer
        </h2>
        <p className="text-ice text-center max-w-xl mx-auto mb-8">
          La guía trae más de 10 páginas prácticas para llenar, copiar y aplicar. Mira tres: toca una para leerla en grande.
        </p>
        <PagesGallery />
        <div className="mt-8 flex justify-center">
          <BuyButton className="w-full sm:w-auto" />
        </div>
      </section>

      {/* Tres formas de empezar */}
      <section id="opciones" className="max-w-5xl mx-auto px-3 sm:px-6 py-14 border-t border-star-light/15">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-10 text-center">Tres formas de empezar</h2>

        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          <div className="card-galaxy p-7 flex flex-col">
            <p className="label-mono !text-muted mb-4">01 · Gratis</p>
            <MessageCircle className="w-8 h-8 text-star-light mb-4" />
            <h3 className="text-lg font-extrabold mb-1">Grupo {GRUPO_NOMBRE}</h3>
            <p className="label-mono !text-signal-teal mb-4">Gratis</p>
            <p className="text-ice text-sm mb-6 flex-1">
              Un grupo de WhatsApp para preguntar lo básico sin pena, recibir una lección por semana y
              enterarte de las clases en vivo. Es el lugar para quien todavía no sabe qué vender.
            </p>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('click_grupo_gratis')}
              className="btn-ghost w-full justify-center"
            >
              Entrar al grupo <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="card-galaxy p-7 flex flex-col border-star-light/45">
            <p className="label-mono !text-muted mb-4">02 · Pago único</p>
            <BookOpen className="w-8 h-8 text-star-light mb-4" />
            <h3 className="text-lg font-extrabold mb-1">{BLUEPRINT.nombre}</h3>
            <p className="label-mono !text-star-light mb-4">{BLUEPRINT.precio}, pago único</p>
            <p className="text-ice text-sm mb-6 flex-1">
              Una guía de 40 páginas y un mapa resumido en una imagen. Te dice en qué orden hacer las
              cosas, desde elegir qué vender hasta medir tus primeras ventas. Pagas por llave Bre-B y te
              lo envío el mismo día que confirmo tu pago.
            </p>
            <a
              href={BUY_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('click_comprar_blueprint')}
              className="btn-star w-full justify-center"
            >
              Comprar el Blueprint <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="rounded-card p-[1px] bg-gradient-to-br from-teal-400 to-emerald-500 shadow-[0_0_40px_-12px_rgba(20,184,166,0.6)]">
            <div className="rounded-card bg-space-800 p-7 flex flex-col h-full">
              <p className="label-mono !text-teal-300 mb-4">03 · Acompañamiento</p>
              <Video className="w-8 h-8 text-teal-300 mb-4" />
              <h3 className="text-lg font-extrabold mb-1">Mentoría 1 a 1</h3>
              <p className="label-mono !text-signal-teal mb-4">
                {MENTORIA.precio} {MENTORIA.periodo}
              </p>
              <p className="text-ice text-sm mb-6 flex-1">
                {MENTORIA.horasMes} horas al mes conmigo para revisar tu sistema, tus números y tus
                tareas. Hay {MENTORIA.cupos} cupos. Te digo con honestidad si te sirve o si te conviene
                empezar por el Blueprint.
              </p>
              <Link to="/empieza-aqui-tu-mentoria" className="btn-ghost w-full justify-center !border-teal-400/50">
                Ver la mentoría <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quién soy */}
      <section id="quien-soy" className="max-w-5xl mx-auto px-3 sm:px-6 py-14 border-t border-star-light/15 scroll-mt-4">
        <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 items-start sm:items-center">
          <img
            src="/samuel-instagram.webp"
            alt="Retrato de Samuel González"
            width={320}
            height={320}
            loading="lazy"
            className="w-36 h-36 shrink-0 rounded-full object-cover border-2 border-star-light/40"
          />
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold mb-4">Soy Samuel González</h2>
            <p className="text-ice leading-relaxed mb-4">
              Llevo más de 15 años en marketing digital, ecommerce y desarrollo web. He trabajado con
              equipos grandes y con personas que apenas arrancan su primer negocio, y opero mis propias
              tiendas en Colombia.
            </p>
            <p className="text-ice leading-relaxed mb-5">
              Lo que está en el Blueprint es lo que aplico en mi operación real.
            </p>
            <a
              href="https://www.linkedin.com/in/samuelgonzalez/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-star-light hover:text-frost inline-flex items-center gap-2 text-sm font-bold"
            >
              <Linkedin className="w-4 h-4" /> Ver mi perfil en LinkedIn
            </a>
          </div>
        </div>

        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-7 mt-10">
          {FACTS.map((f) => (
            <div key={f.label} className="flex flex-col">
              <dt className="order-2 text-ice text-sm leading-snug mt-1">{f.label}</dt>
              <dd className="order-1 font-display font-bold text-3xl md:text-4xl text-cyan-400">{f.value}</dd>
            </div>
          ))}
        </dl>

        <div className="grid md:grid-cols-2 gap-10 mt-12">
          <div>
            <h3 className="text-lg font-extrabold mb-3">Dónde he trabajado</h3>
            <ul className="divide-y divide-star-light/15">
              {EXPERIENCE.map((e) => (
                <li key={e.name} className="py-3">
                  <p className="font-bold text-frost text-sm">{e.name}</p>
                  <p className="text-ice text-sm mt-0.5">{e.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-extrabold mb-3">Dónde he dado clase</h3>
            <ul className="divide-y divide-star-light/15">
              {teaching.map((t) => (
                <li key={t.name} className="py-3 flex items-center gap-4">
                  <span className="bg-white rounded-lg p-2 flex items-center justify-center w-20 h-12 shrink-0">
                    <img src={t.logo} alt="" loading="lazy" className="max-h-full max-w-full object-contain" />
                  </span>
                  <span>
                    <span className="block font-bold text-frost text-sm">{t.name}</span>
                    <span className="block text-ice text-sm mt-0.5">{t.course}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Resultados */}
      <section className="max-w-5xl mx-auto px-3 sm:px-6 py-14 border-t border-star-light/15">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-3 text-center">
          Los números de mis tiendas
        </h2>
        <p className="text-ice text-center max-w-xl mx-auto mb-8">
          Capturas reales de mis paneles en 2026, en pesos colombianos. Son ventas de producto físico.
        </p>
        <div className={`${SWIPE_ROW} sm:grid-cols-2 lg:grid-cols-3`}>
          {RESULTS.map((r) => (
            <figure key={r.src} className="snap-start shrink-0 w-[86%] sm:w-auto">
              <a href={r.src} target="_blank" rel="noopener noreferrer" className="block rounded-xl bg-white p-2 aspect-[16/10]">
                <img src={r.src} alt={r.alt} loading="lazy" className="w-full h-full object-contain" />
              </a>
              <figcaption className="text-ice text-sm font-semibold mt-3">{r.caption}</figcaption>
            </figure>
          ))}
        </div>
        <p className="text-muted text-sm text-center max-w-xl mx-auto mt-6">
          Vender no es lo mismo que ganar: de ahí salen producto, envíos, devoluciones y pauta. Son mis
          resultados, no una promesa de los tuyos.
        </p>
      </section>

      {/* Para quién es */}
      <section className="max-w-5xl mx-auto px-3 sm:px-6 py-16 border-t border-star-light/15">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-10 text-center">
          ¿Es <span className="text-star-light [text-shadow:0_0_28px_rgba(62,123,255,0.6)]">para ti</span>?
        </h2>
        <ul className="grid md:grid-cols-2 gap-4 md:gap-6">
          {FOR_YOU.map(({ icon: Icon, label, title, text }) => (
            <li
              key={label}
              className="relative overflow-hidden rounded-card border border-star-light/45 bg-gradient-to-br from-star/35 via-space-800 to-space-800 p-6 sm:p-8 shadow-star"
            >
              <Icon
                aria-hidden="true"
                strokeWidth={1.25}
                className="absolute right-5 top-5 w-14 h-14 text-star-light opacity-50"
              />
              <div className="relative">
                <p className="inline-flex items-center gap-2 text-star-light text-sm font-bold mb-5">
                  <span className="grid place-items-center w-7 h-7 rounded-full bg-star text-white">
                    <Check aria-hidden="true" className="w-4 h-4" strokeWidth={3} />
                  </span>
                  {label}
                </p>
                <h3 className="text-2xl md:text-[1.75rem] font-extrabold leading-tight text-frost mb-3">
                  {title}
                </h3>
                <p className="text-ice leading-relaxed">{text}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-4 md:mt-6 rounded-card border border-dashed border-star-light/30 p-6 sm:p-8 md:flex md:items-center md:justify-between md:gap-10">
          <div className="flex gap-3">
            <span className="grid place-items-center shrink-0 w-7 h-7 rounded-full border border-star-light/45 text-ice">
              <X aria-hidden="true" className="w-4 h-4" strokeWidth={3} />
            </span>
            <p className="text-lg font-bold text-frost leading-snug">
              No es para ti si buscas ingresos rápidos o garantizados.
            </p>
          </div>
          <div className="mt-5 md:mt-0 md:shrink-0">
            <p className="text-ice text-sm mb-3">Empezar es fácil. Ganar exige:</p>
            <ul className="flex flex-wrap gap-2">
              {['Método', 'Tiempo', 'Algo de capital'].map((t) => (
                <li key={t} className="rounded-full bg-space-800 border border-star-light/30 px-4 py-2 text-sm font-bold text-frost">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Cómo pagar */}
      <section id="pagar" className="max-w-3xl mx-auto px-3 sm:px-6 py-14 border-t border-star-light/15">
        <div className="card-galaxy p-7 sm:p-9">
          <Wallet className="w-7 h-7 text-star-light mb-4" />
          <h2 className="text-2xl md:text-3xl font-extrabold mb-6">Cómo pagar el Blueprint</h2>
          <p className="text-ice leading-relaxed mb-4">
            <strong className="text-frost">Desde Colombia:</strong> paga {BLUEPRINT.precio} a la llave
            Bre-B <strong className="text-frost">{BLUEPRINT.llaveBreB}</strong> y envía el comprobante
            por WhatsApp. Te mando la guía el mismo día.
          </p>
          <p className="text-ice leading-relaxed mb-6">
            <strong className="text-frost">Desde otro país:</strong> escríbeme por WhatsApp y te paso la
            forma de pago.
          </p>
          <a
            href={RECEIPT_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('click_enviar_comprobante')}
            className="btn-star justify-center"
          >
            Enviar comprobante <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-3 sm:px-6 py-14 border-t border-star-light/15">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-8 text-center">Preguntas frecuentes</h2>
        <div className="space-y-3">
          {FAQS.map((f) => (
            <details
              key={f.q}
              className="group rounded-xl border border-star-light/15 bg-space-900/60 px-5 py-4 open:border-cyan-400/40"
            >
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-bold text-frost">
                {f.q}
                <span className="text-cyan-400 text-xl leading-none transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="text-ice text-sm leading-relaxed mt-3">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Aviso y pie */}
      <footer className="border-t border-star-light/10">
        <div className="max-w-3xl mx-auto px-4 py-6 text-muted/70 text-[10px] sm:text-[11px] leading-snug space-y-1.5 text-center">
          <p>
            Este material es educativo. No promete ingresos: el resultado depende de tu oferta, tu
            ejecución y tu constancia.
          </p>
          <p>
            Este sitio no es parte de Facebook, Meta o Instagram ni está respaldado por ellos.
            FACEBOOK e INSTAGRAM son marcas registradas de Meta, Inc.
          </p>
          <p>
            © {new Date().getFullYear()} Samuel González ·{' '}
            <Link to="/privacidad" className="underline hover:text-frost">
              Privacidad
            </Link>{' '}
            ·{' '}
            <Link to="/terminos" className="underline hover:text-frost">
              Términos
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
