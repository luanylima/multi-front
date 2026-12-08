
const planos = {
    gratuito: {
        nome: "Gratuito",
        valor: "R$ 0",
        periodo: "Sempre gratuito",
        descricao: "Comece sua jornada de aprendizado sem nenhum custo."
    },
    vip: {
        nome: "Estudante VIP",
        valor: "R$ 19,90",
        periodo: "Por mês",
        descricao: "Tenha acesso a recursos ampliados para acelerar seu aprendizado."
    },
    premium: {
        nome: "Premium",
        valor: "R$ 49,90",
        periodo: "Por mês",
        descricao: "Recursos avançados para seu aprendizado."
    }
};

let planoAtual = "";

function elemento(id) {
    return document.getElementById(id);
}

function mostrarToast(mensagem, tipo = "sucesso") {
    const toast = elemento("toast");
    if (!toast) {
        alert(mensagem);
        return;
    }

    toast.textContent = mensagem;
    toast.className = "toast " + tipo;

    requestAnimationFrame(() => {
        toast.classList.add("mostrar");
    });

    clearTimeout(toast._temporizador);

    toast._temporizador = setTimeout(() => {
        toast.classList.remove("mostrar");
    }, 3000);
}

function abrirCheckout(tipo) {
    const plano = planos[tipo];
    const modal = elemento("modalCheckout");

    if (!plano || !modal) {
        console.error("Plano ou modal não encontrado:", tipo);
        mostrarToast("Não foi possível abrir o checkout.", "erro");
        return;
    }

    planoAtual = tipo;

    const titulo = elemento("modalTitulo");
    const descricao = elemento("modalDescricao");
    const resumoPlano = elemento("resumoPlano");
    const resumoValor = elemento("resumoValor");
    const resumoPeriodo = elemento("resumoPeriodo");

    if (titulo) titulo.textContent = "Assinar " + plano.nome;
    if (descricao) descricao.textContent = plano.descricao;
    if (resumoPlano) resumoPlano.textContent = plano.nome;
    if (resumoValor) resumoValor.textContent = plano.valor;
    if (resumoPeriodo) resumoPeriodo.textContent = plano.periodo;

    modal.style.display = "flex";
    document.body.style.overflow = "hidden";

    resetarAbas();
}

function fecharCheckout() {
    const modal = elemento("modalCheckout");

    if (modal) modal.style.display = "none";

    document.body.style.overflow = "";
    planoAtual = "";
}

function mudarTab(botao, aba) {
    document.querySelectorAll(".tab-btn").forEach(item => {
        item.classList.remove("ativo");
    });

    document.querySelectorAll(".tab-conteudo").forEach(item => {
        item.classList.remove("ativo");
    });

    if (botao) botao.classList.add("ativo");

    const conteudo = elemento("tab-" + aba);
    if (conteudo) conteudo.classList.add("ativo");
}

function resetarAbas() {
    const botoes = document.querySelectorAll(".tab-btn");
    const abas = document.querySelectorAll(".tab-conteudo");

    botoes.forEach(botao => botao.classList.remove("ativo"));
    abas.forEach(aba => aba.classList.remove("ativo"));

    if (botoes.length) botoes[0].classList.add("ativo");

    const email = elemento("tab-email");
    if (email) email.classList.add("ativo");
}

function toggleFaq(botao) {
    const item = botao?.closest(".faq-item");
    if (!item) return;

    const estavaAberto = item.classList.contains("aberto");

    document.querySelectorAll(".faq-item").forEach(faq => {
        faq.classList.remove("aberto");

        const resposta = faq.querySelector(".faq-resposta");
        const icone = faq.querySelector(".faq-icone");

        if (resposta) resposta.style.maxHeight = null;
        if (icone) icone.textContent = "+";
    });

    if (!estavaAberto) {
        item.classList.add("aberto");

        const resposta = item.querySelector(".faq-resposta");
        const icone = item.querySelector(".faq-icone");

        if (resposta) {
            resposta.style.maxHeight = resposta.scrollHeight + "px";
        }

        if (icone) icone.textContent = "−";
    }
}

function formatarCartao(input) {
    let valor = input.value.replace(/\D/g, "").substring(0, 16);
    input.value = valor.replace(/(\d{4})(?=\d)/g, "$1 ");
}

function formatarValidade(input) {
    let valor = input.value.replace(/\D/g, "").substring(0, 4);

    if (valor.length > 2) {
        valor = valor.substring(0, 2) + "/" + valor.substring(2);
    }

    input.value = valor;
}

function processarEmail() {
    const formulario = document.querySelector("#tab-email form");

    if (!formulario) {
        mostrarToast("Formulário de cadastro não encontrado.", "erro");
        return;
    }

    if (!formulario.checkValidity()) {
        formulario.reportValidity();
        return;
    }

    const campoNome = formulario.querySelector('input[type="text"]');
    const nome = campoNome ? campoNome.value.trim() : "";

    mostrarToast("Cadastro demonstrativo realizado para " + nome + "!", "sucesso");

    formulario.reset();

    setTimeout(fecharCheckout, 1500);
}

function processarCartao() {
    const formulario = document.querySelector("#tab-cartao form");

    if (!formulario) {
        mostrarToast("Formulário de cartão não encontrado.", "erro");
        return;
    }

    if (!formulario.checkValidity()) {
        formulario.reportValidity();
        return;
    }

    const numeroCampo = formulario.querySelector('[name="numeroCartao"]');
    const validadeCampo = formulario.querySelector('[name="validade"]');
    const cvvCampo = formulario.querySelector('[name="cvv"]');

    if (!numeroCampo || !validadeCampo || !cvvCampo) {
        mostrarToast("Os campos do cartão precisam ser identificados no HTML.", "erro");
        return;
    }

    const numero = numeroCampo.value.replace(/\D/g, "");
    const validade = validadeCampo.value;
    const cvv = cvvCampo.value;

    if (numero.length !== 16) {
        mostrarToast("Digite um número de cartão válido.", "erro");
        return;
    }

    if (!/^\d{2}\/\d{2}$/.test(validade)) {
        mostrarToast("Digite uma validade válida.", "erro");
        return;
    }

    const mes = Number(validade.substring(0, 2));

    if (mes < 1 || mes > 12 || cvv.length !== 3) {
        mostrarToast("Confira a validade e o CVV.", "erro");
        return;
    }

    mostrarToast("Validação demonstrativa concluída. Nenhum pagamento foi realizado.", "sucesso");
}

document.addEventListener("DOMContentLoaded", function() {
    const modal = elemento("modalCheckout");

    if (modal) {
        modal.addEventListener("click", function(event) {
            if (event.target === modal) fecharCheckout();
        });
    }

    document.addEventListener("keydown", function(event) {
        if (event.key === "Escape") fecharCheckout();
    });

    document.querySelectorAll("[data-plano]").forEach(botao => {
        botao.addEventListener("click", function() {
            abrirCheckout(this.dataset.plano);
        });
    });

    console.log("JavaScript dos planos carregado!");
});
