document.addEventListener("DOMContentLoaded", function() {
    const formulario = document.getElementById("formulario-contacto");
    const tablaCuerpo = document.querySelector("#tabla-registros tbody");

    formulario.addEventListener("submit", function(evento) {
        evento.preventDefault(); // Evita que la página se recargue

        // Capturar valores del formulario
        const nombre = document.getElementById("nombre").value;
        const producto = document.getElementById("producto").value;
        const correo = document.getElementById("correo").value;

        // Obtener fecha actual en formato DD-MM-YYYY
        const hoy = new Date();
        const dia = String(hoy.getDate()).padStart(2, '0');
        const mes = String(hoy.getMonth() + 1).padStart(2, '0'); // Los meses van de 0 a 11
        const anio = hoy.getFullYear();
        const fechaActual = `${dia}-${mes}-${anio}`;

        // Crear nueva fila
        const nuevaFila = document.createElement("tr");

        // Construir el HTML interno de la fila
        nuevaFila.innerHTML = `
            <td>${nombre}</td>
            <td>${producto}</td>
            <td>${correo}</td>
            <td>${fechaActual}</td>
        `;

        // Agregar a la tabla al inicio de los registros
        tablaCuerpo.insertBefore(nuevaFila, tablaCuerpo.firstChild);

        // Limpiar formulario tras el envío
        formulario.reset();
    });
});