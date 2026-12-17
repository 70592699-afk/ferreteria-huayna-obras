# Guía para el informe (Anexo A) y la sustentación

El informe debe ir en la **plantilla institucional y APA 7** (si no, no se evalúa). Estructura y qué poner:

1. **Carátula, índice, lista de figuras**: plantilla del instituto.
2. **Introducción**: Huayna Obras vende materiales en Huancayo; los clientes llaman para preguntar precios y cantidades; el sitio ofrece catálogo, calculadora y cotización.
3. **Análisis**: personas usuarias (Maestro Teófilo, 49 años; Rosa, 38 años), requisitos R01–R18 y alcance.
4. **Diseño**: sitemap y wireframe (`docs/sitemap-y-wireframe.md`); paleta de la ficha (#1D4E89, #C2410C, #F4B400, #F2F4F7, #1B1F24) y tipografías Barlow Condensed y Roboto; **Bootstrap 5** porque el navbar, la rejilla y los formularios aceleran el trabajo y traen accesibilidad base. Concepto propio: papel de plano y wincha de medir.
5. **Desarrollo**: capturas de las 7 páginas en celular, tableta y escritorio; explica la calculadora (fórmula en `CONFIG_MUROS`).
6. **Pruebas y calidad**: Lighthouse antes/después, axe (0 violaciones), ficha de pruebas.
7. **Uso de IA**: `docs/bitacora-ia.md`.
8. **Conclusiones**.
9. **Referencias APA 7**: W3C WAI (2023), WCAG 2.2; MDN Web Docs; web.dev; Bootstrap 5; Fontsource.
10. **Anexos**: URL del sitio y del repositorio, ficha de pruebas.

## Sustentación (10 min)
Empresa y necesidad (1) · diseño y framework (2) · demo en vivo: 7 páginas, filtro, formulario, calculadora (4) · calidad (2) · IA y equipo (1).
Preguntas probables: ¿Qué hace `calcularMuro` y cómo la probó? ¿Por qué Grid en el catálogo y Flexbox en el menú? ¿Qué cambiaría con 500 productos? (paginación o búsqueda con retraso).
