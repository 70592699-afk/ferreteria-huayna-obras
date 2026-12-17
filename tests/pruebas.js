/* Casos de prueba de las funciones puras. Ejecutar: node tests/pruebas.js */
const assert = require("node:assert/strict");
const { calcularMuro, validarEntradaMuro } = require("../js/calculadora.js");
const { validarCampo, tipoDocumento } = require("../js/validacion.js");
const { filtrarProductos, ordenarProductos } = require("../js/catalogo.js");
const cot = require("../js/cotizacion.js");
const { productos } = require("../data/productos.json");

const precio = (id) => productos.find((p) => p.id === id).precio;
const kk = { ladrilloMillar: precio("ladrillo-king-kong"), cementoBolsa: precio("cemento-portland") };
const pandereta = { ladrilloMillar: precio("ladrillo-pandereta"), cementoBolsa: precio("cemento-portland") };
let total = 0;
function probar(nombre, funcion) { funcion(); total++; console.log("OK  " + nombre); }

probar("10 m² soga con 5 %: 410 ladrillos, 3 bolsas, S/ 523.50", () =>
  assert.deepEqual(calcularMuro({ metros: 10, tipo: "kk-soga", desperdicio: 0.05 }, kk),
    { ladrillos: 410, bolsas: 3, costoLadrillos: 430.5, costoCemento: 93, total: 523.5 }));
probar("20 m² cabeza con 5 %: 1386 ladrillos y 10 bolsas", () => {
  const r = calcularMuro({ metros: 20, tipo: "kk-cabeza", desperdicio: 0.05 }, kk);
  assert.equal(r.ladrillos, 1386); assert.equal(r.bolsas, 10); assert.equal(r.total, 1765.3);
});
probar("15 m² pandereta sin desperdicio: 585 ladrillos y 3 bolsas", () => {
  const r = calcularMuro({ metros: 15, tipo: "pandereta-soga", desperdicio: 0 }, pandereta);
  assert.equal(r.ladrillos, 585); assert.equal(r.bolsas, 3); assert.equal(r.total, 549.3);
});
probar("El desperdicio por defecto es 5 %", () =>
  assert.equal(calcularMuro({ metros: 10, tipo: "kk-soga" }, kk).ladrillos, 410));
probar("Rechaza área vacía, negativa, tipo inexistente y margen excesivo", () => {
  assert.ok(validarEntradaMuro({ metros: NaN, tipo: "kk-soga", desperdicio: 0.05 }).metros);
  assert.ok(validarEntradaMuro({ metros: -4, tipo: "kk-soga", desperdicio: 0.05 }).metros);
  assert.ok(validarEntradaMuro({ metros: 5, tipo: "adobe", desperdicio: 0.05 }).tipo);
  assert.ok(validarEntradaMuro({ metros: 5, tipo: "kk-soga", desperdicio: 0.5 }).desperdicio);
  assert.throws(() => calcularMuro({ metros: 0, tipo: "kk-soga" }, kk), RangeError);
});
probar("Documento: 8 dígitos es DNI, 11 es RUC, otros no valen", () => {
  assert.equal(tipoDocumento("12345678"), "DNI");
  assert.equal(tipoDocumento("20123456789"), "RUC");
  assert.equal(tipoDocumento("123456789"), null);
  assert.equal(tipoDocumento("1234567a"), null);
});
probar("Celular: 9 dígitos que empiezan con 9", () => {
  assert.equal(validarCampo("celular", "987654321"), "");
  assert.notEqual(validarCampo("celular", "887654321"), "");
  assert.notEqual(validarCampo("celular", "98765432"), "");
});
probar("Fecha de entrega no anterior a hoy", () => {
  assert.equal(validarCampo("fecha", "2026-12-17", "2026-12-17"), "");
  assert.notEqual(validarCampo("fecha", "2026-12-16", "2026-12-17"), "");
});
probar("El catálogo tiene al menos 12 ítems en 4 categorías", () => {
  assert.ok(productos.length >= 12);
  assert.equal(new Set(productos.map((p) => p.categoria)).size, 4);
});
probar("Filtro combinado por categoría y nombre, sin importar tildes", () => {
  assert.equal(filtrarProductos(productos, "todas", "electrico").length, 1);
  assert.equal(filtrarProductos(productos, "Fierro y ladrillos", "ladrillo").length, 2);
  assert.equal(filtrarProductos(productos, "Cemento y agregados", "martillo").length, 0);
});
const cem = { id: "cemento-portland", nombre: "Cemento Portland bolsa 42,5 kg", precio: 31, unidad: "bolsa" };
const cable = { id: "cable-electrico", nombre: "Cable eléctrico 2,5 mm² (m)", precio: 2.2, unidad: "m" };
probar("Cotización: agregar el mismo producto suma la cantidad", () => {
  let l = cot.agregarItem([], cem); l = cot.agregarItem(l, cem, 2);
  assert.equal(l.length, 1); assert.equal(l[0].cantidad, 3);
});
probar("Cotización: total sin errores de coma flotante (3 x 2.20 + 2 x 31)", () => {
  let l = cot.agregarItem([], cable, 3); l = cot.agregarItem(l, cem, 2);
  assert.equal(cot.totalCotizacion(l), 68.6); assert.equal(cot.cantidadTotal(l), 5);
});
probar("Cotización: cantidad 0 o inválida quita el producto; cambiar y quitar funcionan", () => {
  let l = cot.agregarItem(cot.agregarItem([], cem), cable);
  assert.equal(cot.cambiarCantidad(l, "cemento-portland", 5)[0].cantidad, 5);
  assert.equal(cot.cambiarCantidad(l, "cemento-portland", 0).length, 1);
  assert.equal(cot.cambiarCantidad(l, "cemento-portland", NaN).length, 1);
  assert.equal(cot.quitarItem(l, "cable-electrico").length, 1);
});
probar("Cotización: descarta datos manipulados al leer del navegador", () => {
  const sucia = [{ id: "ok-1", nombre: "A", precio: 5, unidad: "u", cantidad: 2 }, { id: "<img>", nombre: "x", precio: 5, unidad: "u", cantidad: 1 },
    { id: "ok-2", nombre: "B", precio: -3, unidad: "u", cantidad: 1 }, { id: "ok-3", nombre: "C", precio: 3, unidad: "u", cantidad: 1.5 }, null, "texto"];
  assert.equal(cot.limpiarLista(sucia).length, 1); assert.deepEqual(cot.limpiarLista("no es lista"), []);
});
probar("Cotización: el texto para el formulario incluye cantidades y total", () => {
  const t = cot.textoCotizacion(cot.agregarItem([], cem, 2));
  assert.ok(t.includes("2 x Cemento Portland") && t.includes("S/ 62.00"));
});
probar("Orden: por precio y por nombre, sin alterar la lista original", () => {
  const copia = productos.map((p) => p.id);
  assert.equal(ordenarProductos(productos, "precio-asc")[0].id, "cable-electrico");
  assert.equal(ordenarProductos(productos, "precio-desc")[0].id, "ladrillo-king-kong");
  assert.equal(ordenarProductos(productos, "nombre")[0].nombre.startsWith("Alambre"), true);
  assert.deepEqual(productos.map((p) => p.id), copia);
});
console.log(`\n${total} pruebas superadas.`);
