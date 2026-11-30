// Datos del negocio. Lo que dice "por confirmar" debe validarse antes de publicar.
export const negocio = {
  nombre: 'Loewy Design',
  descripcion: 'Diseño en Bogotá: letreros y avisos, gran formato, corte láser, sellos, estampados y objetos personalizados.',
  ciudad: 'Bogotá',
  pais: 'CO',
  whatsapp: '573104085295', // +57 310 408 5295
  whatsappVisible: '310 408 5295',
  // Asesoría personalizada directa con el diseñador
  disenador: { whatsapp: '573108715265', visible: '310 871 5265' },
  horario: '11:30 a. m. – 11:30 p. m.',
  dias: 'Lunes a sábado' as string | null,
  direccion: 'Diagonal 69B Sur #78I-06' as string | null,
  mapa: {
    lat: 4.6026053,
    lng: -74.1902055,
    url: 'https://maps.app.goo.gl/JVyqGGnnb5hyx9cz7',
  },
  redes: [] as { nombre: string; url: string }[], // por confirmar
  coordenadas: '4.60° N · 74.19° W', // ubicación del local
  // Barra superior de anuncios. activo: false → vuelve la barra con coordenadas y horario.
  // tema: 'navidad' (tribal navideño en rojo) o 'normal' (franja negra lisa).
  anuncio: { activo: true, tema: 'navidad', texto: 'Felices navidades' } as { activo: boolean; tema: 'navidad' | 'normal'; texto: string },
};

export const mensajeGeneral = 'Hola, Loewy Design. Quiero cotizar un trabajo.';

export function waLink(mensaje: string = mensajeGeneral, numero: string = negocio.whatsapp) {
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
}

export const mensajeDisenador = 'Hola, quiero una asesoría personalizada con el diseñador.';
export const waDisenador = () => waLink(mensajeDisenador, negocio.disenador.whatsapp);
