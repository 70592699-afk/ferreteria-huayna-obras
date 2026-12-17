/* cotizacion.js: lista de cotización del visitante.
   La lógica (funciones puras) está separada del DOM. Se guarda en localStorage
   solo id, nombre, precio, unidad y cantidad: ningún dato personal. */
"use strict";

const CLAVE_COTIZACION = "huayna-cotizacion-v1";
const CANTIDAD_MAXIMA = 9999;

function esItemCotizacion(i) {
  return Boolean(i) && typeof i.id === "string" && /^[a-z0-9-]{1,60}$/.test(i.id) &&
    typeof i.nombre === "string" && i.nombre.length > 0 && i.nombre.length <= 120 &&
    typeof i.unidad === "string" && i.unidad.length <= 20 &&
    Number.isFinite(i.precio) && i.precio > 0 &&
    Number.isInteger(i.cantidad) && i.cantidad >= 1 && i.cantidad <= CANTIDAD_MAXIMA;
}

/* Valida lo que se lee del navegador: puede estar vacío, dañado o manipulado */
function limpiarLista(lista) {
  return Array.isArray(lista) ? lista.filter(esItemCotizacion).slice(0, 50) : [];
}

function agregarItem(lista, producto, cantidad = 1) {
  const existente = lista.find((i) => i.id === producto.id);
  if (existente) {
    return lista.map((i) => (i.id === producto.id
      ? { ...i, cantidad: Math.min(CANTIDAD_MAXIMA, i.cantidad + cantidad) } : i));
  }
  const nuevo = { id: producto.id, nombre: producto.nombre, precio: producto.precio, unidad: producto.unidad, cantidad };
  return esItemCotizacion(nuevo) && lista.length < 50 ? [...lista, nuevo] : lista;
}

function quitarItem(lista, id) {
  return lista.filter((i) => i.id !== id);
}

function cambiarCantidad(lista, id, cantidad) {
  const n = Math.trunc(cantidad);
  if (!Number.isFinite(n) || n < 1) return quitarItem(lista, id);
  return lista.map((i) => (i.id === id ? { ...i, cantidad: Math.min(CANTIDAD_MAXIMA, n) } : i));
}

function totalCotizacion(lista) {
  const centavos = lista.reduce((suma, i) => suma + Math.round(i.precio * 100) * i.cantidad, 0);
  return centavos / 100;
}

function cantidadTotal(lista) {
  return lista.reduce((suma, i) => suma + i.cantidad, 0);
}

function solesCot(valor) {
  return "S/ " + valor.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/* Texto para pegar en el formulario de cotización */
function textoCotizacion(lista) {
  const lineas = lista.map((i) => `${i.cantidad} x ${i.nombre} (${solesCot(i.precio)} por ${i.unidad})`);
  return `${lineas.join("\n")}\nTotal referencial sin reparto: ${solesCot(totalCotizacion(lista))}`;
}

function leerCotizacion() {
  try {
    return limpiarLista(JSON.parse(localStorage.getItem(CLAVE_COTIZACION) || "[]"));
  } catch (error) {
    return [];
  }
}

function guardarCotizacion(lista) {
  try { localStorage.setItem(CLAVE_COTIZACION, JSON.stringify(lista)); } catch (error) { /* modo privado: se usa solo en memoria */ }
}

if (typeof document !== "undefined") {
  (function () {
    const panel = document.getElementById("panel-cot");
    if (!panel || typeof panel.showModal !== "function") return;
    const cuerpo = document.getElementById("panel-cot-cuerpo");
    const total = document.getElementById("panel-cot-total");
    const aviso = document.getElementById("aviso-cot");
    const contadores = document.querySelectorAll("[data-cot-n]");
    const acciones = panel.querySelector(".panel-acciones");
    let lista = leerCotizacion();
    let temporizador;

    const crear = (etiqueta, clase, texto) => {
      const e = document.createElement(etiqueta);
      if (clase) e.className = clase;
      if (texto !== undefined) e.textContent = texto;
      return e;
    };

    function anunciar(mensaje) {
      aviso.textContent = mensaje;
      aviso.classList.add("visible");
      clearTimeout(temporizador);
      temporizador = setTimeout(() => aviso.classList.remove("visible"), 2600);
    }

    function actualizar(guardar = true) {
      if (guardar) guardarCotizacion(lista);
      contadores.forEach((c) => { c.textContent = String(cantidadTotal(lista)); });
      total.textContent = solesCot(totalCotizacion(lista));
      acciones.hidden = lista.length === 0;
      if (lista.length === 0) {
        const vacio = crear("div", "panel-vacio");
        vacio.append(crear("p", "", "Todavía no agregaste productos."));
        const enlace = crear("a", "btn btn-accion", "Ver el catálogo");
        enlace.href = "catalogo.html";
        vacio.append(enlace);
        cuerpo.replaceChildren(vacio);
        return;
      }
      const ul = crear("ul", "panel-lista");
      lista.forEach((item) => {
        const li = crear("li", "panel-item");
        const info = crear("div", "panel-info");
        info.append(crear("strong", "", item.nombre), crear("span", "", `${solesCot(item.precio)} por ${item.unidad}`));
        const control = crear("div", "panel-control");
        const etiqueta = crear("label", "visually-hidden", `Cantidad de ${item.nombre}`);
        const entrada = crear("input", "form-control");
        entrada.type = "number"; entrada.min = "1"; entrada.max = String(CANTIDAD_MAXIMA); entrada.step = "1";
        entrada.value = String(item.cantidad); entrada.id = `cant-${item.id}`; etiqueta.htmlFor = entrada.id;
        entrada.addEventListener("change", () => {
          lista = cambiarCantidad(lista, item.id, Number(entrada.value));
          actualizar();
        });
        const quitar = crear("button", "btn btn-outline-danger btn-sm", "Quitar");
        quitar.type = "button";
        quitar.setAttribute("aria-label", `Quitar ${item.nombre}`);
        quitar.addEventListener("click", () => { lista = quitarItem(lista, item.id); actualizar(); anunciar(`Quitaste ${item.nombre}.`); });
        control.append(etiqueta, entrada, quitar);
        const subtotal = crear("p", "panel-subtotal", solesCot(Math.round(item.precio * 100) * item.cantidad / 100));
        li.append(info, control, subtotal);
        ul.append(li);
      });
      cuerpo.replaceChildren(ul);
    }

    document.addEventListener("click", (evento) => {
      const agregar = evento.target.closest("[data-agregar]");
      if (agregar) {
        const d = agregar.dataset;
        const antes = lista.length;
        lista = agregarItem(lista, { id: d.id, nombre: d.nombre, precio: Number(d.precio), unidad: d.unidad });
        actualizar();
        anunciar(lista.length === antes && !lista.some((i) => i.id === d.id)
          ? "No se pudo agregar el producto." : `Agregaste ${d.nombre} a tu cotización.`);
      }
      if (evento.target.closest("[data-abrir-cot]")) { actualizar(false); panel.showModal(); }
      if (evento.target.closest("[data-cerrar-cot]")) panel.close();
      if (evento.target.closest("[data-vaciar-cot]")) { lista = []; actualizar(); anunciar("Vaciaste tu lista de cotización."); }
      if (evento.target === panel) panel.close();
    });
    panel.addEventListener("close", () => {
      const boton = document.querySelector("[data-abrir-cot]");
      if (boton) boton.focus();
    });
    window.addEventListener("storage", (e) => { if (e.key === CLAVE_COTIZACION) { lista = leerCotizacion(); actualizar(false); } });
    actualizar(false);
  })();
}

if (typeof module !== "undefined") {
  module.exports = { limpiarLista, agregarItem, quitarItem, cambiarCantidad, totalCotizacion, cantidadTotal, textoCotizacion, esItemCotizacion };
}
