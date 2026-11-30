# Loewy Design · Web

Sitio de Loewy Design (diseño e impresión, Bogotá) hecho con **Astro**. Estático, liviano y pensado primero para celular.

## Correr en tu computador

```bash
npm install
npm run dev        # abre http://localhost:4321
npm run build      # genera la versión final en /dist
```

## Publicar en Vercel

1. Sube esta carpeta a un repositorio de GitHub.
2. En Vercel: **Add New → Project**, elige el repositorio. Vercel detecta Astro solo (build: `npm run build`, salida: `dist`).
3. Cuando tengan dominio, agrégalo en Vercel y crea la variable de entorno `SITE_URL` (ej. `https://www.tudominio.com`). Eso activa las URL canónicas para Google.

## Dónde se cambia cada cosa

| Qué | Archivo |
|---|---|
| WhatsApp, horario, días, dirección, redes | `src/data/negocio.ts` |
| Servicios (nombres, categorías, descripciones) | `src/data/servicios.ts` |
| Trabajos del portafolio y sus fotos | `src/data/portafolio.ts` |
| Colores, tipografías, espaciados (mismos nombres que en Figma) | `src/styles/tokens.css` |
| Logo | `src/components/Logo.astro` |

## Pendiente por confirmar

- Días de atención, dirección, redes sociales y política de datos.
- Descripción, materiales y tiempos de cada servicio.
- Fotos reales del portafolio y de cada servicio (en `src/assets/` y la ruta en los datos).
- Textos de la Home ("Cómo trabajamos") validados con el negocio.
- Dominio (`SITE_URL`).

## Notas

- **Animación del logo**: una vez por visita, dura ~1,2 s, se salta tocando la pantalla y no aparece si el celular tiene "reducir movimiento".
- **Chat con IA (futuro)**: el botón flotante vive en `#chat-anchor` (`src/components/WhatsAppFab.astro`); ahí se conecta el chat propio.
- `npm run build:preview` genera una versión autocontenida solo para la vista previa (no se usa en Vercel).
