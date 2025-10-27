document.addEventListener("DOMContentLoaded", () => {
  const lista = document.getElementById("listaNotificaciones");
  const notificaciones = [
    "Su solicitud #101 ha sido aprobada.",
    "Nuevo comentario en solicitud #102.",
    "Recuerde subir los documentos faltantes antes del 15 de octubre."
  ];

  notificaciones.forEach(n => {
    const item = document.createElement("li");
    item.textContent = n;
    lista.appendChild(item);
  });
});
