// Cada página distinta del inicio se descarga solo cuando se visita.
import { createElement, lazy, type ComponentType } from 'react';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Loader = () => Promise<{ default: ComponentType<any> }>;

const loaders = {
  Blog: () => import('./components/Blog'),
  BlogPost: () => import('./components/BlogPost'),
  GoogleAdsChecklist: () => import('./components/GoogleAdsChecklist'),
  FoundationalDocsTool: () => import('./components/FoundationalDocsTool'),
  RutaClaraDiagnostico: () => import('./components/RutaClaraDiagnostico'),
  DropshippingMentoria: () => import('./components/DropshippingMentoria'),
  MentoriaPrivada: () => import('./components/MentoriaPrivada'),
  AdminCalendario: () => import('./components/AdminCalendario'),
  ReservarEspacio: () => import('./components/ReservarEspacio'),
  TextReaderTool: () => import('./components/TextReaderTool'),
  Herramientas: () => import('./components/Herramientas'),
  PoliticaPrivacidad: () => import('./components/LegalPage').then((m) => ({ default: m.PoliticaPrivacidad })),
  TerminosCondiciones: () => import('./components/LegalPage').then((m) => ({ default: m.TerminosCondiciones })),
} satisfies Record<string, Loader>;

type Nombre = keyof typeof loaders;

// Si se entra directo a una de estas rutas, su código se carga antes de
// montar React, para que el HTML prerenderizado no parpadee en blanco.
const porRuta: [RegExp, Nombre][] = [
  [/^\/blog$/, 'Blog'],
  [/^\/blog\/.+/, 'BlogPost'],
  [/^(\/recursos)?\/google-ads-checklist$/, 'GoogleAdsChecklist'],
  [/^\/herramientas\/foundational-docs$/, 'FoundationalDocsTool'],
  [/^(\/diagnostico|\/recursos\/ruta-clara)$/, 'RutaClaraDiagnostico'],
  [/^\/mentoria-dropshipping$/, 'DropshippingMentoria'],
  [/^\/empieza-aqui-tu-mentoria$/, 'MentoriaPrivada'],
  [/^\/admin\/calendario$/, 'AdminCalendario'],
  [/^\/reservar-espacio$/, 'ReservarEspacio'],
  [/^\/herramientas\/text-reader$/, 'TextReaderTool'],
  [/^\/herramientas$/, 'Herramientas'],
  [/^\/privacidad$/, 'PoliticaPrivacidad'],
  [/^\/terminos$/, 'TerminosCondiciones'],
];

const listos: Partial<Record<Nombre, ComponentType>> = {};

export const Paginas = Object.fromEntries(
  (Object.keys(loaders) as Nombre[]).map((nombre) => {
    const Diferida = lazy(loaders[nombre] as Loader);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const Pagina = (props: any) => {
      const Lista = (listos[nombre] ?? Diferida) as ComponentType<object>;
      return createElement(Lista, props);
    };
    return [nombre, Pagina];
  })
// eslint-disable-next-line @typescript-eslint/no-explicit-any
) as Record<Nombre, ComponentType<any>>;

export async function precargarRuta(pathname: string) {
  const ruta = pathname.replace(/\/+$/, '') || '/';
  const nombre = porRuta.find(([re]) => re.test(ruta))?.[1];
  if (nombre) listos[nombre] = (await (loaders[nombre] as Loader)()).default;
}
