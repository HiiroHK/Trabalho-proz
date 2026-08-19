const botao = document.getElementById("mudarHumor");
const emoji = document.getElementById("emoji");
const mensagem = document.getElementById("mensagem");

botao.addEventListener("click", () => {
  emoji.textContent = "🥱";

  mensagem.textContent = "Cheio de preguiça";

  document.body.style.backgroundColor = "#ffeaa7";
});
