// js/data-manager.js - NUEVO ARCHIVO
class DataManager {
    constructor() {
        this.storageKey = 'solicitudes_uleam';
    }

    guardarSolicitud(datos) {
        const solicitudes = this.obtenerSolicitudes();
        
        const nuevaSolicitud = {
            id: 'PROM-' + Date.now(),
            fecha: new Date().toLocaleString(),
            tipo: 'promocion',
            datos: datos,
            estado: 'pendiente'
        };
        
        solicitudes.push(nuevaSolicitud);
        localStorage.setItem(this.storageKey, JSON.stringify(solicitudes));
        
        return nuevaSolicitud;
    }

    obtenerSolicitudes() {
        const datos = localStorage.getItem(this.storageKey);
        return datos ? JSON.parse(datos) : [];
    }

    generarXML() {
        const solicitudes = this.obtenerSolicitudes();
        
        let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
        xml += '<solicitudes institucion="ULEAM">\n';
        
        solicitudes.forEach(s => {
            xml += '  <solicitud>\n';
            xml += `    <id>${s.id}</id>\n`;
            xml += `    <fecha>${s.fecha}</fecha>\n`;
            xml += `    <tipo>${s.tipo}</tipo>\n`;
            xml += `    <nombre>${this.escapeXML(s.datos.nombre)}</nombre>\n`;
            xml += `    <cedula>${s.datos.cedula}</cedula>\n`;
            xml += `    <facultad>${this.escapeXML(s.datos.facultad)}</facultad>\n`;
            xml += `    <estado>${s.estado}</estado>\n`;
            xml += '  </solicitud>\n';
        });
        
        xml += '</solicitudes>';
        return xml;
    }

    descargarArchivo(contenido, nombre, tipo) {
        const blob = new Blob([contenido], { type: tipo });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = nombre;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    escapeXML(texto) {
        if (!texto) return '';
        return texto
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&apos;');
    }
}

window.DataManager = DataManager;