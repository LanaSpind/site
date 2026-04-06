let paginaAtual = 0;
const paginas = document.querySelectorAll(".pagina");

function mostrarPagina(index) {
    paginas.forEach((pagina, i) => {
        pagina.style.display = (i === index) ? "block" : "none";
    });
}

function proximo() {
    if (paginaAtual < paginas.length - 1) {
        paginaAtual++;
        mostrarPagina(paginaAtual);
    }
}

function anterior() {
    if (paginaAtual > 0) {
        paginaAtual--;
        mostrarPagina(paginaAtual);
    }
}

// inicia
mostrarPagina(paginaAtual);