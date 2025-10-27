document.getElementById("formRecategorizacion").addEventListener("submit", function (e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const cedula = document.getElementById("cedula").value.trim();
  const facultad = document.getElementById("facultad").value.trim();
  const categoriaActual = document.getElementById("categoriaActual").value.trim();
  const tiempoCategoria = document.getElementById("tiempoCategoria").value.trim();
  const justificacion = document.getElementById("justificacion").value.trim();

  const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
  const cedulaValida = /^[0-2][0-9]{9}$/;

  const errores = {
    nombre: "errorNombre",
    cedula: "errorCedula",
    facultad: "errorFacultad",
    categoriaActual: "errorCategoriaActual",
    tiempoCategoria: "errorTiempoCategoria",
    justificacion: "errorJustificacion"
  };
  Object.values(errores).forEach(id => document.getElementById(id).textContent = "");

  let valido = true;

  if (!nombre || !soloLetras.test(nombre)) {
    document.getElementById("errorNombre").textContent = "Ingrese solo letras en el nombre.";
    valido = false;
  }

  if (!cedula || !cedulaValida.test(cedula)) {
    document.getElementById("errorCedula").textContent = "Ingrese una cédula válida de 10 dígitos.";
    valido = false;
  }

  if (!facultad || !soloLetras.test(facultad)) {
    document.getElementById("errorFacultad").textContent = "Ingrese solo letras en la facultad.";
    valido = false;
  }

  if (!categoriaActual || !soloLetras.test(categoriaActual)) {
    document.getElementById("errorCategoriaActual").textContent = "Ingrese solo letras en la categoría actual.";
    valido = false;
  }

  if (!tiempoCategoria || isNaN(tiempoCategoria) || parseInt(tiempoCategoria) < 0) {
    document.getElementById("errorTiempoCategoria").textContent = "Ingrese el tiempo en años (número positivo).";
    valido = false;
  }

  if (!justificacion) {
    document.getElementById("errorJustificacion").textContent = "La justificación es obligatoria.";
    valido = false;
  }

  if (valido) {
    document.getElementById("mensajeExito").textContent = "✅ Solicitud enviada correctamente.";
    this.reset();
  }
});
