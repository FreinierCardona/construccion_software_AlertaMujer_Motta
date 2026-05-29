// Servidor local simple para probar la página con componentes HTML.
// Ejecutar desde la raíz del proyecto: node library/local-server.js

const http = require("http");
const fs = require("fs");
const path = require("path");

const puerto = 5500;
const raiz = path.resolve(__dirname, "..");

const tipos = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".pdf": "application/pdf",
    ".mp4": "video/mp4"
};

const servidor = http.createServer(function (peticion, respuesta) {
    const url = new URL(peticion.url, "http://localhost");
    const rutaSolicitada = url.pathname === "/" ? "/index.html" : decodeURIComponent(url.pathname);
    const rutaArchivo = path.join(raiz, rutaSolicitada);

    if (!rutaArchivo.startsWith(raiz)) {
        respuesta.writeHead(403);
        respuesta.end("Acceso no permitido");
        return;
    }

    fs.readFile(rutaArchivo, function (error, contenido) {
        if (error) {
            respuesta.writeHead(404);
            respuesta.end("Archivo no encontrado");
            return;
        }

        const extension = path.extname(rutaArchivo);
        respuesta.writeHead(200, {
            "Content-Type": tipos[extension] || "application/octet-stream"
        });
        respuesta.end(contenido);
    });
});

servidor.listen(puerto, "127.0.0.1", function () {
    console.log("Servidor activo en http://127.0.0.1:" + puerto);
});
