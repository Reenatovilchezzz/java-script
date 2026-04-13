// Selecciono el botón por su ID
var boton = document.getElementById("miBoton");

// Le asigno el evento de forma dinámica con addEventListener
boton.addEventListener("click", function() {
    
    // 1. Agarramos los datos del formulario
    var nombre = document.getElementById("nombre").value;
    var correo = document.getElementById("correo").value;
    var descripcion = document.getElementById("descripcion").value;
    
    // Validamos que no estén vacíos
    if (nombre == "" || correo == "" || descripcion == "") {
        alert("Por favor llena todos los campos");
        return;
    }
    
    // 2. PRIMERO SALEN LAS ALERTAS pidiendo más datos
    var edad = prompt("Escribe tu edad:");
    if (edad == null || edad == "") return;
    
    var genero = prompt("Escribe tu género:");
    if (genero == null || genero == "") return;
    
    // 3. LUEGO CREAMOS LA TABLA FÍSICA con todos los datos
    var fila = document.getElementById("filaDatos");
    fila.innerHTML = "<td>" + nombre + "</td>" +
                     "<td>" + correo + "</td>" +
                     "<td>" + descripcion + "</td>" +
                     "<td>" + edad + "</td>" +
                     "<td>" + genero + "</td>";
    
    // Mostramos la tabla que estaba oculta
    document.getElementById("miTabla").style.display = "block";
    
    // Limpiamos los campos
    document.getElementById("nombre").value = "";
    document.getElementById("correo").value = "";
    document.getElementById("descripcion").value = "";
});