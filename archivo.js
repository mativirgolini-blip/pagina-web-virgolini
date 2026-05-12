// Función Me Interesa
function meInteresa() {
    alert("¡Gracias por tu interés! Un asesor te contactará pronto.");
}

// Función Filtros
function aplicarFiltros() {
    var tipo = document.getElementById("filtro-tipo").value;
    var hab = document.getElementById("filtro-hab").value;
    var banos = document.getElementById("filtro-banos").value;
    
    var tarjetas = document.getElementsByClassName("tarjeta");

    for (var i = 0; i < tarjetas.length; i++) {
        var tTipo = tarjetas[i].getAttribute("data-tipo");
        var tHab = tarjetas[i].getAttribute("data-hab");
        var tBanos = tarjetas[i].getAttribute("data-banos");

        var mostrar = true;

        if (tipo != "todos" && tipo != tTipo) mostrar = false;
        if (hab != "todos" && hab != tHab) mostrar = false;
        if (banos != "todos" && banos != tBanos) mostrar = false;

        if (mostrar) {
            tarjetas[i].style.display = "block";
        } else {
            tarjetas[i].style.display = "none";
        }
    }
}

// Función Formulario
function enviarContacto() {
    var nom = document.getElementById("nombre").value;
    var mail = document.getElementById("correo").value;
    var msg = document.getElementById("mensaje-exito");

    if (nom == "" || mail == "") {
        alert("Por favor, completa todos los campos.");
    } else {
        msg.innerHTML = "¡Gracias " + nom + "! Recibimos tu consulta correctamente.";
        document.getElementById("nombre").value = "";
        document.getElementById("correo").value = "";
    }
}