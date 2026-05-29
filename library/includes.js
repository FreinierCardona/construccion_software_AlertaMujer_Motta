// Carga archivos HTML pequeños dentro de los contenedores data-include.
export async function cargarComponentes() {
    const contenedores = document.querySelectorAll("[data-include]");

    for (const contenedor of contenedores) {
        const ruta = contenedor.dataset.include;
        contenedor.innerHTML = await obtenerHtml(ruta);
    }
}

async function obtenerHtml(ruta) {
    try {
        const respuesta = await fetch(ruta);

        if (!respuesta.ok) {
            throw new Error("No se pudo cargar " + ruta);
        }

        return await respuesta.text();
    } catch (error) {
        console.error(error);
        return `
            <section class="content-section">
                <div class="container">
                    <div class="alert alert-danger">
                        No se pudo cargar el componente: ${ruta}
                    </div>
                </div>
            </section>
        `;
    }
}
