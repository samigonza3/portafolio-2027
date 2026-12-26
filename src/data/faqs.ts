// Preguntas frecuentes de las landings. Viven aquí para que las use tanto
// la página (React) como el prerender (datos estructurados FAQPage).
import { MENTORIA } from './oferta';

const PRECIO = `${MENTORIA.precio} COP ${MENTORIA.periodo} (${MENTORIA.precioUsd})`;

export const FAQS_DROPSHIPPING = [
  {
    q: '¿Cómo recibo el Blueprint?',
    a: 'Cuando confirmo tu pago te envío por WhatsApp el PDF y la imagen resumida, el mismo día.',
  },
  {
    q: '¿Me sirve si no vendo productos físicos?',
    a: 'Sí. La etapa 00 te ayuda a elegir tu camino y cada etapa explica qué cambia para artesanía, producto digital o servicio.',
  },
  {
    q: '¿Tengo que ver videos?',
    a: 'No. Es una guía para leer y aplicar a tu ritmo, con tablas y plantillas.',
  },
  {
    q: '¿Puedo pagar desde fuera de Colombia?',
    a: 'Sí. Escríbeme por WhatsApp y te paso la forma de pago.',
  },
];

export const FAQS_MENTORIA = [
  {
    q: '¿Cuánto cuesta y cómo se paga?',
    a: `${PRECIO} por ${MENTORIA.horasMes} horas de sesiones privadas. Te comparto el link de pago cuando confirmamos tu cupo, antes de la primera sesión.`,
  },
  {
    q: '¿Tengo que comprometerme por varios meses?',
    a: 'No. La mentoría se renueva mes a mes y decides al final de cada ciclo si continúas.',
  },
  {
    q: '¿Qué pasa si todavía no he vendido nada?',
    a: 'Puedes entrar igual, siempre que tengas el capital y el tiempo para probar. La primera sesión se enfoca en elegir qué vender y montar la base correctamente.',
  },
  {
    q: '¿Las sesiones son en grupo?',
    a: 'No. Todas las sesiones son 1 a 1, solo tú y yo por videollamada, para trabajar directamente sobre tu negocio y tus números.',
  },
  {
    q: '¿Qué necesito tener listo para la primera sesión?',
    a: 'Acceso a tu página o tienda y a tus cuentas de anuncios si ya las tienes, tus números del último mes y claridad sobre cuánto capital y tiempo puedes invertir.',
  },
  {
    q: '¿Me garantizas resultados?',
    a: 'No. Te doy método, números y acompañamiento directo, pero los resultados dependen de tu oferta, tu mercado, tu ejecución y tu constancia.',
  },
];
