// Seleciona todos os links do menu de categorias.
const linksCategorias = document.querySelectorAll('.categorias a');

// Seleciona todas as secoes que representam uma categoria do acervo.
const secoesCategorias = document.querySelectorAll('.categoria-produtos');

function atualizarCategoriaAtiva() {
    // Lê a parte da URL depois do símbolo #.
    // Exemplo: em acervo.html#rock, categoriaAtual sera "#rock".
    const categoriaAtual = window.location.hash;

    // Cria uma lista com os hashes válidos das categorias existentes.
    const hashesCategorias = new Set(
        Array.from(secoesCategorias, (secao) => `#${secao.id}`)
    );

    // Só considera o filtro ativo quando o hash corresponde a uma categoria.
    const filtroAtivo = hashesCategorias.has(categoriaAtual);

    // Ativa visualmente apenas o link correspondente à categoria atual.
    linksCategorias.forEach((link) => {
        const categoriaSelecionada = filtroAtivo && link.hash === categoriaAtual;
        link.classList.toggle('categoria-ativa', categoriaSelecionada);
    });

    // Quando existe um filtro ativo, oculta as demais categorias.
    // Quando não existe filtro, todas as secoes ficam visíveis.
    secoesCategorias.forEach((secao) => {
        const secaoDeveSerOcultada =
            filtroAtivo && `#${secao.id}` !== categoriaAtual;

        secao.hidden = secaoDeveSerOcultada;
    });
}

// Configura o clique em cada link de categoria.
linksCategorias.forEach((link) => {
    link.addEventListener('click', (evento) => {
        // Impede que o navegador faça a navegação padrão da ancora.
        evento.preventDefault();

        const categoriaSelecionada = link.hash;
        const categoriaAtual = window.location.hash;

        // Clicar novamente na categoria ativa remove o filtro.
        if (categoriaAtual === categoriaSelecionada) {
            history.pushState(null, '', window.location.pathname);
            document.querySelector('#acervo')?.scrollIntoView({ behavior: 'smooth' });
        } else {
            // Adiciona a categoria ao endereço sem recarregar a pagina.
            history.pushState(null, '', categoriaSelecionada);

            // Move a pagina até a secao selecionada.
            document.querySelector(categoriaSelecionada)?.scrollIntoView({
                behavior: 'smooth'
            });
        }

        // Atualiza o link ativo e decide quais secoes devem aparecer.
        atualizarCategoriaAtiva();
    });
});

// Atualiza o filtro quando o usuario navega pelo historico.
window.addEventListener('hashchange', atualizarCategoriaAtiva);
window.addEventListener('popstate', atualizarCategoriaAtiva);

// Executa a funcao assim que o arquivo carregar.
atualizarCategoriaAtiva();
