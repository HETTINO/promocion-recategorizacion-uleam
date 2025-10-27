document.addEventListener("DOMContentLoaded", () => {
  const solicitudes = [
    { id: 101, docente: "María López", tipo: "Promoción", facultad: "Ingeniería" },
    { id: 102, docente: "Carlos Pérez", tipo: "Recategorización", facultad: "Educación" }
  ];

  const tabla = document.getElementById("tablaRevisor");
  const filtro = document.getElementById("filtroFacultad");

  function mostrarSolicitudes(facultad) {
    tabla.innerHTML = "";
    solicitudes
      .filter(s => !facultad || s.facultad === facultad)
      .forEach(s => {
        const fila = document.createElement("tr");
        fila.innerHTML = `
          <td>${s.id}</td>
          <td>${s.docente}</td>
          <td>${s.tipo}</td>
          <td>${s.facultad}</td>
          <td>
            <button onclick="verDocumentos(${s.id})">Ver</button>
            <button onclick="aprobar(${s.id})">Aprobar</button>
            <button onclick="rechazar(${s.id})">Rechazar</button>
          </td>
        `;
        tabla.appendChild(fila);
      });
  }

  filtro.addEventListener("change", () => {
    mostrarSolicitudes(filtro.value);
  });

  mostrarSolicitudes();
});

function verDocumentos(id) {
  alert(`Mostrando documentos de la solicitud #${id} (simulado)`);
}

function aprobar(id) {
  alert(`Solicitud #${id} aprobada (simulado)`);
}

function rechazar(id) {
  alert(`Solicitud #${id} rechazada (simulado)`);
}
