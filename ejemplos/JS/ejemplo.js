// Conexión entre HTML y JavaScript
const formulario = document.querySelector("#formulario");
const resultado = document.querySelector("#resultado");

// Otros selectores
const destacado = document.querySelector(".destacado");
const titulo = document.querySelector("h1");
const nombre = document.querySelector("#nombre");

formulario.addEventListener("submit", function (event) {
  event.preventDefault();

  destacado.textContent = `¡Hola, ${nombre.value.trim()}! El párrafo fue seleccionado con querySelector(".destacado").`;
  resultado.textContent = `El título seleccionado con querySelector("h1") es: ${titulo.textContent}`;
});
