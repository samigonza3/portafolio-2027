import { Link } from 'react-router-dom';
import {
  BLUEPRINT,
  GRUPO_NOMBRE,
  MENTORIA,
  WHATSAPP_LINK,
  WHATSAPP_SAMUEL,
} from '../data/oferta';
import { FAQS_DROPSHIPPING as FAQS } from '../data/faqs';
import { ArrowRight, MessageCircle, BookOpen, Video, Linkedin, Wallet } from 'lucide-react';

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

export default function DropshippingMentoria() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-space-950 to-nebula text-frost">
      {/* Encabezado */}
      <section className="max-w-3xl mx-auto px-3 sm:px-6 pt-14 pb-16 text-center">
        <h1 className="display-xl text-4xl sm:text-5xl md:text-6xl mb-6">
          Aprende a{' '}
          <span className="text-cyan-400 drop-shadow-[0_0_18px_rgba(34,211,238,0.45)]">
            vender en internet
          </span>{' '}
          un producto o un servicio sin dejar tu trabajo
        </h1>
        <p className="text-ice text-lg max-w-xl mx-auto mb-8">
          Primero decides qué vender. Después sigues un orden claro, con números reales y sin
          promesas de ingreso.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={BUY_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('click_comprar_blueprint')}
            className="btn-star justify-center"
          >
            Quiero el Blueprint por {BLUEPRINT.precio} <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('click_grupo_gratis')}
            className="btn-ghost justify-center"
          >
            <MessageCircle className="w-4 h-4" /> Entrar gratis al grupo {GRUPO_NOMBRE}
          </a>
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

      {/* Qué hay dentro */}
      <section className="max-w-3xl mx-auto px-3 sm:px-6 py-14 border-t border-star-light/15">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-8 text-center">Qué hay dentro del Blueprint</h2>
        <div className="space-y-3">
          {STAGES.map((s) => (
            <div key={s.label} className="rounded-xl border border-star-light/15 bg-space-900/60 px-5 py-4">
              <p className="text-ice text-sm leading-relaxed">
                <strong className="text-frost">{s.label}</strong> {s.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Para quién es */}
      <section className="max-w-3xl mx-auto px-3 sm:px-6 py-14 border-t border-star-light/15">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-8 text-center">Para quién es</h2>
        <div className="space-y-4 text-ice leading-relaxed">
          <p>
            Para ti si tienes un solo ingreso y quieres sumar otro sin renunciar, pero no sabes por dónde
            empezar.
          </p>
          <p>
            Para ti si ya intentaste vender, te frenaste y quieres un orden que no dependa de la suerte.
          </p>
          <p>
            No es para ti si buscas ingresos rápidos o garantizados. Empezar es fácil; ganar exige
            método, tiempo y algo de capital.
          </p>
        </div>
      </section>

      {/* Quién lo hizo */}
      <section className="max-w-4xl mx-auto px-3 sm:px-6 py-14 border-t border-star-light/15">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-6 text-center">Quién lo hizo</h2>
        <div className="card-galaxy p-8 md:p-10">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <img
              src="/samuel-perfil.6836711e.jpg"
              alt="Samuel González"
              className="w-24 h-24 rounded-full object-cover border border-star-light/30"
            />
            <div className="text-center sm:text-left">
              <p className="text-ice leading-relaxed mb-4">
                Soy Samuel González, profesional en Marketing con maestría en Ciencia de Datos. Llevo
                más de 15 años en marketing digital, enseño en la universidad y opero mis propias
                tiendas en Colombia. Lo que está en el Blueprint es lo que aplico en mi operación real.
              </p>
              <a
                href="https://www.linkedin.com/in/samuelgonzalez/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-star-light hover:text-frost inline-flex items-center gap-2 text-sm"
              >
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
            </div>
          </div>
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
