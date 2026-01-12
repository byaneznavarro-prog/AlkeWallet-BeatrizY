$(document).ready(function () {
  // ============================
  // MOSTRAR SALDO AL INICIO
  // ============================
  function actualizarSaldo() {
    let saldo = parseFloat(localStorage.getItem("saldo")) || 1000000;
    $("#saldo").text("$" + saldo.toLocaleString());
  }

  actualizarSaldo(); // <-- Ejecutar al cargar la página

  // ============================
  // ENVIAR DEPÓSITO
  // ============================
  $("#depositForm").submit(function (e) {
    e.preventDefault(); // Evitar submit por defecto

    let monto = parseFloat($("#depositAmount").val());

    // ============================
    // VALIDAR MONTO
    // ============================
    if (isNaN(monto) || monto <= 0) {
      $("#depositMessage")
        .stop(true, true)
        .hide()
        .text("Monto inválido")
        .removeClass("text-success")
        .addClass("text-danger")
        .fadeIn();
      return;
    }

    // ============================
    // ACTUALIZAR SALDO
    // ============================
    let saldo = parseFloat(localStorage.getItem("saldo")) || 1000000;
    saldo += monto;
    localStorage.setItem("saldo", saldo);

    // Actualizar saldo en pantalla
    actualizarSaldo();

    // ============================
    // GUARDAR MOVIMIENTO
    // ============================
    let movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];
    movimientos.push({ tipo: "Depósito", monto: monto });
    localStorage.setItem("movimientos", JSON.stringify(movimientos));

    // ============================
    // MENSAJE DINÁMICO
    // ============================
    $("#depositMessage")
      .stop(true, true)
      .hide()
      .text("Depósito realizado correctamente")
      .removeClass("text-danger")
      .addClass("text-success")
      .css("font-size", "1.2rem") // <-- agranda la letra
      .fadeIn();

    $("#depositForm")[0].reset(); // Limpiar formulario
  });
});
