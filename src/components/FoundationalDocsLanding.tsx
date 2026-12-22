import type { ReactNode } from 'react';
import { ArrowDown, ArrowRight, Check, FileText, X } from 'lucide-react';
import LogoClaude from './LogoClaude';
import { DOCS } from '../data/foundationalDocs';

// ============================================================
// Portada tipo landing de Documentos Fundacionales.
// Explica el framework con un solo ejemplo inventado (arreglo de
// bicicletas a domicilio) que pasa por los 4 documentos y termina
// en un anuncio donde cada línea señala de qué documento salió.
// Fondo Noche con hojas en modo Papel (#F5F6F2, tinta #040817).
// ============================================================

function Numero({ n, className = '' }: { n: number; className?: string }) {
  return (
    <span
      className={`inline-grid place-items-center shrink-0 w-7 h-7 rounded-full bg-[#1E50E6] text-white text-sm font-extrabold ${className}`}
    >
      {n}
    </span>
  );
}

// Resaltador azul: marca la idea que pasa de un documento al siguiente.
function Marca({ children }: { children: ReactNode }) {
  return (
    <mark className="bg-[#C9D9FF] text-[#040817] font-bold rounded px-1 py-0.5 box-decoration-clone">{children}</mark>
  );
}

function Hoja({ n, children }: { n: number; children: ReactNode }) {
  return (
    <div className="rounded-xl bg-[#F5F6F2] text-[#040817] p-5 sm:p-7 shadow-[0_30px_60px_-25px_rgba(62,123,255,0.55)]">
      <p className="flex items-center gap-2.5 pb-3 mb-5 border-b-2 border-[#040817] font-extrabold">
        <Numero n={n} /> {DOCS[n - 1].nombre}
      </p>
      {children}
    </div>
  );
}

// ---------- Portada: las 4 hojas apiladas sostienen el anuncio ----------
function PilaDeHojas() {
  return (
    <div className="[perspective:1400px] py-4" aria-hidden="true">
      <div className="relative mx-auto w-full max-w-[400px] h-[372px] [transform:rotateX(8deg)_rotateY(-14deg)_rotateZ(2deg)]">
        {DOCS.map((d, i) => (
          <div
            key={d.nombre}
            className="absolute w-[80%] h-[180px] rounded-xl bg-[#F5F6F2] text-[#040817] px-4 pt-3.5 border border-[#C9D9FF] shadow-[0_-10px_30px_-8px_rgba(4,8,23,0.55)]"
            style={{ top: i * 56, left: `${i * 5}%` }}
          >
            <p className="flex items-center gap-2.5 font-extrabold text-[15px] sm:text-base whitespace-nowrap">
              <Numero n={i + 1} /> {d.nombre}
            </p>
          </div>
        ))}
        <div
          className="absolute w-[80%] rounded-xl bg-gradient-to-br from-star to-star-dark text-white p-5 shadow-[0_24px_60px_-10px_rgba(62,123,255,0.8)]"
          style={{ top: 224, left: '20%' }}
        >
          <p className="font-extrabold text-xl leading-tight">Tu anuncio, tu página y tus mensajes</p>
          <p className="text-sm mt-2">Salen de lo que ya sabes, no de adivinar.</p>
        </div>
      </div>
    </div>
  );
}

// ---------- 1. Mapa de competidores con el hueco señalado ----------
function MapaDelHueco() {
  const talleres = [
    [66, 58],
    [104, 88],
    [58, 112],
    [132, 60],
  ];
  return (
    <svg
      viewBox="0 0 320 226"
      className="w-full h-auto"
      role="img"
      aria-label="Mapa de competidores: los talleres del barrio tardan días y hay que llevar la bici. Nadie ocupa la zona de ir a la casa y arreglarla el mismo día."
    >
      <g stroke="#040817" strokeWidth="2">
        <line x1="24" y1="10" x2="24" y2="196" />
        <line x1="24" y1="196" x2="312" y2="196" />
      </g>
      <g fill="#4A5570" fontSize="12" fontWeight="600">
        <text x="32" y="20">Tarda días</text>
        <text x="32" y="188">Mismo día</text>
        <text x="24" y="216">Llevas la bici</text>
        <text x="312" y="216" textAnchor="end">Van a tu casa</text>
      </g>
      {talleres.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="11" fill="#A9B2C4" />
      ))}
      <text x="158" y="64" fill="#4A5570" fontSize="12" fontWeight="600">
        Talleres del barrio
      </text>
      <circle cx="248" cy="138" r="48" fill="#C9D9FF" stroke="#1E50E6" strokeWidth="2.5" strokeDasharray="6 5" />
      <text x="248" y="135" textAnchor="middle" fill="#040817" fontSize="14" fontWeight="800">
        Aquí no
      </text>
      <text x="248" y="152" textAnchor="middle" fill="#040817" fontSize="14" fontWeight="800">
        hay nadie
      </text>
    </svg>
  );
}

// ---------- 2. Del dolor de hoy a lo que quiere ----------
function FichaCliente() {
  const filas: [string, ReactNode][] = [
    ['Quién es', 'Va al trabajo en bici todos los días'],
    ['Qué le duele', <Marca key="m">Sin bici, paga transporte toda la semana</Marca>],
    ['Qué probó', 'Dejarla en el taller y esperar'],
    ['Qué quiere', 'Salir mañana en su bici, como siempre'],
  ];
  return (
    <div className="flex gap-4 sm:gap-6">
      <svg viewBox="0 0 72 96" className="w-14 sm:w-20 shrink-0 self-start" aria-hidden="true">
        <circle cx="36" cy="24" r="18" fill="#1E50E6" />
        <path d="M4 96c0-26 12-44 32-44s32 18 32 44z" fill="#1E50E6" />
      </svg>
      <dl className="space-y-3.5 min-w-0">
        {filas.map(([k, v]) => (
          <div key={k}>
            <dt className="text-sm font-semibold text-[#4A5570]">{k}</dt>
            <dd className="font-semibold leading-snug">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

// ---------- 3. La oferta como capas que suman ----------
function CapasOferta() {
  const capas = ['Voy a tu portería', 'Reviso frenos, cadena y llantas', 'Queda lista en una hora'];
  return (
    <div>
      <ul className="space-y-1.5">
        {capas.map((c, i) => (
          <li
            key={c}
            className="flex items-center gap-3 rounded-lg px-4 py-3 font-semibold leading-snug"
            style={{ background: ['#E3EAFB', '#D6E1FD', '#C9D9FF'][i], marginRight: `${(2 - i) * 7}%` }}
          >
            <span className="text-[#1E50E6] font-extrabold text-lg leading-none">+</span> {c}
          </li>
        ))}
      </ul>
      <p className="mt-3 rounded-lg bg-[#1E50E6] text-white px-4 py-3.5 font-extrabold flex flex-wrap justify-between gap-x-4">
        <span>Un solo precio</span>
        <span>Pagas al recibirla</span>
      </p>
    </div>
  );
}

// ---------- 4. Cada duda cruza con una prueba ----------
function DudasYPruebas() {
  const pares = [
    ['En la calle no queda igual de bien', 'Video de la prueba de frenos'],
    ['¿Y si vuelve a fallar?', 'Ajuste incluido por 15 días'],
  ];
  return (
    <div className="space-y-5">
      {pares.map(([duda, prueba]) => (
        <div key={duda} className="grid sm:grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3">
          <p className="flex gap-2.5 rounded-lg border-2 border-dashed border-[#A9B2C4] px-3.5 py-3 text-[#4A5570] font-semibold leading-snug">
            <X className="w-5 h-5 shrink-0" aria-label="Duda:" /> {duda}
          </p>
          <ArrowRight className="w-5 h-5 text-[#1E50E6] mx-auto rotate-90 sm:rotate-0" aria-hidden="true" />
          <p className="flex gap-2.5 rounded-lg bg-[#C9D9FF] px-3.5 py-3 font-bold leading-snug">
            <Check className="w-5 h-5 shrink-0 text-[#1E50E6]" aria-label="Prueba:" /> {prueba}
          </p>
        </div>
      ))}
    </div>
  );
}

const RECORRIDO: { texto: string; grafico: ReactNode; pasa: string }[] = [
  {
    texto: 'Miras contra quién compites, cómo cobra y qué deja sin resolver. Buscas el espacio que nadie está ocupando.',
    grafico: <MapaDelHueco />,
    pasa: 'Nadie va hasta la casa el mismo día',
  },
  {
    texto: 'Con el hueco claro, buscas a la persona que más lo sufre: qué le pasa hoy, qué probó y qué quiere lograr.',
    grafico: <FichaCliente />,
    pasa: 'Sin bici, paga transporte toda la semana',
  },
  {
    texto: 'Armas la oferta para quitarle ese dolor. Qué incluye, cuánto cuesta y por qué funciona cuando lo demás no.',
    grafico: <CapasOferta />,
    pasa: 'Queda lista en una hora, en su portería',
  },
  {
    texto: 'Aunque la oferta sea buena, quedan dudas. Escribes qué necesita creer y con qué prueba se lo demuestras.',
    grafico: <DudasYPruebas />,
    pasa: 'La prueba de frenos queda en video',
  },
];

// Cada línea del anuncio, con el documento del que salió.
const ANUNCIO = [
  { doc: 2, texto: '¿Otra semana pagando transporte porque tu bici está en el taller?', clase: 'text-xl sm:text-2xl font-extrabold leading-tight' },
  { doc: 1, texto: 'Voy hasta tu casa el mismo día.', clase: 'text-lg font-bold' },
  { doc: 3, texto: 'Reviso frenos, cadena y llantas en tu portería. En una hora está lista.', clase: 'font-medium' },
  { doc: 4, texto: 'Te muestro la prueba de frenos en video y tienes 15 días de ajuste.', clase: 'font-medium' },
];

// ---------- El mismo pedido, con y sin documentos en el Proyecto ----------
const PEDIDO = 'Escríbeme un anuncio para mi negocio de arreglo de bicicletas';

function ChatClaude({ conDocs, respuesta }: { conDocs: boolean; respuesta: string }) {
  return (
    <div
      className={`rounded-xl bg-[#F5F6F2] text-[#040817] flex flex-col overflow-hidden ${
        conDocs ? 'ring-4 ring-star shadow-[0_30px_80px_-20px_rgba(62,123,255,0.75)]' : ''
      }`}
    >
      <p className="flex items-center gap-2.5 px-5 sm:px-6 py-4 border-b-2 border-[#040817] font-extrabold">
        <LogoClaude className="w-6 h-6" />
        {conDocs ? 'Claude con tus documentos' : 'Claude sin contexto'}
      </p>
      <div className="px-5 sm:px-6 py-5 md:min-h-[8.5rem]">
        <p className="text-sm font-semibold text-[#4A5570] mb-2.5">Archivos del Proyecto</p>
        {conDocs ? (
          <ul className="grid sm:grid-cols-2 gap-2">
            {DOCS.map((d) => (
              <li key={d.nombre} className="flex items-center gap-2 rounded-lg bg-[#C9D9FF] px-3 py-2 text-sm font-bold leading-tight">
                <FileText className="w-4 h-4 shrink-0 text-[#1E50E6]" aria-hidden="true" /> {d.nombre}
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-lg border-2 border-dashed border-[#A9B2C4] px-3 py-5 text-center font-semibold text-[#4A5570]">
            Ninguno
          </p>
        )}
      </div>
      <div className="px-5 sm:px-6 pb-6 space-y-4 flex-1">
        <p className="ml-8 rounded-2xl rounded-br-sm bg-[#040817] text-white px-4 py-3 font-medium leading-snug">{PEDIDO}</p>
        <div className="flex gap-3">
          <LogoClaude className="w-6 h-6 mt-0.5" />
          <p className={`leading-relaxed ${conDocs ? 'font-bold' : 'text-[#4A5570]'}`}>{respuesta}</p>
        </div>
      </div>
    </div>
  );
}

const PASOS = [
  ['Respondes 23 preguntas', 'Van de una en una y en orden. Tres son opcionales.'],
  ['Copias un solo prompt', 'Se arma con tus respuestas, listo para pegar.'],
  ['Claude escribe los 4 documentos', 'Pegas el prompt en un Proyecto de Claude. Si falta un dato, le pide decírtelo y no inventarlo.'],
  ['Los guardas en el Proyecto', 'Súbelos como archivos y cada chat nuevo del Proyecto parte de ellos.'],
];

export default function FoundationalDocsLanding({ onStart }: { onStart: () => void }) {
  const boton = (
    <button onClick={onStart} className="btn-star justify-center w-full sm:w-auto">
      Crear mis 4 documentos <ArrowRight className="w-4 h-4" />
    </button>
  );

  return (
    <div className="relative bg-space-950 text-frost overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[700px] pointer-events-none bg-[radial-gradient(ellipse_70%_60%_at_60%_-10%,rgb(var(--c-nebula)),transparent_72%)]"
      />

      {/* Portada */}
      <section className="relative max-w-6xl mx-auto px-5 sm:px-6 pt-10 md:pt-20 pb-16 md:pb-24 grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-center">
        <div>
          <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.05] text-balance">
            Tu próximo anuncio empieza en <span className="glow">4 documentos</span>
          </h1>
          <p className="text-lg text-ice max-w-xl mt-6 mb-8">
            Se llaman Documentos Fundacionales. Ponen en orden tu mercado, tu cliente, tu oferta y las dudas que frenan la
            compra, para que escribas con evidencia y no a ciegas.
          </p>
          {boton}
          <p className="text-sm text-muted mt-4">Gratis y sin registro. Sirve para un producto o un servicio.</p>
          <p className="flex items-center gap-2.5 font-bold mt-6">
            <LogoClaude className="w-6 h-6" /> Listos para tu Proyecto de Claude
          </p>
        </div>
        <PilaDeHojas />
      </section>

      {/* Qué es un documento fundacional y por qué Claude lo necesita */}
      <section className="relative max-w-6xl mx-auto px-5 sm:px-6 py-16 md:py-24 border-t border-star-light/15">
        <h2 className="text-3xl md:text-5xl font-extrabold leading-tight max-w-3xl text-balance">
          ¿Qué es un documento fundacional?
        </h2>
        <p className="text-ice text-lg md:text-xl leading-relaxed max-w-3xl mt-5">
          Es una hoja donde queda escrito <strong className="text-frost">lo que tu negocio ya sabe</strong>: contra quién
          compite, a quién le vende, qué ofrece y qué dudas resuelve. Se escribe una vez, se corrige cuando algo cambia y de
          ahí sale todo lo demás.
        </p>

        <h3 className="flex items-start gap-3 sm:gap-4 text-2xl md:text-4xl font-extrabold leading-tight mt-16 md:mt-20 max-w-3xl">
          <LogoClaude className="w-8 h-8 md:w-11 md:h-11" />
          Claude no conoce tu negocio hasta que se lo cuentas
        </h3>
        <p className="text-ice text-lg leading-relaxed max-w-3xl mt-5">
          Un Proyecto de Claude es un espacio con sus propios chats y archivos. Si subes ahí tus 4 documentos, Claude los usa
          como contexto en cada chat del Proyecto y no tienes que explicarle todo otra vez. Los Proyectos
          también vienen en la cuenta gratis. Mira el mismo pedido, con y sin
          ellos:
        </p>
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 mt-10">
          <ChatClaude
            conDocs={false}
            respuesta="¡Dale nueva vida a tu bicicleta! Calidad, confianza y los mejores precios. ¡Contáctanos hoy!"
          />
          <ChatClaude
            conDocs
            respuesta="¿Otra semana pagando transporte porque tu bici está en el taller? Voy hasta tu casa el mismo día y en una hora está lista."
          />
        </div>
        <p className="text-ice text-lg max-w-3xl mt-8">
          El primero le sirve a cualquier taller. El segundo solo le sirve al tuyo.
        </p>
      </section>

      {/* Recorrido por los 4 documentos */}
      <section className="relative max-w-6xl mx-auto px-5 sm:px-6 py-16 md:py-24 border-t border-star-light/15">
        <h2 className="text-3xl md:text-5xl font-extrabold leading-tight max-w-3xl text-balance">
          Cada documento le entrega una idea al siguiente
        </h2>
        <p className="text-ice text-lg max-w-2xl mt-5">
          Así se llega a ese segundo anuncio, con el mismo negocio inventado de bicicletas a domicilio.
        </p>

        <ol className="mt-12 md:mt-16">
          {RECORRIDO.map((r, i) => {
            const d = DOCS[i];
            return (
              <li key={d.nombre}>
                <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-6 lg:gap-14 items-center">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-extrabold">{d.nombre}</h3>
                    <p className="text-muted text-sm mt-1">En el framework original: {d.original}</p>
                    <p className="text-star-light text-xl font-bold mt-4">{d.pregunta}</p>
                    <p className="text-ice leading-relaxed mt-3 max-w-md">{r.texto}</p>
                  </div>
                  <Hoja n={i + 1}>{r.grafico}</Hoja>
                </div>
                {/* La idea que baja al siguiente documento, o al anuncio */}
                <div className="flex flex-col items-center lg:ml-[calc(42.5%+1.5rem)] text-center">
                  <span aria-hidden="true" className="w-0.5 h-8 bg-star" />
                  <p className="rounded-full border border-star bg-star/15 px-5 py-2.5 text-sm sm:text-base font-bold">{r.pasa}</p>
                  <span aria-hidden="true" className="w-0.5 h-8 bg-star" />
                  <ArrowDown aria-hidden="true" className="w-5 h-5 text-star -mt-2.5 mb-8 lg:mb-6" />
                </div>
              </li>
            );
          })}
        </ol>

        {/* El anuncio, línea por línea */}
        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-6 lg:gap-14 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold leading-tight text-balance">
              Y el anuncio casi <span className="glow">se escribe solo</span>
            </h2>
            <p className="text-ice leading-relaxed mt-4 max-w-md">
              Ninguna línea salió de la inspiración. El número te dice de qué documento viene cada una.
            </p>
          </div>
          <div className="rounded-2xl p-1.5 bg-gradient-to-br from-star to-star-dark shadow-[0_30px_80px_-20px_rgba(62,123,255,0.75)]">
            <ul className="rounded-xl bg-[#F5F6F2] text-[#040817] px-5 sm:px-7 divide-y divide-[#040817]/15">
              {ANUNCIO.map((l) => (
                <li key={l.doc} className="py-4 sm:py-5 flex gap-4 items-start">
                  <span className="sr-only">Sale del documento</span>
                  <Numero n={l.doc} />
                  <p className={l.clase}>{l.texto}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Cómo funciona la herramienta */}
      <section className="relative border-t border-star-light/15 bg-space-900">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 py-16 md:py-24">
          <h2 className="text-3xl md:text-5xl font-extrabold leading-tight max-w-3xl text-balance">
            Ahora hazlo con tu negocio
          </h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-10 mb-12">
            {PASOS.map(([titulo, texto]) => (
              <li key={titulo} className="border-t-2 border-star pt-5">
                <p className="text-xl font-extrabold leading-snug">
                  {titulo.startsWith('Claude') && <LogoClaude className="inline-block w-6 h-6 mr-2 -mt-1" />}
                  {titulo}
                </p>
                <p className="text-ice leading-relaxed mt-2">{texto}</p>
              </li>
            ))}
          </ol>
          {boton}
          <p className="text-sm text-muted mt-12 max-w-2xl">
            Herramienta hecha por Samuel González, con más de 15 años en marketing digital. Framework original de Mark Builds
            Brands. El negocio de bicicletas y las respuestas de Claude son ejemplos inventados. Claude es una marca de
            Anthropic, que no patrocina ni respalda esta página.
          </p>
        </div>
      </section>
    </div>
  );
}
