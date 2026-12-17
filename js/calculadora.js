/* calculadora.js: LÓGICA de la calculadora de muros (sin DOM).
   Todos los rendimientos están en CONFIG_MUROS, fuera de las funciones. */
"use strict";

const CONFIG_MUROS = Object.freeze({
  desperdicio: 0.05,        // 5 % por roturas y cortes
  desperdicioMaximo: 0.20,
  areaMinima: 1,
  areaMaxima: 5000,
  idCemento: "cemento-portland",
  ladrillos: {
    "kk-soga": {
      nombre: "King Kong 18 huecos, muro de soga", idProducto: "ladrillo-king-kong",
      ladrillosPorM2: 39, bolsasCementoPorM2: 0.22, dibujo: { ancho: 80, alto: 30 }
    },
    "kk-cabeza": {
      nombre: "King Kong 18 huecos, muro de cabeza", idProducto: "ladrillo-king-kong",
      ladrillosPorM2: 66, bolsasCementoPorM2: 0.47, dibujo: { ancho: 46, alto: 30 }
    },
    "pandereta-soga": {
      nombre: "Pandereta, tabique de soga", idProducto: "ladrillo-pandereta",
      ladrillosPorM2: 39, bolsasCementoPorM2: 0.19, dibujo: { ancho: 80, alto: 30 }
    }
  }
});

/* Redondea hacia arriba ignorando residuos de coma flotante (2.0000000001 -> 2) */
function redondearArriba(valor) {
  return Math.ceil(Number(valor.toFixed(6)));
}

function redondear2(valor) {
  return Math.round((valor + Number.EPSILON) * 100) / 100;
}

/* Devuelve un objeto con los errores por campo (vacío si todo es válido) */
function validarEntradaMuro({ metros, tipo, desperdicio }, config = CONFIG_MUROS) {
  const errores = {};
  if (!Number.isFinite(metros) || metros < config.areaMinima || metros > config.areaMaxima) {
    errores.metros = `Ingresa un área entre ${config.areaMinima} y ${config.areaMaxima} m².`;
  }
  if (!Object.prototype.hasOwnProperty.call(config.ladrillos, tipo)) {
    errores.tipo = "Elige un tipo de ladrillo.";
  }
  if (!Number.isFinite(desperdicio) || desperdicio < 0 || desperdicio > config.desperdicioMaximo) {
    errores.desperdicio = `Ingresa un margen entre 0 y ${config.desperdicioMaximo * 100} %.`;
  }
  return errores;
}

/* precios = { ladrilloMillar: número, cementoBolsa: número } */
function calcularMuro({ metros, tipo, desperdicio = CONFIG_MUROS.desperdicio }, precios, config = CONFIG_MUROS) {
  if (Object.keys(validarEntradaMuro({ metros, tipo, desperdicio }, config)).length > 0) {
    throw new RangeError("Datos del muro no válidos");
  }
  const datos = config.ladrillos[tipo];
  const factor = 1 + desperdicio;
  const ladrillos = redondearArriba(metros * datos.ladrillosPorM2 * factor);
  const bolsas = redondearArriba(metros * datos.bolsasCementoPorM2 * factor);
  const costoLadrillos = redondear2(ladrillos * precios.ladrilloMillar / 1000);
  const costoCemento = redondear2(bolsas * precios.cementoBolsa);
  return { ladrillos, bolsas, costoLadrillos, costoCemento, total: redondear2(costoLadrillos + costoCemento) };
}

if (typeof module !== "undefined") module.exports = { CONFIG_MUROS, redondearArriba, validarEntradaMuro, calcularMuro };
