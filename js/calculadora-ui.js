/* calculadora-ui.js: conecta la lógica de calculadora.js con la página. */
"use strict";

(function () {
  const formulario = document.getElementById("form-calculadora");
  if (!formulario) return;
  const { metros, tipo, desperdicio } = formulario.elements;
  const resultado = document.getElementById("resultado");
  const enlace = document.getElementById("pasar-cotizacion");
  let productos = [];

  Object.entries(CONFIG_MUROS.ladrillos).forEach(([clave, datos]) => {
    tipo.add(new Option(datos.nombre, clave));
  });
  desperdicio.value = CONFIG_MUROS.desperdicio * 100;

  /* Dibuja en SVG el aparejo del ladrillo elegido */
  function dibujarMuro() {
    const svg = document.getElementById("muro-dibujo");
    const { ancho, alto } = CONFIG_MUROS.ladrillos[tipo.value].dibujo;
    const junta = 5;
    const piezas = [];
    const crear = (x, y, w, h, color) => {
      const r = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      Object.entries({ x, y, width: w, height: h, fill: color }).forEach(([k, v]) => r.setAttribute(k, v));
      return r;
    };
    piezas.push(crear(0, 0, 480, 210, "#D9D3CA"));
    for (let fila = 0; fila * (alto + junta) < 210; fila++) {
      for (let x = fila % 2 ? -(ancho + junta) / 2 : 0; x < 480; x += ancho + junta) {
        piezas.push(crear(x, fila * (alto + junta), ancho, alto, "#B9582A"));
      }
    }
    svg.replaceChildren(...piezas);
  }

  function buscarPrecio(id) {
    const producto = productos.find((p) => p.id === id);
    return producto ? producto.precio : null;
  }

  function leerEntrada() {
    return {
      metros: metros.value === "" ? NaN : Number(metros.value),
      tipo: tipo.value,
      desperdicio: desperdicio.value === "" ? NaN : Number(desperdicio.value) / 100
    };
  }

  function marcarErrores(errores) {
    ["metros", "tipo", "desperdicio"].forEach((nombre) => {
      formulario.elements[nombre].setAttribute("aria-invalid", String(nombre in errores));
      document.getElementById(`${nombre}-error`).textContent = errores[nombre] || "";
    });
  }

  function limpiarResultado(mensaje) {
    resultado.replaceChildren(crearElemento("p", "", mensaje));
    enlace.hidden = true;
  }

  function pintarResultado(entrada, calculo) {
    const datos = CONFIG_MUROS.ladrillos[entrada.tipo];
    const margen = Math.round(entrada.desperdicio * 100);
    const tabla = crearElemento("table", "table table-sm");
    tabla.append(crearElemento("caption", "visually-hidden", "Detalle de materiales estimados"));
    const filas = [
      ["Material", "Cantidad", "Costo"],
      ["Ladrillos", `${calculo.ladrillos.toLocaleString("en-US")} unidades`, formatoSoles(calculo.costoLadrillos)],
      ["Cemento (42,5 kg)", `${calculo.bolsas} ${calculo.bolsas === 1 ? "bolsa" : "bolsas"}`, formatoSoles(calculo.costoCemento)]
    ];
    filas.forEach((fila, i) => {
      const tr = document.createElement("tr");
      fila.forEach((texto, j) => {
        const celda = crearElemento(i === 0 || j === 0 ? "th" : "td", "", texto);
        if (celda.tagName === "TH") celda.scope = i === 0 ? "col" : "row";
        tr.append(celda);
      });
      tabla.append(tr);
    });
    resultado.replaceChildren(
      crearElemento("p", "", `${entrada.metros} m² · ${datos.nombre} · incluye ${margen} % de desperdicio.`),
      tabla,
      crearElemento("p", "total", `Total aproximado: ${formatoSoles(calculo.total)}`),
      crearElemento("p", "", "Estimación referencial.")
    );
    const lista = `${calculo.ladrillos} ladrillos (${datos.nombre}) y ${calculo.bolsas} bolsas de cemento de 42,5 kg para ${entrada.metros} m² de muro.`;
    enlace.href = `contacto.html?materiales=${encodeURIComponent(lista)}#cotizacion`;
    enlace.hidden = false;
  }

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const entrada = leerEntrada();
    const errores = validarEntradaMuro(entrada);
    marcarErrores(errores);
    const primero = Object.keys(errores)[0];
    if (primero) {
      limpiarResultado(`Revisa los datos: ${Object.values(errores).join(" ")}`);
      formulario.elements[primero].focus();
      return;
    }
    const precios = {
      ladrilloMillar: buscarPrecio(CONFIG_MUROS.ladrillos[entrada.tipo].idProducto),
      cementoBolsa: buscarPrecio(CONFIG_MUROS.idCemento)
    };
    if (precios.ladrilloMillar === null || precios.cementoBolsa === null) {
      limpiarResultado("Todavía no se cargaron los precios del catálogo. Recarga la página e inténtalo otra vez.");
      return;
    }
    pintarResultado(entrada, calcularMuro(entrada, precios));
  });

  /* Si cambian los datos, el resultado anterior deja de ser válido */
  formulario.addEventListener("input", () => {
    if (!enlace.hidden) limpiarResultado("Cambiaste los datos. Presiona «Calcular materiales».");
  });
  tipo.addEventListener("change", dibujarMuro);
  document.addEventListener("productos-listos", (evento) => { productos = evento.detail; });
  dibujarMuro();
})();
