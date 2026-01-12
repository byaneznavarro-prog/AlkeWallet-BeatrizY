// login.js
$(document).ready(function () {
  // ===============================
  // Crear contenedor para mensajes
  // ===============================
  if ($("#loginMessage").length === 0) {
    // Si no existe, lo agregamos arriba del formulario
    $("#loginForm").prepend('<div id="loginMessage" class="mb-3"></div>');
  }

  // ===============================
  // Manejo del evento submit
  // ===============================
  $("#loginForm").submit(function (e) {
    e.preventDefault(); // Evita que la página se recargue

    // ===============================
    // Obtener valores con jQuery
    // ===============================
    const email = $("#email").val().trim(); // Selector jQuery para email
    const password = $("#password").val().trim(); // Selector jQuery para contraseña

    // ===============================
    // Credenciales correctas (ejemplo)
    // ===============================
    const CORRECT_EMAIL = "usuario@ejemplo.com";
    const CORRECT_PASSWORD = "123456";

    // ===============================
    // Limpiar mensajes previos
    // ===============================
    $("#loginMessage").html("");

    // ===============================
    // Validar credenciales
    // ===============================
    if (email === CORRECT_EMAIL && password === CORRECT_PASSWORD) {
      // ===============================
      // Mostrar alerta de éxito (Bootstrap)
      // ===============================
      $("#loginMessage").html(`
        <div class="alert alert-success text-center" role="alert">
          ¡Inicio de sesión exitoso! Redirigiendo...
        </div>
      `);

      // ===============================
      // Redirigir a menu.html después de 1 segundo
      // ===============================
      setTimeout(function () {
        window.location.href = "menu.html"; // Ruta de tu menú principal
      }, 1000);
    } else {
      // ===============================
      // Mostrar alerta de error (Bootstrap)
      // ===============================
      $("#loginMessage").html(`
        <div class="alert alert-danger text-center" role="alert">
          Email o contraseña incorrectos. Intenta nuevamente.
        </div>
      `);

      // ===============================
      // Limpiar campo de contraseña
      // ===============================
      $("#password").val("");
    }
  });
});
