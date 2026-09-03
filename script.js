const btnEnviar = document.getElementById('btnEnviar');
const inputNome = document.getElementById('inputNome');
const inputSobrenome = document.getElementById('inputSobrenome');

function exibirAlerta() {
    if(inputNome.value.length < 2){
        alert('O nome deve ter ao menos 2 caracteres!')
    }else{
        alert('Botão Clicado ' + inputNome.value + ' ' + inputSobrenome.value);
    }
}

btnEnviar.addEventListener('click', exibirAlerta);