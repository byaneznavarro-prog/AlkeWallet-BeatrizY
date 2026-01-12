$(document).ready(function () {
  // ============================
  // ANIMACIÓN AL CARGAR
  // ============================
  $(".container").hide().fadeIn(800);

  // ============================
  // ANIMACIÓN BOTONES
  // ============================
  $(".btn").hover(
    function () {
      $(this).css("transform", "scale(1.05)");
    },
    function () {
      $(this).css("transform", "scale(1)");
    }
  );

  // ============================
  // FUNCIÓN PARA ACTUALIZAR TARJETAS FINANCIERAS
  // ============================
  function actualizarTarjetas() {
    // SALDO DISPONIBLE
    let saldo = parseFloat(localStorage.getItem("saldo")) || 1000000;
    $("#saldo").text("$" + saldo.toLocaleString());

    // MOVIMIENTOS
    let movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];

    // INICIALIZAR TOTALES
    let totalDepositos = 0;
    let totalEnvios = 0;

    // RECORRER MOVIMIENTOS Y SUMAR SEGÚN EL TIPO
    movimientos.forEach(function (mov) {
      const tipo = (mov.tipo || "").toLowerCase();  // normalizamos el tipo
      const monto = parseFloat(mov.monto) || 0;     // aseguramos que sea número

      if (tipo === "depósito") totalDepositos += monto;
      if (tipo === "envío" || tipo === "envio") totalEnvios += monto;
    });

    // ACTUALIZAR TARJETAS
    $("#totalRecibido").text("$" + totalDepositos.toLocaleString());
    $("#totalEnviado").text("$" + totalEnvios.toLocaleString());
  }

  // ============================
  // EJECUTAR FUNCIÓN AL INICIO
  // ============================
  actualizarTarjetas();

  // ============================
  // OPCIONAL: REFRESCAR SI VIENES DE UN ENVÍO RECIENTE
  // ============================
  if (localStorage.getItem("movimientoReciente")) {
    actualizarTarjetas();
    localStorage.removeItem("movimientoReciente");
  }

  // ============================
  // MENSAJE DE REDIRECCIÓN
  // ============================
  if ($("#menuMessage").length === 0) {
    $(".container").append(
      '<div id="menuMessage" class="text-center mt-3 font-weight-bold"></div>'
    );
  }

  // ============================
  // EVENTOS DE BOTONES CON MENSAJE
  // ============================
  $("#depositBtn").on("click", function (e) {
    e.preventDefault();
    $("#menuMessage").text("Redirigiendo a Depositar...");
    setTimeout(function () {
      window.location.href = "deposit.html";
    }, 800);
  });

  $("#sendMoneyBtn").on("click", function (e) {
    e.preventDefault();
    $("#menuMessage").text("Redirigiendo a Enviar Dinero...");
    setTimeout(function () {
      window.location.href = "sendmoney.html";
    }, 800);
  });

  $("#transactionsBtn").on("click", function (e) {
    e.preventDefault();
    $("#menuMessage").text("Redirigiendo a Últimos Movimientos...");
    setTimeout(function () {
      window.location.href = "transactions.html";
    }, 800);
  });
});
