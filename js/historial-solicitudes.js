// js/historial-solicitudes.js - VERSIÓN CORRECTA
document.addEventListener("DOMContentLoaded", () => {
  const gestor = new DataManager();
  const solicitudes = gestor.obtenerSolicitudes();
  const tabla = document.getElementById("tablaHistorial");

  // Limpiar tabla completamente
  tabla.innerHTML = '';

  if (solicitudes.length === 0) {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td colspan="6" style="text-align: center; padding: 30px; color: #666;">
        No hay solicitudes guardadas. Envía una solicitud de promoción para verla aquí.
      </td>
    `;
    tabla.appendChild(fila);
  } else {
    // Mostrar SOLO las solicitudes REALES del localStorage
    solicitudes.forEach(s => {
      const fila = document.createElement("tr");
      fila.innerHTML = `
        <td>${s.id}</td>
        <td>${s.tipo}</td>
        <td>${s.estado}</td>
        <td>${s.fecha}</td>
        <td>${s.datos.nombre}</td>
        <td><a href="#" class="descargar-xml" data-id="${s.id}">Descargar XML</a></td>
      `;
      tabla.appendChild(fila);
    });

    agregarBotonesExportacion();
  }
});

function agregarBotonesExportacion() {
  const main = document.querySelector('main');
  
  const botonesDiv = document.createElement('div');
  botonesDiv.className = 'botones-exportacion';
  
  const botonXML = document.createElement('button');
  botonXML.textContent = '📄 Exportar XML';
  botonXML.className = 'boton-exportar';
  botonXML.onclick = exportarTodoXML;
  
  const botonJSON = document.createElement('button');
  botonJSON.textContent = '📊 Exportar JSON';
  botonJSON.className = 'boton-exportar';
  botonJSON.onclick = exportarTodoJSON;
  
  botonesDiv.appendChild(botonXML);
  botonesDiv.appendChild(botonJSON);
  
  const h2 = document.querySelector('h2');
  if (h2) {
    h2.parentNode.insertBefore(botonesDiv, h2.nextSibling);
  }
}

function exportarTodoXML() {
  const gestor = new DataManager();
  const solicitudes = gestor.obtenerSolicitudes();
  
  if (solicitudes.length === 0) {
    alert('No hay solicitudes para exportar.');
    return;
  }
  
  const xml = gestor.generarXML();
  const fecha = new Date().toISOString().split('T')[0];
  gestor.descargarArchivo(xml, `solicitudes-uleam-${fecha}.xml`, 'application/xml');
  
  alert(`✅ ${solicitudes.length} solicitudes exportadas en formato XML`);
}

function exportarTodoJSON() {
  const gestor = new DataManager();
  const solicitudes = gestor.obtenerSolicitudes();
  
  if (solicitudes.length === 0) {
    alert('No hay solicitudes para exportar.');
    return;
  }
  
  const datos = {
    sistema: "ULEAM - Sistema de Promociones",
    fechaExportacion: new Date().toISOString(),
    totalSolicitudes: solicitudes.length,
    solicitudes: solicitudes
  };
  
  const json = JSON.stringify(datos, null, 2);
  const fecha = new Date().toISOString().split('T')[0];
  gestor.descargarArchivo(json, `solicitudes-uleam-${fecha}.json`, 'application/json');
  
  alert(`✅ ${solicitudes.length} solicitudes exportadas en formato JSON`);
}