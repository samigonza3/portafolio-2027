import { ArrowRight, FileText } from 'lucide-react';
import LogoClaude from './LogoClaude';
import { DOCS } from '../data/foundationalDocs';

// ============================================================
// Portada tipo landing de Documentos Fundacionales.
// Explica qué es un documento fundacional y por qué le da contexto a
// un Proyecto de Claude, con un negocio inventado de bicicletas.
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
