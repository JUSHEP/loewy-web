// Destacados del Home: trabajos REALES de Loewy (la foto del marco es real)
// presentados en una escena hecha con IA, con trabajadores de Loewy mirándolos.
// foco: punto que se conserva cuando la imagen se recorta (horizontal vertical).
export interface Destacado {
  titulo: string;
  categoria: string;
  imagen: string; // ruta dentro de /public
  alt: string;
  foco: string;
  cuadricula?: string[]; // si existe: cuadrícula 3×2 de trabajos reales en vez de la imagen
}

export const destacados: Destacado[] = [
  { titulo: 'Avisos luminosos', categoria: 'Letreros', imagen: 'destacados/1-galeria-letreros.webp', alt: 'Galería con el logo de Loewy Design y fotos de tres trabajos reales: Tabasco Gastrobar, Skygold y Districarnes MC', foco: '52% 50%' },
  { titulo: 'Impresión en gran formato', categoria: 'Impresión', imagen: 'destacados/2-plotter.webp', alt: 'Plotter de Loewy Design imprimiendo un paisaje de bosque rosado', foco: '51% 50%' },
  { titulo: 'Diseño de interiores', categoria: 'Interiores', imagen: 'portafolio/431.webp', alt: 'Cinco proyectos de diseño de interiores hechos por Loewy Design', foco: '50% 50%', cuadricula: ['portafolio/431.webp', 'portafolio/424.webp', 'portafolio/062.webp', 'portafolio/381.webp', 'portafolio/017.webp'] },
];
