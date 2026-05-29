// Cierra el menú móvil cuando el usuario elige una sección.
export function cerrarMenuAlNavegar() {
    const menu = document.getElementById("navbarContenido");
    const enlaces = document.querySelectorAll(".navbar-nav .nav-link");

    if (!menu || !window.bootstrap) {
        return;
    }

    enlaces.forEach(function (enlace) {
        enlace.addEventListener("click", function () {
            if (menu.classList.contains("show")) {
                bootstrap.Collapse.getOrCreateInstance(menu).hide();
            }
        });
    });
}

// Bootstrap necesita refrescar el ScrollSpy después de cargar HTML dinámico.
export function refrescarScrollSpy() {
    if (!window.bootstrap) {
        return;
    }

    const instancia = bootstrap.ScrollSpy.getOrCreateInstance(document.body);
    instancia.refresh();
}
