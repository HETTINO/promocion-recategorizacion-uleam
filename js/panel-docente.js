document.addEventListener("DOMContentLoaded", () => {
  const solicitudes = [
    { id: 1, tipo: "Promoción", estado: "Pendiente", fecha: "2025-10-10" },
    { id: 2, tipo: "Recategorización", estado: "Aprobado", fecha: "2025-09-20" }
  ];

  const tabla = document.getElementById("tablaSolicitudes");

  solicitudes.forEach(s => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${s.id}</td>
      <td>${s.tipo}</td>
      <td>${s.estado}</td>
      <td>${s.fecha}</td>
      <td><button>Ver</button> <button>Editar</button></td>
    `;
    tabla.appendChild(fila);
  });
});