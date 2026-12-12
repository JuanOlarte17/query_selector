const formulario = document.querySelector("#formulario");
const resultado = document.querySelector("#resultado");

formulario.addEventListener("submit", function (event) {
  event.preventDefault();

  const datos = new FormData(formulario);
  const aprendiz = {};

  for (const [campo, valor] of datos.entries()) {
    aprendiz[campo] = valor;
  }

  // FormData solo incluye una casilla si está marcada.
  aprendiz.acepta = datos.has("acepta") ? "Sí" : "No";

  // localStorage guarda texto; JSON permite guardar y recuperar objetos.
  localStorage.setItem("aprendiz", JSON.stringify(aprendiz));

  mostrarAprendiz(aprendiz);
});

function mostrarAprendiz(aprendiz) {
  resultado.replaceChildren();

  for (const [campo, valor] of Object.entries(aprendiz)) {
    const parrafo = document.createElement("p");
    parrafo.textContent = `${campo}: ${valor}`;
    resultado.append(parrafo);
  }
}

// Al abrir o actualizar la página, muestra el último registro guardado.
const aprendizGuardado = localStorage.getItem("aprendiz");

if (aprendizGuardado) {
  mostrarAprendiz(JSON.parse(aprendizGuardado));
}
