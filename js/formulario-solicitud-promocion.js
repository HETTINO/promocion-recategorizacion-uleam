document.getElementById("formPromocion").addEventListener("submit", function (e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const cedula = document.getElementById("cedula").value.trim();
  const facultad = document.getElementById("facultad").value.trim();
  const categoriaActual = document.getElementById("categoriaActual").value.trim();
  const categoriaAspirada = document.getElementById("categoriaAspirada").value.trim();
  const dedicacion = document.getElementById("dedicacion").value;
  const fechaIngreso = document.getElementById("fechaIngreso").value;

  const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
  const cedulaValida = /^[0-2][0-9]{9}$/;

  const errores = {
    nombre: "errorNombre",
    cedula: "errorCedula",
    facultad: "errorFacultad",
    categoriaActual: "errorCategoriaActual",
    categoriaAspirada: "errorCategoriaAspirada",
    dedicacion: "errorDedicacion",
    fechaIngreso: "errorFechaIngreso"
  };
  Object.values(errores).forEach(id => document.getElementById(id).textContent = "");

  let valido = true;

  if (!nombre || !soloLetras.test(nombre)) {
    document.getElementById("errorNombre").textContent = "Ingrese solo letras en el nombre.";
    valido = false;
  }

  if (!cedula || !cedulaValida.test(cedula)) {
    document.getElementById("errorCedula").textContent = "Ingrese una cédula válida de 10 dígitos.";
    valido = false;
  }

  if (!facultad || !soloLetras.test(facultad)) {
    document.getElementById("errorFacultad").textContent = "Ingrese solo letras en la facultad.";
    valido = false;
  }

  if (!categoriaActual || !soloLetras.test(categoriaActual)) {
    document.getElementById("errorCategoriaActual").textContent = "Ingrese solo letras en la categoría actual.";
    valido = false;
  }

  if (!categoriaAspirada || !soloLetras.test(categoriaAspirada)) {
    document.getElementById("errorCategoriaAspirada").textContent = "Ingrese solo letras en la categoría aspirada.";
    valido = false;
  }

  if (!dedicacion) {
    document.getElementById("errorDedicacion").textContent = "Seleccione el régimen de dedicación.";
    valido = false;
  }

  if (!fechaIngreso) {
    document.getElementById("errorFechaIngreso").textContent = "Seleccione la fecha de ingreso.";
    valido = false;
  }

  if (valido) {
    const datosFormulario = {
      nombre: nombre,
      cedula: cedula,
      facultad: facultad,
      categoriaActual: categoriaActual,
      categoriaAspirada: categoriaAspirada,
      dedicacion: dedicacion,
      fechaIngreso: fechaIngreso
    };

    const gestor = new DataManager();
    const solicitudGuardada = gestor.guardarSolicitud(datosFormulario);

    const mensajeDiv = document.getElementById("mensajeExito");
    mensajeDiv.innerHTML = "";
    mensajeDiv.classList.add("mensaje-exito");
    
    mensajeDiv.innerHTML = `
      <h4>✅ Solicitud Guardada</h4>
      <p><strong>ID:</strong> ${solicitudGuardada.id}</p>
      <p><strong>Fecha:</strong> ${solicitudGuardada.fecha}</p>
      <p><strong>Estado:</strong> ${solicitudGuardada.estado}</p>
      <p>Los datos se guardaron.</p>
    `;
    
    this.reset();
  }
});