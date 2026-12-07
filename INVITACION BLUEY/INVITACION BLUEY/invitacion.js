
// ========================================
// INVITACIÓN BLUEY - RENATO FAVIAN
// ========================================

const CONFIG = {

    nombre: "Renato Favian",

    fecha: "2026-12-26T17:00:00-05:00",

    telefono: "51941124318"

};


// ========================================
// ELEMENTOS PRINCIPALES
// ========================================

const portada = document.getElementById("portada");

const invitacion = document.getElementById("invitacion");

const botonAbrir = document.getElementById("abrir");

const musica = document.getElementById("musica");

const botonSonido = document.getElementById("sonido");

const confeti = document.getElementById("confeti");

const decoraciones = document.getElementById("decoraciones");

const aviso = document.getElementById("aviso");

const movimientoReducido = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

let temporizadorAviso;

let intervaloDecoraciones;


// ========================================
// ABRIR INVITACIÓN
// ========================================

botonAbrir.addEventListener("click", function () {

    portada.hidden = true;

    invitacion.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

    reproducirMusica(false);

    lanzarConfeti(150);

    iniciarDecoraciones();

    iniciarAnimaciones();

});


// ========================================
// MÚSICA DE FONDO
// ========================================

async function reproducirMusica(mostrarError = true) {

    try {

        musica.volume = 0.5;

        await musica.play();

        botonSonido.textContent = "♫";

        botonSonido.setAttribute(
            "aria-pressed",
            "true"
        );

        botonSonido.setAttribute(
            "aria-label",
            "Pausar música"
        );

    } catch (error) {

        botonSonido.textContent = "🔇";

        botonSonido.setAttribute(
            "aria-pressed",
            "false"
        );

        botonSonido.setAttribute(
            "aria-label",
            "Activar música"
        );

        if (mostrarError) {

            mostrarAviso(
                "No se pudo reproducir la música."
            );

        }

        console.warn("Error de música:", error);

    }

}


botonSonido.addEventListener("click", function () {

    if (musica.paused) {

        reproducirMusica();

    } else {

        musica.pause();

        botonSonido.textContent = "🔇";

        botonSonido.setAttribute(
            "aria-pressed",
            "false"
        );

        botonSonido.setAttribute(
            "aria-label",
            "Activar música"
        );

    }

});


// ========================================
// CUENTA REGRESIVA
// ========================================

const fechaCumpleanos = new Date(
    CONFIG.fecha
).getTime();


function actualizarContador() {

    const ahora = Date.now();

    const diferencia = Math.max(
        0,
        fechaCumpleanos - ahora
    );

    const dias = Math.floor(
        diferencia / 86400000
    );

    const horas = Math.floor(
        (diferencia / 3600000) % 24
    );

    const minutos = Math.floor(
        (diferencia / 60000) % 60
    );

    const segundos = Math.floor(
        (diferencia / 1000) % 60
    );

    document.getElementById("dias").textContent =
        String(dias).padStart(2, "0");

    document.getElementById("horas").textContent =
        String(horas).padStart(2, "0");

    document.getElementById("minutos").textContent =
        String(minutos).padStart(2, "0");

    document.getElementById("segundos").textContent =
        String(segundos).padStart(2, "0");

    const mensajeFecha = document.getElementById(
        "mensajeFecha"
    );

    if (diferencia === 0) {

        mensajeFecha.textContent =
            "🎉 ¡Llegó el gran día de Renato!";

    } else {

        mensajeFecha.textContent =
            "🐾 ¡Cada vez falta menos para nuestra aventura!";

    }

}

actualizarContador();

setInterval(actualizarContador, 1000);


// ========================================
// CONFETI DE COLORES
// ========================================

function lanzarConfeti(cantidad = 100) {

    if (movimientoReducido.matches) {
        return;
    }

    const colores = [

        "#83c9f4",
        "#234c78",
        "#ffad63",
        "#a8d46f",
        "#ffe169",
        "#ffffff",
        "#ff8b94",
        "#ad8be9"

    ];

    for (let i = 0; i < cantidad; i++) {

        const particula = document.createElement("div");

        particula.className = "particula";

        particula.style.left =
            Math.random() * 100 + "%";

        particula.style.backgroundColor =
            colores[
                Math.floor(
                    Math.random() * colores.length
                )
            ];

        particula.style.width =
            Math.random() * 9 + 5 + "px";

        particula.style.height =
            Math.random() * 13 + 5 + "px";

        particula.style.animationDuration =
            Math.random() * 3 + 2 + "s";

        particula.style.animationDelay =
            Math.random() * 1.5 + "s";

        particula.addEventListener(
            "animationend",
            function () {
                particula.remove();
            },
            { once: true }
        );

        confeti.appendChild(particula);

        setTimeout(() => particula.remove(), 7000);

    }

}


// ========================================
// ESTRELLAS Y HUELLITAS FLOTANTES
// ========================================

function crearDecoracion() {

    if (movimientoReducido.matches || document.hidden) {
        return;
    }

    if (decoraciones.childElementCount >= 25) {
        return;
    }

    const simbolos = [

        "🐾",
        "⭐",
        "💙",
        "✨",
        "🎈",
        "🦴"

    ];

    const elemento = document.createElement("span");

    elemento.className = "decoracion";

    elemento.textContent =
        simbolos[
            Math.floor(
                Math.random() * simbolos.length
            )
        ];

    elemento.style.left =
        Math.random() * 100 + "%";

    elemento.style.fontSize =
        Math.random() * 18 + 18 + "px";

    elemento.style.animationDuration =
        Math.random() * 5 + 6 + "s";

    elemento.addEventListener(
        "animationend",
        function () {
            elemento.remove();
        },
        { once: true }
    );

    decoraciones.appendChild(elemento);

    setTimeout(() => elemento.remove(), 12000);

}


function iniciarDecoraciones() {

    if (movimientoReducido.matches) {
        return;
    }

    clearInterval(intervaloDecoraciones);

    for (let i = 0; i < 10; i++) {

        setTimeout(crearDecoracion, i * 180);

    }

    intervaloDecoraciones = setInterval(
        crearDecoracion,
        900
    );

}


// ========================================
// ANIMACIONES AL DESPLAZARSE
// ========================================

function iniciarAnimaciones() {

    if (
        movimientoReducido.matches ||
        !("IntersectionObserver" in window)
    ) {
        return;
    }

    document.body.classList.add(
        "animaciones-activas"
    );

    const elementos = document.querySelectorAll(
        ".revelar"
    );

    const observador = new IntersectionObserver(

        function (entradas) {

            entradas.forEach(function (entrada) {

                if (entrada.isIntersecting) {

                    entrada.target.classList.add(
                        "visible"
                    );

                    observador.unobserve(
                        entrada.target
                    );

                }

            });

        },

        {
            threshold: 0.1
        }

    );

    elementos.forEach(function (elemento) {

        observador.observe(elemento);

    });

}


// ========================================
// AVISOS EN PANTALLA
// ========================================

function mostrarAviso(mensaje) {

    clearTimeout(temporizadorAviso);

    aviso.textContent = mensaje;

    temporizadorAviso = setTimeout(function () {

        aviso.textContent = "";

    }, 3500);

}


// ========================================
// CONFIRMACIÓN DE ASISTENCIA
// ========================================

const formRSVP = document.getElementById(
    "formAsistencia"
);

const respuestaRSVP = document.getElementById(
    "respuestaAsistencia"
);

const grupoRSVP = document.getElementById(
    "grupoCantidad"
);

const cantidadRSVP = document.getElementById(
    "cantidadPersonas"
);

const estadoConfirmacion = document.getElementById(
    "estadoConfirmacion"
);

const botonMenos = document.getElementById("menos");

const botonMas = document.getElementById("mas");


// ========================================
// SELECTOR DE CANTIDAD
// ========================================

botonMenos.addEventListener("click", function () {

    const cantidad = Number(cantidadRSVP.value) || 1;

    cantidadRSVP.value = Math.max(
        1,
        cantidad - 1
    );

});


botonMas.addEventListener("click", function () {

    const cantidad = Number(cantidadRSVP.value) || 1;

    cantidadRSVP.value = Math.min(
        20,
        cantidad + 1
    );

});


function actualizarCantidad() {

    const asistira = respuestaRSVP.value === "si";

    grupoRSVP.hidden = !asistira;

    cantidadRSVP.disabled = !asistira;

}

respuestaRSVP.addEventListener(
    "change",
    actualizarCantidad
);

actualizarCantidad();


// ========================================
// ENVIAR CONFIRMACIÓN A WHATSAPP
// ========================================

formRSVP.addEventListener("submit", function (event) {

    event.preventDefault();

    const nombre = document.getElementById(
        "nombreInvitado"
    ).value.trim();

    const asistencia = respuestaRSVP.value;

    const cantidad = Number(cantidadRSVP.value);

    if (!nombre) {

        mostrarAviso(
            "Por favor, escribe tu nombre completo."
        );

        return;

    }

    if (asistencia !== "si" && asistencia !== "no") {

        mostrarAviso(
            "Selecciona si podrás acompañarnos."
        );

        return;

    }

    if (
        asistencia === "si" &&
        (
            !Number.isInteger(cantidad) ||
            cantidad < 1 ||
            cantidad > 20
        )
    ) {

        mostrarAviso(
            "Ingresa una cantidad válida de personas."
        );

        return;

    }

    let mensaje = "";

    if (asistencia === "si") {

        mensaje = `🎉 CONFIRMACIÓN DE ASISTENCIA

🎂 Cumpleaños: Renato Favian
👤 Invitado: ${nombre}
✅ Asistencia: Confirmada
👥 Cantidad de personas: ${cantidad}
📅 Fecha: Sábado 26 de diciembre de 2026
🕔 Hora: 5:00 p. m.

💙 ¡Gracias por la invitación!
🐾 Nos vemos en la gran aventura de Renato.`;

        lanzarConfeti(100);

    } else {

        mensaje = `💙 RESPUESTA A LA INVITACIÓN

🎂 Cumpleaños: Renato Favian
👤 Invitado: ${nombre}
❌ Asistencia: No podré asistir.

Muchas gracias por la invitación.
¡Que Renato tenga un hermoso cumpleaños! 🐾`;

    }

    const enlaceWhatsApp =
        "https://wa.me/" +
        CONFIG.telefono +
        "?text=" +
        encodeURIComponent(mensaje);

    estadoConfirmacion.textContent =
        "Presiona Enviar en WhatsApp para completar tu confirmación.";

    window.location.href = enlaceWhatsApp;

});


// ========================================
// EFECTO DE BIENVENIDA
// ========================================

window.addEventListener("load", function () {

    lanzarConfeti(65);

});
