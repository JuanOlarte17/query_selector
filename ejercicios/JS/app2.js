const formulario = document.querySelector("#formulario");
const resultado = document.querySelector("#resultado");

// Guardar datos del formulario
formulario.addEventListener("submit", function (event) {

  event.preventDefault();

  const datos = new FormData(formulario);

  const mascota = {};

  // Los campos opcionales vacíos se omiten y se conservan todos los servicios.
  for (const [campo, valor] of datos.entries()) {
    if (campo === "servicios" || valor.trim() === "") {
      continue;
    }
    mascota[campo] = valor;
  }
  mascota.servicios = datos.getAll("servicios");

  // Guardar en localStorage
  localStorage.setItem("mascota", JSON.stringify(mascota));

  // Mostrar información actualizada
  mostrarDatos();

});

// Función para mostrar los datos guardados
function mostrarDatos() {

  const mascotaGuardada = localStorage.getItem("mascota");
  const mascota = mascotaGuardada ? JSON.parse(mascotaGuardada) : null;

  resultado.replaceChildren();

  if (mascota) {
    for (const [campo, valor] of Object.entries(mascota)) {
      const fila = document.createElement("tr");
      const celdaCampo = document.createElement("td");
      const celdaValor = document.createElement("td");

      celdaCampo.textContent = campo;
      celdaValor.textContent = Array.isArray(valor) ? valor.join(", ") : valor;
      fila.append(celdaCampo, celdaValor);
      resultado.append(fila);
    }
  }
}

// Mostrar datos al cargar la página
mostrarDatos();
