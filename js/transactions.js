$(document).ready(function () {
  console.log("Página de Últimos Movimientos cargada");

  const $transactionsList = $("#transactionsList");
  const $clearHistory = $("#clearHistory");
  const $filterType = $("#filterType"); // select para filtro

  // ===============================
  // Función para mostrar movimientos
  // ===============================
  function mostrarMovimientos(filtro = "todos") {
    $transactionsList.empty();

    let movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];

    // Filtrar por tipo
    if (filtro !== "todos") {
      movimientos = movimientos.filter((mov) => {
        if (filtro === "deposito") return mov.tipo === "Depósito";
        if (filtro === "envio") return mov.tipo === "Envío";
        if (filtro === "compra") return mov.tipo === "Compra";
        if (filtro === "recibido") return mov.tipo === "Recibido";
        return true;
      });
    }

    if (movimientos.length === 0) {
      $transactionsList.append(
        '<li class="list-group-item text-center text-muted">No hay movimientos registrados</li>'
      );
      return;
    }

    // ===============================
    // Mostrar solo los últimos 5 movimientos
    // ===============================
    const movimientosAMostrar = movimientos.slice(-5).reverse();

    movimientosAMostrar.forEach((mov) => {
      const fecha = mov.fecha
        ? new Date(mov.fecha).toLocaleString()
        : "Fecha no disponible";

      const monto = mov.monto ? Number(mov.monto) : 0;
      let descripcion = "";
      let clase = "";

      switch (mov.tipo) {
        case "Depósito":
          descripcion = `Depósito de $${monto.toLocaleString()}`;
          clase = "text-success";
          break;
        case "Envío":
          const destinatario = mov.destinatario || "desconocido";
          descripcion = `Enviado $${monto.toLocaleString()} a ${destinatario}`;
          clase = "text-danger";
          break;
        case "Compra":
          descripcion = `Compra de $${monto.toLocaleString()}`;
          clase = "text-primary";
          break;
        case "Recibido":
          descripcion = `Recibido $${monto.toLocaleString()}`;
          clase = "text-info";
          break;
        default:
          descripcion = `${mov.tipo} $${monto.toLocaleString()}`;
          clase = "text-muted";
      }

      $transactionsList.append(`
        <li class="list-group-item">
          <div class="${clase} font-weight-bold">${descripcion}</div>
          <div class="text-muted small">${fecha}</div>
        </li>
      `);
    });
  }

  // ===============================
  // Borrar historial
  // ===============================
  $clearHistory.click(function () {
    if (confirm("¿Deseas borrar todo el historial de movimientos?")) {
      localStorage.removeItem("movimientos");
      mostrarMovimientos();
    }
  });

  // ===============================
  // Filtrar por tipo
  // ===============================
  $filterType.change(function () {
    const filtro = $(this).val();
    mostrarMovimientos(filtro);
  });

  // ===============================
  // Mostrar todos al cargar
  // ===============================
  mostrarMovimientos();
});
