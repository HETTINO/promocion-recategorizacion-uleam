document.addEventListener("DOMContentLoaded", () => {
  const historial = [
    {
      id: 101,
      tipo: "Promoción",
      estado: "Aprobado",
      fecha: "2025-10-12",
      documentos: ["Título.pdf", "Informe.pdf"],
      resolucion: "Resolución_101.pdf"
    },
    {
      id: 102,
      tipo: "Recategorización",
      estado: "Rechazado",
      fecha: "2025-09-30",
      documentos: ["Certificado.pdf"],
      resolucion: "Resolución_102.pdf"
    }
  ];

  const tabla = document.getElementById("tablaHistorial");

  historial.forEach(s => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${s.id}</td>
      <td>${s.tipo}</td>
      <td>${s.estado}</td>
      <td>${s.fecha}</td>
      <td>${s.documentos.map(doc => `<a href="#">${doc}</a>`).join(", ")}</td>
      <td><a href="#">${s.resolucion}</a></td>
    `;
    tabla.appendChild(fila);
  });
});
