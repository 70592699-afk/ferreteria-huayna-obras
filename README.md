# Ferretería Huayna Obras

Sitio web de 7 páginas para una ferretería **ficticia** de Huancayo (Junín). Proyecto final de **Desarrollo Web I** (IESTP «María Rosario Araoz Pinto», docente Mag. Charles García Donayres). Proyecto 5 del catálogo del curso.

- Sitio publicado: https://70592699-afk.github.io/ferreteria-huayna-obras/
- Autor: Antony Gonzales

## Qué incluye

| Página | Contenido |
|---|---|
| `index.html` | Hero, categorías, ofertas (desde JSON), pasos y llamada a cotizar |
| `nosotros.html` | Historia desde 2008, almacén y política de reparto |
| `catalogo.html` | 13 productos desde `data/productos.json`, filtro por categoría, buscador, orden por precio o nombre, **lista de cotización** y **calculadora de materiales para muros** |
| `galeria.html` | Mosaico con CSS Grid y lightbox (`<dialog>`) |
| `testimonios.html` | Carrusel de 4 testimonios rotulados como ficticios |
| `faq.html` | Acordeón de 6 preguntas |
| `contacto.html` | Formulario de cotización validado, dirección, horario y WhatsApp |

## Tecnologías

HTML5 semántico, CSS3 (variables, Flexbox, Grid, mobile-first con quiebres en 320, 768 y 1024 px), **Bootstrap 5** (navbar, botones, tarjetas, formularios, tabla), JavaScript sin librerías, `fetch` de JSON, SEO (metaetiquetas, `sitemap.xml`, `robots.txt`).

## Cómo ejecutarlo

`fetch` no funciona con doble clic (`file://`). Usa un servidor local:

- Visual Studio Code: extensión **Live Server** → clic derecho en `index.html` → *Open with Live Server*.
- O en la terminal: `python -m http.server 8000` y abre http://localhost:8000

Pruebas de las funciones puras (requiere Node 18 o superior): `node tests/pruebas.js` (16 pruebas)

## Extras profesionales

- **Mi cotización**: el visitante agrega productos, cambia cantidades y ve el total referencial. Se guarda en `localStorage` (solo id, nombre, precio, unidad y cantidad; los datos se validan al leerlos). Con un clic pasa la lista al formulario de contacto.
- Orden del catálogo (precio o nombre), botón de WhatsApp, página `404.html` y datos estructurados (JSON-LD) en el inicio.
- Imágenes: ilustraciones fotorrealistas generadas por código (SVG con degradados, luces, texturas y sombras) exportadas a WebP y JPG en 2 o 3 tamaños.

## Funcionalidad propia (R17): calculadora de materiales para muros

- Las fórmulas y los rendimientos están en el objeto `CONFIG_MUROS` (`js/calculadora.js`), no dentro de las funciones.
- Margen de desperdicio configurable (5 % por defecto).
- Usa los precios del catálogo. Indica que es una estimación referencial.
- La lógica (`calculadora.js`) está separada del DOM (`calculadora-ui.js`) y tiene 10 pruebas en `tests/pruebas.js`.
- Resultado en región `aria-live`. Permite pasar el cálculo al formulario de cotización.

## Estructura

```
index.html … contacto.html   (7 páginas)
css/styles.css               hoja propia; css/vendor/ = Bootstrap; css/fonts/ = tipografías
js/                          main, cotizacion, productos, inicio, catalogo, calculadora, calculadora-ui, validacion
data/productos.json          catálogo
img/                         ilustraciones en WebP y JPG, tres tamaños
docs/                        sitemap, bitácora de IA, ficha de pruebas, guías
tests/pruebas.js             casos de prueba
```

## Declaración de uso de inteligencia artificial

Se usó el asistente **Claude (Anthropic)** para: generar el código base, las **descripciones de los 12+ ítems del catálogo**, los **textos alternativos (alt)**, las **ilustraciones SVG fotorrealistas** (exportadas a WebP/JPG) y los textos de ejemplo. Todo fue revisado por el autor.
Qué se verificó y corrigió: ver `docs/bitacora-ia.md`.
No se usaron datos personales reales. Empresa, precios, teléfonos, direcciones y testimonios son **ficticios**.

## Créditos

Ilustraciones originales generadas con IA (sin personas ni marcas reales). Tipografías Barlow Condensed y Roboto (SIL OFL, vía Fontsource). Bootstrap 5 (MIT).
