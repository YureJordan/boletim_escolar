// Usuário e senha de exemplo (apenas para a atividade).
// Em um sistema real, a verificação é feita no servidor, nunca no navegador.
const USUARIO_CORRETO = "admin";
const SENHA_CORRETA = "admin";

function mostrarMensagem(texto, tipo) {
  const msg = document.getElementById("mensagem");
  msg.textContent = texto;
  msg.className = tipo; // "erro" ou "aprovado"
}

function alternarSenha() {
  const campo = document.getElementById("senha");
  campo.type = document.getElementById("mostrarSenha").checked ? "text" : "password";
}

document.getElementById("formLogin").addEventListener("submit", function (evento) {
  evento.preventDefault();

  const usuario = document.getElementById("usuario").value.trim();
  const senha = document.getElementById("senha").value;

  if (usuario === "" || senha === "") {
    mostrarMensagem("Erro: preencha usuário e senha.", "erro");
    return;
  }

  if (usuario === USUARIO_CORRETO && senha === SENHA_CORRETA) {
    mostrarMensagem("Login realizado! Redirecionando...", "aprovado");
    setTimeout(function () {
      window.location.href = "index.html";
    }, 800);
  } else {
    mostrarMensagem("Erro: usuário ou senha incorretos.", "erro");
    document.getElementById("senha").value = "";
    document.getElementById("senha").focus();
  }
});
