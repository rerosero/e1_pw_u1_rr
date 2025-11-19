function limpiarCampos() {
    document.getElementById("nombre").value = "";
    document.getElementById("apellido2").value = "";
}
function botonAgregar() {
    agregarUsuario();
    limpiarCampos();
}

function agregarUsuario() {
    let nombre = document.getElementById("nombre").value;
    let apellido = document.getElementById("apellido").value;
    if (nombre === "" || apellido === "") {
        return;
    } else {
       for (let i = 0; i < 10; i++) {
            let tabla = document.getElementById("tabla_datos");
            let fila = tabla.insertRow(-i);
            let celdaNombre = fila.insertCell(i);
            let celdaApellido = fila.insertCell(i);
            celdaNombre.innerHTML = nombre;
            celdaApellido.innerHTML = apellido;

        }
    }
}
