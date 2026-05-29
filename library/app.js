import { cargarComponentes } from "./includes.js";
import { activarAnimaciones } from "./animations.js";
import { cerrarMenuAlNavegar, refrescarScrollSpy } from "./navigation.js";

// Archivo principal: carga los componentes y activa las funciones de la página.
document.addEventListener("DOMContentLoaded", async function () {
    await cargarComponentes();

    cerrarMenuAlNavegar();
    activarAnimaciones();
    refrescarScrollSpy();
});
