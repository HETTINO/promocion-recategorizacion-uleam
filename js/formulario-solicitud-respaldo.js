document.getElementById("solicitudForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const tipo = document.getElementById("tipo").value;
  const actual = document.getElementById("categoriaActual").value.trim();
  const solicitada = document.getElementById("categoriaSolicitada").value.trim();
  const justificacion = document.getElementById("justificacion").value.trim();
  const mensaje = document.getElementById("mensajeExito");

  if (tipo && actual && solicitada && justificacion) {
    mensaje.textContent = "Solicitud guardada exitosamente (simulado)";
    this.reset();
  } else {
    mensaje.textContent = "Por favor, complete todos los campos.";
    mensaje.style.color = "red";
  }
});