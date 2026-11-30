const nome = document.getElementById("nome");
const cpf = document.getElementById("cpf");
const senha = document.getElementById("senha");
const confirmaSenha = document.getElementById("confirmasenha");
const erro = document.getElementById("erro");
const btn = document.getElementById("btnEntrar");

btn.addEventListener("click", function() {
if (nome.value === "" || cpf.value === "" || senha.value === "" || confirmaSenha.value === "") {
erro.innerText = "Preencha todos os campos!";
} else if (senha.value !== confirmaSenha.value) {
erro.innerText = "As senhas não coincidem!";
} else {
erro.innerText = "";
alert("Login feito! CPF: " + cpf.value);
}
});

const botoes = document.querySelectorAll(".btn-reservar");

botoes.forEach(function(botao) {
    botao.addEventListener("click", function() {
        const nome = botao.dataset.nome;
        const preco = botao.dataset.preco;

        sessionStorage.setItem("hospedagem", nome);
        sessionStorage.setItem("preco", preco);

        window.location.href = "pagamento.html";
    });
});