// Activa animaciones cuando los bloques entran en pantalla.
export function activarAnimaciones() {
    const elementos = document.querySelectorAll(".info-panel, .module-card, .tool-card, .analysis-grid article, .source-block, .timeline-item, .video-card");

    const observador = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (entrada) {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("is-visible");
                observador.unobserve(entrada.target);
            }
        });
    }, {
        threshold: 0.15
    });

    elementos.forEach(function (elemento) {
        elemento.classList.add("reveal");
        observador.observe(elemento);
    });
}
