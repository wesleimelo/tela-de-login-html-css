// Seleciona os elementos do HTML
const botao = document.getElementById('bt-enviar');
const inputUser = document.getElementById('user');
const inputPass = document.getElementById('pass');

// Adiciona um evento de clique no botão
botao.addEventListener('click', function() {
    const usuario = inputUser.value.trim();
    const senha = inputPass.value.trim();

    // Verifica se os campos estão vazios
    if (usuario === "" || senha === "") {
        alert("Por favor, preencha todos os campos!");
    } else {
        alert(`Usuário: ${usuario}\nSenha: ${senha}`);
    }
});
