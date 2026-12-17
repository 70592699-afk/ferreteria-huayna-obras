# Bitácora de uso de IA (Anexo B)

| N.° | Prompt usado (resumido) | Problema o riesgo encontrado | Cómo se verificó o corrigió |
|---|---|---|---|
| 1 | «Crea el sitio de Ferretería Huayna Obras según la ficha del proyecto 5.» | La IA puede inventar datos de la empresa. | Se usaron solo los datos de la ficha. Dirección y teléfono se rotularon como ficticios. No hay premios ni cifras de clientes. |
| 2 | «Escribe la descripción de cada producto del catálogo (13 ítems).» | Rendimientos o usos técnicos pueden ser incorrectos. | Se revisó cada texto con el uso real del material. Se evitaron promesas de calidad o certificaciones. |
| 3 | «Redacta el texto alt de cada imagen.» | Alt genéricos («imagen») o que afirmen que es una foto real. | Cada alt describe el contenido y empieza con «Ilustración de referencia:». |
| 4 | «Genera ilustraciones en SVG de los productos y del almacén.» | Podrían parecer fotos reales o copiar marcas. | Se revisaron todas en una hoja de contactos. No hay marcas; los rótulos («CEMENTO», «HUAYNA OBRAS») son genéricos o propios. |
| 5 | «Programa la calculadora de muros con rendimientos configurables.» | Rendimientos (39 ladrillos/m², 0,22 bolsas/m²) son referenciales y pueden variar. | Están en `CONFIG_MUROS` para ajustarlos. Se muestra el aviso de estimación. Se comprobó a mano: 10 m² × 39 × 1,05 = 409,5 → 410. 10 pruebas automáticas. |
| 6 | «Escribe testimonios de ejemplo.» | Podrían parecer reseñas reales. | Cada testimonio dice «Testimonio de ejemplo (ficticio)», sin nombres propios. |
| 7 | «Valida el formulario con expresiones regulares.» | `toISOString()` usa hora UTC y puede dar la fecha de mañana en Perú. | Se reemplazó por `fechaLocal()` y se probó la regla «fecha no anterior a hoy». |
| 8 | «Revisa la accesibilidad con axe.» | axe marcó `role="group"` no permitido en un `<article>` del carrusel. | Se cambió por `<div>`. Axe quedó con 0 violaciones en las 7 páginas. |

| 9 | «Agrega una lista de cotización con localStorage.» | Lo guardado en el navegador puede estar dañado o manipulado; sumar precios con decimales da errores (3 × 2.20). | `limpiarLista` descarta datos inválidos y el total se calcula en centavos enteros. 6 pruebas automáticas. |
| 10 | «Mejora las imágenes para que parezcan reales.» | Un error de mis funciones de dibujo pintó el suelo de negro (opacidad leída como radio). | Se detectó al revisar la hoja de contactos de las 22 imágenes y se corrigió la función. |
| 11 | «Revisa la accesibilidad otra vez.» | axe marcó que el nombre accesible de «Agregar a la cotización» no coincidía con el texto visible, y regiones fuera de landmarks. | Se agregó el nombre del producto en un `visually-hidden` y se envolvió el panel en un `<aside>`. 0 violaciones. |

**Agrega aquí al menos un error propio de la IA que hayas detectado tú** al probar el sitio: el docente pregunta «¿Qué error le dio la IA y cómo lo detectó?».
