/* productos.js: carga data/productos.json y construye las tarjetas.
   Se usa createElement y textContent (nunca innerHTML con datos). */
"use strict";

function esProductoValido(p) {
  return Boolean(p) && typeof p.nombre === "string" && typeof p.categoria === "string" &&
    typeof p.descripcion === "string" && Number.isFinite(p.precio) && p.precio > 0 &&
    /^[a-z0-9-]+$/.test(p.imagen);
}

async function cargarProductos() {
  const respuesta = await fetch("data/productos.json");
  if (!respuesta.ok) throw new Error(`Error HTTP ${respuesta.status}`);
  const datos = await respuesta.json();
  if (!Array.isArray(datos.productos)) throw new Error("Formato de datos no válido");
  return datos.productos.filter(esProductoValido);
}

function formatoSoles(valor) {
  return "S/ " + valor.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function crearElemento(etiqueta, clase, texto) {
  const elemento = document.createElement(etiqueta);
  if (clase) elemento.className = clase;
  if (texto !== undefined) elemento.textContent = texto;
  return elemento;
}

function crearImagen(producto) {
  const base = `img/productos/${producto.imagen}`;
  const medidas = "(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw";
  const picture = document.createElement("picture");
  const webp = document.createElement("source");
  webp.type = "image/webp";
  webp.srcset = `${base}-400.webp 400w, ${base}-800.webp 800w`;
  webp.sizes = medidas;
  const img = crearElemento("img", "img-ajustada");
  img.width = 800;
  img.height = 600;
  img.alt = producto.alt || producto.nombre;
  img.loading = "lazy";
  img.sizes = medidas;
  img.srcset = `${base}-400.jpg 400w, ${base}-800.jpg 800w`;
  img.src = `${base}-400.jpg`;
  picture.append(webp, img);
  return picture;
}

function crearTarjeta(producto) {
  const tarjeta = crearElemento("article", "card producto");
  const cuerpo = crearElemento("div", "card-body");
  const precio = crearElemento("p", "precio");
  precio.append(crearElemento("strong", "", formatoSoles(producto.precio)));
  precio.append(crearElemento("span", "", `por ${producto.unidad}`));
  if (producto.oferta && producto.precioAnterior) {
    const antes = crearElemento("span", "", "Antes: ");
    antes.append(crearElemento("del", "", formatoSoles(producto.precioAnterior)));
    precio.append(antes);
  }
  const agregar = crearElemento("button", "btn btn-linea mt-2", "Agregar a la cotización");
  agregar.type = "button";
  agregar.append(crearElemento("span", "visually-hidden", `: ${producto.nombre}`));
  Object.assign(agregar.dataset, { agregar: "", id: producto.id, nombre: producto.nombre, precio: String(producto.precio), unidad: producto.unidad });
  cuerpo.append(
    crearElemento("p", "producto-categoria", producto.categoria),
    crearElemento("h3", "card-title", producto.nombre),
    crearElemento("p", "card-text", producto.descripcion),
    precio,
    agregar
  );
  tarjeta.append(crearImagen(producto), cuerpo);
  return tarjeta;
}

function mostrarError(contenedor, reintentar) {
  const aviso = crearElemento("div", "alert alert-danger");
  aviso.setAttribute("role", "alert");
  aviso.append(crearElemento("p", "", "No se pudieron cargar los productos. Revisa tu conexión o abre el sitio con un servidor local (Live Server)."));
  const boton = crearElemento("button", "btn btn-accion", "Reintentar");
  boton.type = "button";
  boton.addEventListener("click", reintentar);
  aviso.append(boton);
  contenedor.replaceChildren(aviso);
}
