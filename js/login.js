 function validarLogin() {
      const usuario = document.getElementById("usuario").value.trim();
      const clave = document.getElementById("clave").value.trim();

      if (usuario === "docente" && clave === "1234") {
        window.location.href = "html/panel-docente.html";
      } else if (usuario === "revisor" && clave === "1234") {
        window.location.href = "html/panel-revisor.html";
      } else if (usuario === "aprobador" && clave === "1234") {
        window.location.href = "html/panel-aprobacion.html";
      } else if (usuario === "admin" && clave === "1234") {
        window.location.href = "html/panel-admin.html";
      } else{
        document.getElementById("mensajeError").textContent = "Usuario o clave incorrectos.";
      }
    }