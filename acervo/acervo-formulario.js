// Eu seleciono o formulário e o espaço onde vou mostrar a confirmação.
const formularioDisco = document.querySelector('#formulario-disco');
const cadastroDisco = formularioDisco.closest('.cadastro-disco');
const mensagemFormulario = document.querySelector('#mensagem-formulario');
let tempoMensagem;

// Ao enviar, eu mostro uma confirmação local; os dados não são enviados nem salvos.
formularioDisco.addEventListener('submit', (evento) => {
    // Eu impeço o navegador de recarregar a página ao enviar o formulário.
    evento.preventDefault();

    // Eu fecho o formulário e mostro uma mensagem de confirmação.
    cadastroDisco.open = false;
    mensagemFormulario.textContent = 'Disco enviado para análise com sucesso!';

    // Eu cancelo o temporizador anterior para reiniciar os cinco segundos.
    clearTimeout(tempoMensagem);

    // Depois de cinco segundos, eu limpo a mensagem da tela.
    tempoMensagem = setTimeout(() => {
        mensagemFormulario.textContent = '';
    }, 5000);
});
