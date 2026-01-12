$(document).ready(function () {
  console.log("Página de Enviar Dinero cargada");

  // ===============================
  // Inicializar saldo
  // ===============================
  let saldo = parseFloat(localStorage.getItem("saldo")) || 1000000;
  $("#saldoDisponible").text(`$${saldo.toLocaleString()}`);

  // ===============================
  // Inicializar total enviado
  // ===============================
  let totalEnviado = parseFloat(localStorage.getItem("totalEnviado")) || 0;
  $("#totalEnviado").text(`$${totalEnviado.toLocaleString()}`);

  // ===============================
  // Actualizar contactos
  // ===============================
  function actualizarContactos() {
    const contactos = JSON.parse(localStorage.getItem("contactos")) || [];
    const $contactList = $("#contactList");
    $contactList.empty();

    if (contactos.length === 0) {
      $contactList.append('<li class="list-group-item text-muted">No hay contactos guardados</li>');
      return;
    }

    // Mostrar solo los primeros 3 contactos
    contactos.slice(0, 3).forEach((c, index) => {
      $contactList.append(
        `<li class="list-group-item" data-index="${index}">${c.nombre} (${c.alias})</li>`
      );
    });

    // Actualizar modal de todos los contactos
    actualizarTodosContactosModal(contactos);
  }

  actualizarContactos();

  // ===============================
  // Inicial: ocultar botón de enviar y mostrar mensaje
  // ===============================
  $("#sendButton").addClass("d-none");
  $("#contact").attr("placeholder", "Selecciona un contacto");

  // ===============================
  // Manejar selección de contacto
  // ===============================
  $("#contactList").on("click", ".list-group-item", function () {
    const index = $(this).data("index");
    const contactos = JSON.parse(localStorage.getItem("contactos")) || [];

    $("#contactList .list-group-item").removeClass("active");
    $(this).addClass("active");

    if (contactos[index]) {
      $("#contact").val(`${contactos[index].nombre} (${contactos[index].alias})`);
      console.log(`Contacto seleccionado: ${contactos[index].nombre}`);
      $("#sendButton").removeClass("d-none");
    }
  });

  // ===============================
  // Bloquear envío si no se selecciona contacto
  // ===============================
  $("#sendForm").submit(function (e) {
    e.preventDefault();

    const destinatario = $("#contact").val().trim();
    const monto = parseFloat($("#amount").val());

    if (!destinatario) {
      alert("Selecciona un contacto antes de enviar dinero");
      return;
    }

    if (isNaN(monto) || monto <= 0) {
      alert("Ingresa un monto válido mayor a 0");
      return;
    }

    if (monto > saldo) {
      alert("Saldo insuficiente para realizar la transferencia");
      return;
    }

    if (!confirm(`¿Deseas enviar $${monto.toLocaleString()} a ${destinatario}?`)) return;

    // ===============================
    // Actualizar saldo
    // ===============================
    saldo -= monto;
    localStorage.setItem("saldo", saldo);
    $("#saldoDisponible").text(`$${saldo.toLocaleString()}`);

    // ===============================
    // Guardar movimiento correctamente con tilde y mayúscula
    // ===============================
    let movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];
    movimientos.push({
      tipo: "Envío",
      monto: monto,
      destinatario: destinatario,
      fecha: new Date().toLocaleString()
    });
    localStorage.setItem("movimientos", JSON.stringify(movimientos));

    // ===============================
    // Actualizar total enviado
    // ===============================
    totalEnviado += monto;
    localStorage.setItem("totalEnviado", totalEnviado);
    $("#totalEnviado").text(`$${totalEnviado.toLocaleString()}`);

    alert(`$${monto.toLocaleString()} enviado a ${destinatario} con éxito`);

    // Limpiar campos y ocultar botón
    $("#amount").val("");
    $("#contact").val("");
    $("#sendButton").addClass("d-none");
    $("#contactList .list-group-item").removeClass("active");

    console.log(`Enviado $${monto} a ${destinatario}, saldo restante: $${saldo}`);
  });

  // ===============================
  // Cancelar agregar contacto
  // ===============================
  $("#cancelContactModal").click(function () {
    $("#addContactModal").modal("hide");
    $("#contactForm")[0].reset();
  });

  // ===============================
  // Guardar nuevo contacto
  // ===============================
  $("#contactForm").submit(function (e) {
    e.preventDefault();
    const nombre = $("#contactName").val().trim();
    const cbu = $("#contactCbu").val().trim();
    const alias = $("#contactAlias").val().trim();
    const banco = $("#contactBank").val().trim();

    if (!nombre || !cbu || !alias || !banco) {
      alert("Completa todos los campos del contacto");
      return;
    }

    let contactos = JSON.parse(localStorage.getItem("contactos")) || [];
    contactos.push({ nombre, cbu, alias, banco });
    localStorage.setItem("contactos", JSON.stringify(contactos));

    actualizarContactos();

    $("#addContactModal").modal("hide");
    $("#contactForm")[0].reset();
    console.log(`Nuevo contacto agregado: ${nombre} (${alias})`);
  });

  // ===============================
  // Actualizar modal "Todos los contactos"
  // ===============================
  function actualizarTodosContactosModal(contactos) {
    const $container = $("#allContactsContainer");
    $container.empty();

    if (contactos.length === 0) {
      $container.append('<p class="text-muted">No hay contactos guardados</p>');
      return;
    }

    contactos.forEach((c) => {
      $container.append(`
        <div class="border rounded p-2 mb-2">
          <strong>${c.nombre}</strong> (${c.alias})<br/>
          Banco: ${c.banco}<br/>
          CBU: ${c.cbu}
        </div>
      `);
    });
  }

  $('#allContactsModal').on('show.bs.modal', function () {
    const contactos = JSON.parse(localStorage.getItem("contactos")) || [];
    actualizarTodosContactosModal(contactos);
  });
});
