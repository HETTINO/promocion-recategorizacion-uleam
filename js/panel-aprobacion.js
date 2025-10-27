function aprobar() {
  const resolucion = document.getElementById("resolucion").value.trim();
  if (resolucion) {
    alert("Solicitud aprobada con resolución: " + resolucion);
  } else {
    alert("Debe escribir una resolución antes de aprobar.");
  }
}

function rechazar() {
  const resolucion = document.getElementById("resolucion").value.trim();
  if (resolucion) {
    alert("Solicitud rechazada con resolución: " + resolucion);
  } else {
    alert("Debe escribir una resolución antes de rechazar.");
  }
}

function solicitarInfo() {
  const resolucion = document.getElementById("resolucion").value.trim();
  if (resolucion) {
    alert("Se ha solicitado más información: " + resolucion);
  } else {
    alert("Debe escribir una observación antes de solicitar más información.");
  }
}
