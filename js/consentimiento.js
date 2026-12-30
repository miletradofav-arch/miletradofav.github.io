// Aviso de cookies: el chat de Tidio solo se carga si el visitante lo acepta.
// La elección se guarda en el navegador (almacenamiento técnico, necesario para recordarla).
(function () {
    var CLAVE = 'consentimiento-cookies';
    var TIDIO = 'https://code.tidio.co/gui8lkp4mgtvp6pp36vmp47he2pr5knd.js';

    function leer() {
        try { return window.localStorage.getItem(CLAVE); } catch (e) { return null; }
    }

    function guardar(valor) {
        try { window.localStorage.setItem(CLAVE, valor); } catch (e) { /* sin almacenamiento: se volverá a preguntar */ }
    }

    function cargarChat() {
        if (document.querySelector('script[data-tidio]')) return;
        var s = document.createElement('script');
        s.src = TIDIO;
        s.async = true;
        s.setAttribute('data-tidio', '1');
        document.body.appendChild(s);
    }

    document.addEventListener('DOMContentLoaded', function () {
        var aviso = document.querySelector('.cookie-banner');
        var eleccion = leer();

        if (eleccion === 'aceptadas') {
            cargarChat();
        } else if (eleccion !== 'rechazadas' && aviso) {
            aviso.classList.add('visible');
        }

        if (aviso) {
            aviso.querySelector('.cookies-aceptar').addEventListener('click', function () {
                guardar('aceptadas');
                aviso.classList.remove('visible');
                cargarChat();
            });
            aviso.querySelector('.cookies-rechazar').addEventListener('click', function () {
                var antes = leer();
                guardar('rechazadas');
                aviso.classList.remove('visible');
                // Si el chat ya estaba cargado, se recarga la página para quitarlo.
                if (antes === 'aceptadas') window.location.reload();
            });
        }

        document.querySelectorAll('.abrir-cookies').forEach(function (boton) {
            boton.addEventListener('click', function () {
                if (aviso) aviso.classList.add('visible');
            });
        });
    });
})();
