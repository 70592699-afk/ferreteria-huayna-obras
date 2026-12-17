# Guía de Git, GitHub y despliegue (R12 y R16)

Pide **mínimo 15 commits repartidos, 2 ramas y 2 pull requests**. El historial debe reflejar tu trabajo real, así que haz los commits tú a medida que revisas cada parte. Sugerencia de commits (uno por paso):

```bash
git init -b main
git add .gitignore README.md && git commit -m "docs: agrega README y .gitignore"
git add docs/sitemap-y-wireframe.md && git commit -m "docs: agrega sitemap y wireframe"
git add css/vendor css/fonts && git commit -m "chore: agrega Bootstrap 5 y tipografías"
git add css/styles.css && git commit -m "style: variables de marca y estilos base"
git add index.html && git commit -m "feat: página de inicio"
git add nosotros.html && git commit -m "feat: página nosotros"
git add js/cotizacion.js && git commit -m "feat: lista de cotización persistente"
git add data js/productos.js js/inicio.js js/catalogo.js catalogo.html && git commit -m "feat: catálogo dinámico con filtro"
git add galeria.html img && git commit -m "feat: galería e imágenes WebP"
git add testimonios.html faq.html js/main.js && git commit -m "feat: carrusel, acordeón, menú y lightbox"
git add contacto.html js/validacion.js && git commit -m "feat: formulario con validación"
git add js/calculadora.js js/calculadora-ui.js tests && git commit -m "feat: calculadora de muros con pruebas"
git add sitemap.xml robots.txt 404.html && git commit -m "seo: sitemap, robots y página 404"
git add docs/bitacora-ia.md && git commit -m "docs: bitácora de IA"
git add docs/ficha-de-pruebas.md docs/guia-git-y-despliegue.md && git commit -m "docs: ficha de pruebas y guía"
```
Si trabajan en equipo, cada integrante hace sus commits. Para llegar a 15, haz cambios pequeños reales (ajustar un texto, un color, tu nombre en el README).

## Ramas y pull requests
```bash
git remote add origin https://github.com/TU_USUARIO/ferreteria-huayna-obras.git
git push -u origin main
git switch -c feature/ajustes-contraste   # edita algo real y haz commit
git push -u origin feature/ajustes-contraste
git switch main && git switch -c feature/textos-faq
git push -u origin feature/textos-faq
```
En GitHub abre un Pull Request por cada rama (*Compare & pull request*) y haz *Merge*.

## Despliegue (elige uno)
- **GitHub Pages**: Settings → Pages → Branch `main` / carpeta raíz. URL: `https://TU_USUARIO.github.io/ferreteria-huayna-obras/`
- **Netlify**: netlify.com → *Add new site* → *Deploy manually* y arrastra la carpeta, o conéctalo al repositorio.

Después del despliegue cambia `URL` en `sitemap.xml`, `robots.txt` y las etiquetas `canonical`/`og:url` por tu URL real (búsqueda y reemplazo de `https://70592699-afk.github.io/ferreteria-huayna-obras/`).

## Lighthouse antes y después (R14)
Chrome → F12 → pestaña Lighthouse → *Analyze page load* en `index.html` publicado. Guarda la captura. «Antes» puedes tomarlo con una copia sin WebP ni lazy-load, o con tu primera versión; «después» con la versión final.
