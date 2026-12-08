const formularioDisco = document.querySelector('#formulario-disco');
const cadastroDisco = formularioDisco.closest('.cadastro-disco');
const mensagemFormulario = document.querySelector('#mensagem-formulario');
let tempoMensagem;

// Simula o envio localmente; nenhum dado é transmitido ou cadastrado.
formularioDisco.addEventListener('submit', (evento) => {
    evento.preventDefault();
    cadastroDisco.open = false;
    mensagemFormulario.textContent = 'Disco enviado para análise com sucesso!';

    clearTimeout(tempoMensagem);
    tempoMensagem = setTimeout(() => {
        mensagemFormulario.textContent = '';
    }, 5000);
});
