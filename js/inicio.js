/* inicio.js: ofertas de la semana en la portada. */
"use strict";

async function mostrarOfertas() {
  const zona = document.getElementById("ofertas");
  try {
    const productos = await cargarProductos();
    const ofertas = productos.filter((p) => p.oferta).slice(0, 3);
    zona.replaceChildren(...ofertas.map(crearTarjeta));
  } catch (error) {
    mostrarError(zona, mostrarOfertas);
  }
}

mostrarOfertas();
