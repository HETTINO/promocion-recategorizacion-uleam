document.getElementById("documentoForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const tipo = document.getElementById("tipoDoc").value;
  const archivo = document.getElementById("archivo").files[0];
  const comentario = document.getElementById("comentario").value.trim();
  const mensaje = document.getElementById("mensajeEnvio");

  if (!tipo || !archivo) {
    mensaje.textContent = "Por favor, seleccione tipo y archivo.";
    mensaje.style.color = "red";
    return;
  }

  mensaje.textContent = "Documento enviado exitosamente";
  mensaje.style.color = "green";
  this.reset();
});