
document.addEventListener("DOMContentLoaded", function () {

  // MENSAGENS
  const mensagem = document.getElementById("mensagem");

  function mostrarMensagem(texto) {
    if (!mensagem) return;

    mensagem.textContent = texto;
    mensagem.classList.add("mostrar");

    setTimeout(() => {
      mensagem.classList.remove("mostrar");
    }, 3000);
  }

  // BOTÃO COMEÇAR AGORA → LOGIN
  const botaoComecar = document.getElementById("botaoComecar");

  if (botaoComecar) {
    botaoComecar.addEventListener("click", () => {
      window.location.href = "/login.html";
    });
  }

  // BOTÃO ENTRAR → LOGIN
  const botaoEntrar = document.getElementById("botaoEntrar");

  if (botaoEntrar) {
    botaoEntrar.addEventListener("click", () => {
      window.location.href = "/login.html";
    });
  }

  // RECURSOS
  document.querySelectorAll("[data-recurso]").forEach((botao) => {
    botao.addEventListener("click", () => {
      const recurso = botao.dataset.recurso;

      if (recurso === "tradução") {
        const texto = prompt("Digite uma palavra ou frase:");

        if (texto === null || texto.trim() === "") return;

        mostrarMensagem("Recurso de tradução em desenvolvimento.");
      }

      if (recurso === "chat") {
        mostrarMensagem("Chat em desenvolvimento.");
      }

      if (recurso === "progresso") {
        mostrarMensagem("Progresso em desenvolvimento.");
      }
    });
  });

  // PRÉ-AVALIAÇÃO
  const botaoAvaliacao = document.getElementById("botaoAvaliacao");

  if (botaoAvaliacao) {
    botaoAvaliacao.addEventListener("click", () => {
      const idioma = prompt("Qual idioma você deseja aprender?");

      if (idioma === null || idioma.trim() === "") return;

      const nivel = prompt(
        "Escolha seu nível:\n1 - Iniciante\n2 - Intermediário\n3 - Avançado"
      );

      if (nivel === null) return;

      const niveis = {
        1: "Iniciante",
        2: "Intermediário",
        3: "Avançado"
      };

      if (!niveis[nivel.trim()]) {
        mostrarMensagem("Opção inválida.");
        return;
      }

      mostrarMensagem(
        idioma.trim() + " - Nível " + niveis[nivel.trim()] + "."
      );
    });
  }

});
