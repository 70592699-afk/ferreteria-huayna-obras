/* main.js: menú hamburguesa, acordeón, carrusel y lightbox. */
"use strict";

document.documentElement.classList.replace("no-js", "js");

/* Menú hamburguesa */
function iniciarMenu() {
  const boton = document.querySelector(".boton-menu");
  const menu = document.getElementById("menu");
  if (!boton || !menu) return;

  function cambiar(abrir) {
    menu.classList.toggle("show", abrir);
    boton.setAttribute("aria-expanded", String(abrir));
  }
  boton.addEventListener("click", () => cambiar(!menu.classList.contains("show")));
  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && menu.classList.contains("show")) {
      cambiar(false);
      boton.focus();
    }
  });
  menu.addEventListener("click", (evento) => {
    if (evento.target.closest("a")) cambiar(false);
  });
}

/* Acordeón de preguntas frecuentes */
function iniciarAcordeon() {
  const botones = [...document.querySelectorAll(".pregunta-boton")];
  function abrir(boton, estado) {
    boton.setAttribute("aria-expanded", String(estado));
    document.getElementById(boton.getAttribute("aria-controls")).hidden = !estado;
  }
  botones.forEach((boton, indice) => {
    abrir(boton, indice === 0);
    boton.addEventListener("click", () => abrir(boton, boton.getAttribute("aria-expanded") !== "true"));
    /* Flechas, Inicio y Fin mueven el foco entre preguntas */
    boton.addEventListener("keydown", (evento) => {
      const destinos = { ArrowDown: indice + 1, ArrowUp: indice - 1, Home: 0, End: botones.length - 1 };
      if (!(evento.key in destinos)) return;
      evento.preventDefault();
      botones[(destinos[evento.key] + botones.length) % botones.length].focus();
    });
  });
}

/* Carrusel de testimonios (sin avance automático) */
function iniciarCarrusel() {
  const carrusel = document.querySelector(".carrusel");
  if (!carrusel) return;
  const diapositivas = [...carrusel.querySelectorAll(".diapositiva")];
  const controles = carrusel.querySelector(".carrusel-controles");
  const zonaPuntos = carrusel.querySelector(".puntos");
  let actual = 0;

  const puntos = diapositivas.map((diapositiva, indice) => {
    const punto = document.createElement("button");
    punto.type = "button";
    punto.className = "punto";
    punto.textContent = String(indice + 1);
    punto.setAttribute("aria-label", `Ver testimonio ${indice + 1}`);
    punto.addEventListener("click", () => mostrar(indice));
    zonaPuntos.append(punto);
    return punto;
  });

  function mostrar(indice) {
    actual = (indice + diapositivas.length) % diapositivas.length;
    diapositivas.forEach((d, i) => { d.hidden = i !== actual; });
    puntos.forEach((p, i) => p.setAttribute("aria-current", String(i === actual)));
  }
  controles.querySelectorAll("[data-paso]").forEach((boton) => {
    boton.addEventListener("click", () => mostrar(actual + Number(boton.dataset.paso)));
  });
  carrusel.addEventListener("keydown", (evento) => {
    if (evento.key === "ArrowLeft") mostrar(actual - 1);
    if (evento.key === "ArrowRight") mostrar(actual + 1);
  });
  controles.hidden = false;
  mostrar(0);
}

/* Lightbox de la galería con <dialog>: atrapa el foco y se cierra con Esc */
function iniciarVisor() {
  const visor = document.getElementById("visor");
  if (!visor || typeof visor.showModal !== "function") return;
  const enlaces = [...document.querySelectorAll(".abrir-foto")];
  const imagen = document.getElementById("visor-imagen");
  const titulo = document.getElementById("visor-titulo");
  let actual = 0;

  function mostrar(indice) {
    actual = (indice + enlaces.length) % enlaces.length;
    const enlace = enlaces[actual];
    imagen.src = enlace.getAttribute("href");
    imagen.alt = enlace.querySelector("img").alt;
    titulo.textContent = `${enlace.dataset.titulo} (${actual + 1} de ${enlaces.length})`;
  }
  enlaces.forEach((enlace, indice) => {
    enlace.addEventListener("click", (evento) => {
      evento.preventDefault();
      mostrar(indice);
      visor.showModal();
    });
  });
  visor.querySelector("[data-cerrar]").addEventListener("click", () => visor.close());
  visor.querySelectorAll("[data-mover]").forEach((boton) => {
    boton.addEventListener("click", () => mostrar(actual + Number(boton.dataset.mover)));
  });
  visor.addEventListener("keydown", (evento) => {
    if (evento.key === "ArrowLeft") mostrar(actual - 1);
    if (evento.key === "ArrowRight") mostrar(actual + 1);
  });
  visor.addEventListener("click", (evento) => {
    if (evento.target === visor) visor.close(); // clic fuera de la imagen
  });
  visor.addEventListener("close", () => enlaces[actual].focus());
}

iniciarMenu();
iniciarAcordeon();
iniciarCarrusel();
iniciarVisor();
