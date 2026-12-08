const links = document.querySelectorAll('.categorias a');
const categorias = document.querySelectorAll('.categoria-produtos');

// Mostra somente a categoria indicada pela âncora da URL.
function filtrarCategorias() {
    const hash = window.location.hash;
    const filtroValido = Array.from(links).some((link) => link.hash === hash);

    categorias.forEach((categoria) => {
        categoria.hidden = filtroValido && `#${categoria.id}` !== hash;
    });

    links.forEach((link) => {
        link.classList.toggle('categoria-ativa', filtroValido && link.hash === hash);
    });
}

// Reaplica o filtro ao navegar e remove-o ao voltar para o acervo.
window.addEventListener('hashchange', filtrarCategorias);
document.querySelector('.limpar-filtros').addEventListener('click', () => {
    window.location.hash = 'acervo';
});

// Aplica o estado inicial, inclusive em links diretos para uma categoria.
filtrarCategorias();
