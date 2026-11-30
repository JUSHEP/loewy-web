// Descripciones y materiales: por confirmar con el negocio.
export type Categoria = 'Diseño' | 'Negocios' | 'Gran formato' | 'Impresión' | 'Acabados' | 'Personalizados';

export interface Servicio {
  nombre: string;
  slug: string;
  categoria: Categoria;
  descripcion: string;
  fotos?: string[]; // rutas dentro de /public (hasta 3)
}

const pendiente = 'Descripción, materiales y tiempos de entrega por confirmar.';

export const servicios: Servicio[] = [
  { nombre: 'Diseño', slug: 'diseno', categoria: 'Diseño', descripcion: pendiente , fotos: ['trabajos/184.webp', 'trabajos/182.webp', 'trabajos/195.webp'] },
  { nombre: 'Letreros y avisos', slug: 'letreros-y-avisos', categoria: 'Negocios', descripcion: pendiente , fotos: ['trabajos/245.webp', 'trabajos/091.webp', 'trabajos/279.webp'] },
  { nombre: 'Impresión gran formato (plotter)', slug: 'gran-formato', categoria: 'Gran formato', descripcion: pendiente , fotos: ['trabajos/304.webp', 'trabajos/444.webp', 'trabajos/363.webp'] },
  { nombre: 'Corte láser', slug: 'corte-laser', categoria: 'Gran formato', descripcion: pendiente , fotos: ['trabajos/204.webp', 'trabajos/309.webp', 'trabajos/223.webp'] },
  { nombre: 'Plotter de corte', slug: 'plotter-de-corte', categoria: 'Gran formato', descripcion: pendiente , fotos: ['trabajos/346.webp', 'trabajos/349.webp', 'trabajos/023.webp'] },
  { nombre: 'Impresión láser', slug: 'impresion-laser', categoria: 'Impresión', descripcion: pendiente },
  { nombre: 'Impresión fotográfica', slug: 'impresion-fotografica', categoria: 'Impresión', descripcion: pendiente , fotos: ['trabajos/270.webp', 'trabajos/410.webp'] },
  { nombre: 'Laminación', slug: 'laminacion', categoria: 'Acabados', descripcion: pendiente },
  { nombre: 'Estampados', slug: 'estampados', categoria: 'Personalizados', descripcion: pendiente },
  { nombre: 'Sellos', slug: 'sellos', categoria: 'Negocios', descripcion: pendiente },
  { nombre: 'Anillado y empastado', slug: 'anillado-y-empastado', categoria: 'Acabados', descripcion: pendiente },
  { nombre: 'Instalación', slug: 'instalacion', categoria: 'Negocios', descripcion: pendiente , fotos: ['trabajos/110.webp', 'trabajos/314.webp', 'trabajos/376.webp'] },
  { nombre: 'Objetos personalizados (pocillos)', slug: 'personalizados', categoria: 'Personalizados', descripcion: pendiente , fotos: ['trabajos/295.webp', 'trabajos/333.webp', 'trabajos/408.webp'] },
];

export const categorias: Categoria[] = ['Diseño', 'Negocios', 'Gran formato', 'Impresión', 'Acabados', 'Personalizados'];

export const num = (i: number) => String(i + 1).padStart(2, '0');
