// Primeiro, eu seleciono os links das categorias, as seções e o botão de limpar.
const links = document.querySelectorAll('.categorias a');
const categorias = document.querySelectorAll('.categoria-produtos');

// Nesta função, eu leio a categoria indicada no endereço da página.
function filtrarCategorias() {
    const hash = window.location.hash;
    // Aqui eu verifico se o endereço corresponde a algum link de categoria.
    const filtroValido = Array.from(links).some((link) => link.hash === hash);

    // Se o filtro for válido, eu escondo as categorias que não foram escolhidas.
    categorias.forEach((categoria) => {
        categoria.hidden = filtroValido && `#${categoria.id}` !== hash;
    });

    // Aqui eu destaco o link escolhido e retiro o destaque dos outros.
    links.forEach((link) => {
        link.classList.toggle('categoria-ativa', filtroValido && link.hash === hash);
    });
}

// Eu aplico o filtro novamente quando o endereço muda.
window.addEventListener('hashchange', filtrarCategorias);

// Ao clicar no botão, eu volto para o acervo sem deixar uma categoria filtrada.
document.querySelector('.limpar-filtros').addEventListener('click', () => {
    window.location.hash = 'acervo';
});

// Eu executo a função ao abrir a página para aplicar o filtro inicial.
filtrarCategorias();
