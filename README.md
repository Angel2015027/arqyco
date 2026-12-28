# ARQ & Co — Servicios Integrales

Sitio de una sola página (solo frontend): React, TypeScript, Vite, Tailwind CSS y Framer Motion.

```bash
npm install
npm run dev      # desarrollo
npm run build    # compilación en dist/
npm run lint
npm run deploy   # compila y publica en GitHub Pages
```

## Estructura

| Carpeta | Contenido |
| --- | --- |
| `src/data` | Textos, servicios, clientes y casos |
| `src/components/sections` | Una sección de la página por archivo |
| `src/components/layout` | Navegación, pie y elementos fijos |
| `src/components/shared` | Piezas reutilizables |
| `src/hooks` | Lógica de formularios y fotografías |
| `src/lib` | Estilos comunes, enlaces de contacto y utilidades |

## Fotografías de Antes / Después

Cada escenario tiene su carpeta, con dos archivos en minúsculas y sin tildes:

```
src/assets/antes-despues/caso-01/antes.jpg
src/assets/antes-despues/caso-01/despues.jpg
…
src/assets/antes-despues/caso-06/despues.jpg
```

- Formatos: `.jpg`, `.jpeg`, `.png`, `.webp` o `.avif` (no `.heic`).
- Un caso aparece en cuanto existen sus dos fotos.
- Títulos, descripciones y alcance se editan en `src/data/cases.ts`, donde `display` define cómo se comparan:
  `landscape` o `portrait` (deslizador, mismo encuadre en ambas fotos) o `pair` (lado a lado, ángulos distintos).

## Logo

- `src/assets/logo/logo.png`: isotipo blanco sobre fondo transparente, para el menú y el pie.
- `public/favicon.png`: isotipo oscuro, para la pestaña del navegador.

## Logos de clientes

Colocar en `src/assets/clientes/` con estos nombres: `gap`, `mango`, `springfield`, `old-navy`, `pf-changs` y
`banana-republic` (`.svg` de preferencia, o `.png` / `.webp`).

- Fondo transparente y sin márgenes vacíos. En PNG: 600 px de ancho o 160 px de alto, como mínimo.
- El sitio los muestra en blanco, sea cual sea su color. Si el logo tiene un fondo de color (un cuadro o un óvalo),
  usar la versión blanca oficial con las letras caladas; de lo contrario se vería como un bloque blanco.
- Las marcas sin archivo muestran su nombre en texto. La lista se edita en `src/data/clients.ts`.

## Formularios

No hay backend: los formularios abren WhatsApp (o el correo) con el mensaje redactado. Un enlace de
WhatsApp no admite archivos, así que las fotografías del ticket se adjuntan en el chat o con el menú
de compartir del dispositivo.
