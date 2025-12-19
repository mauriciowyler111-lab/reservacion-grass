// ====== LOGIN ======
function ingresar() {
    const dni = document.getElementById("dni").value.trim();
    const edad = document.getElementById("edad").value.trim();
    const mensaje = document.getElementById("mensaje");

    // Limpiar mensaje
    mensaje.textContent = "";

    // Validaciones
    if (dni === "" || edad === "") {
        mensaje.textContent = "Complete todos los campos";
        return;
    }

    if (!/^[0-9]{8}$/.test(dni)) {
        mensaje.textContent = "El DNI debe tener 8 dígitos";
        return;
    }

    if (parseInt(edad) < 18) {
        mensaje.textContent = "Debe ser mayor de 18 años para reservar gas";
        return;
    }

    document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("reservacion").style.display = "none";
});

    // Login correcto
    alert("Bienvenido al sistema de reservación de gas");

    document.getElementById("login").style.display = "none";
    document.getElementById("reservacion").style.display = "block";
}

// ====== RESERVACIÓN ======
document.addEventListener("DOMContentLoaded", () => {
    const botonReserva = document.querySelector("#reservacion button");

    if (botonReserva) {
        botonReserva.addEventListener("click", (e) => {
            e.preventDefault();

            const inputs = document.querySelectorAll("#reservacion input, #reservacion select, #reservacion textarea");
            let completo = true;

            inputs.forEach(input => {
                if (input.value.trim() === "") {
                    completo = false;
                }
            });

            if (!completo) {
                alert("Por favor complete todos los campos de la reservación");
                return;
            }

            alert("✅ Reserva realizada con éxito\nPronto nos comunicaremos contigo.");

            // Limpiar formulario
            inputs.forEach(input => input.value = "");
        });
    }
});
