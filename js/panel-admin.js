const listaUsuarios = document.getElementById("listaUsuarios");

function agregarUsuario() {
  const correo = document.getElementById("nuevoUsuario").value.trim();
  if (correo) {
    const item = document.createElement("li");
    item.textContent = correo;
    listaUsuarios.appendChild(item);
    document.getElementById("nuevoUsuario").value = "";
  } else {
    alert("Ingrese un correo válido.");
  }
}

function guardarCriterio() {
  const categoria = document.getElementById("categoria").value;
  const texto = document.getElementById("criterioTexto").value.trim();
  if (texto) {
    alert(`Criterio para ${categoria} guardado (simulado).`);
    document.getElementById("criterioTexto").value = "";
  } else {
    alert("Debe escribir los criterios.");
  }
}

function generarReporte() {
  const resultado = document.getElementById("resultadoReporte");
  resultado.innerHTML = "<p>Reporte generado: 12 solicitudes pendientes, 8 aprobadas, 3 rechazadas.</p>";
}
