/* catalogo.js: filtro por categoría y buscador por nombre. */
"use strict";

/* Función pura: quita tildes y mayúsculas para comparar textos */
function normalizar(texto) {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

/* Función pura: devuelve los productos que cumplen ambos filtros */
function filtrarProductos(productos, categoria, busqueda) {
  const termino = normalizar(busqueda);
  return productos.filter((p) =>
    (categoria === "todas" || p.categoria === categoria) && normalizar(p.nombre).includes(termino));
}

/* Función pura: devuelve una copia ordenada, sin alterar la lista original */
function ordenarProductos(productos, criterio) {
  const copia = [...productos];
  if (criterio === "precio-asc") return copia.sort((a, b) => a.precio - b.precio);
  if (criterio === "precio-desc") return copia.sort((a, b) => b.precio - a.precio);
  if (criterio === "nombre") return copia.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
  return copia;
}

if (typeof document !== "undefined") {
  const zona = document.getElementById("catalogo");
  const conteo = document.getElementById("conteo");
  const buscar = document.getElementById("buscar");
  const orden = document.getElementById("orden");
  const botones = [...document.querySelectorAll("[data-categoria]")];
  let todos = [];
  let categoria = "todas";

  const pintar = () => {
    const visibles = ordenarProductos(filtrarProductos(todos, categoria, buscar.value), orden.value);
    zona.replaceChildren(...visibles.map(crearTarjeta));
    if (visibles.length === 0) {
      zona.append(crearElemento("p", "estado", "No hay productos con ese nombre. Prueba otra palabra o elige «Todas»."));
    }
    conteo.textContent = `${visibles.length} ${visibles.length === 1 ? "producto" : "productos"}`;
  };

  const elegir = (nueva) => {
    categoria = botones.some((b) => b.dataset.categoria === nueva) ? nueva : "todas";
    botones.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.categoria === categoria)));
  };

  const iniciar = async () => {
    try {
      todos = await cargarProductos();
      pintar();
      document.dispatchEvent(new CustomEvent("productos-listos", { detail: todos }));
    } catch (error) {
      mostrarError(zona, iniciar);
    }
  };

  botones.forEach((boton) => boton.addEventListener("click", () => {
    elegir(boton.dataset.categoria);
    pintar();
  }));
  buscar.addEventListener("input", pintar);
  orden.addEventListener("change", pintar);
  elegir(new URLSearchParams(location.search).get("categoria"));
  iniciar();
}

if (typeof module !== "undefined") module.exports = { normalizar, filtrarProductos, ordenarProductos };
