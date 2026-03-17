<script src="script.js"></script>

const cpfInput = document.getElementById("cpf");
const botao = document.querySelector("button");
const form = document.querySelector("form");

// Criar mensagem de erro
const mensagemErro = document.createElement("p");
mensagemErro.textContent = "Esse CPF não existe";
mensagemErro.style.color = "red";
mensagemErro.style.fontWeight = "bold";
mensagemErro.style.display = "none";

cpfInput.parentNode.appendChild(mensagemErro);

// Verifica quando sair do campo CPF
cpfInput.addEventListener("blur", function () {
    validarCampo();
});

// Impede envio se CPF inválido
form.addEventListener("submit", function (e) {
    if (!validarCPF(cpfInput.value)) {
        e.preventDefault();
        validarCampo();
    }
});

function validarCampo() {
    if (!validarCPF(cpfInput.value)) {
        botao.style.backgroundColor = "red";
        mensagemErro.style.display = "block";
    } else {
        botao.style.backgroundColor = "#003cff";
        mensagemErro.style.display = "none";
    }
}

function validarCPF(cpf) {
    cpf = cpf.replace(/[^\d]+/g, '');

    if (cpf.length !== 11) return false;
    if (/^(\d)\1+$/.test(cpf)) return false;

    let soma = 0;
    let resto;

    for (let i = 1; i <= 9; i++)
        soma += parseInt(cpf.substring(i - 1, i)) * (11 - i);

    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf.substring(9, 10))) return false;

    soma = 0;
    for (let i = 1; i <= 10; i++)
        soma += parseInt(cpf.substring(i - 1, i)) * (12 - i);

    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf.substring(10, 11))) return false;

    return true;
}