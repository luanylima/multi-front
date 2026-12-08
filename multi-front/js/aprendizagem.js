// Dados gerais e estado da página
var estiloAtual = 0;
var direcaoInvertida = false;
var palavrasSalvas = 0;
var pontosQuiz = 0;
var quizRespondido = false;
var filtroCatalogoAtual = "todos";

var idiomas = {
  pt: "Português",
  en: "Inglês",
  es: "Espanhol",
  fr: "Francês",
  de: "Alemão",
  ja: "Japonês"
};

var codigoVoz = {
  en: "en-US",
  es: "es-ES",
  fr: "fr-FR",
  de: "de-DE",
  ja: "ja-JP",
  pt: "pt-BR"
};

// Frases cadastradas para exemplos comuns
var frases = [
  ["Olá, como você está hoje?", "Hi, how are you today?", "Hello, how are you doing today?", "Greetings, I hope you are well today."],
  ["Oi, tudo bem?", "Hi, how are you?", "Hello, how are you doing today?", "Greetings, I trust you are faring well."],
  ["Meu nome é Ana.", "My name is Ana.", "My name is Ana.", "Allow me to introduce myself. My name is Ana."],
  ["Estou aprendendo um novo idioma.", "I am learning a new language.", "I am currently learning a new language.", "I am studying a new language."],
  ["Pode repetir, por favor?", "Can you say that again, please?", "Could you repeat that, please?", "Would you kindly repeat the explanation?"],
  ["Preciso de ajuda com este exercício.", "I need help with this exercise.", "I would like some help with this exercise.", "I would appreciate assistance with this exercise."],
  ["Eu estudo idiomas.", "I study languages.", "I am studying languages.", "I dedicate time to the study of languages."],
  ["Eu não entendi.", "I don't understand.", "I didn't quite understand.", "I was unable to fully understand the explanation."],
  ["Muito obrigado.", "Thank you very much.", "Thank you so much.", "I sincerely appreciate your help."],
  ["Quero um café, por favor.", "I want a coffee, please.", "I would like a coffee, please.", "I would like to order a coffee, please."],
  ["Onde fica o portão?", "Where is the gate?", "Could you tell me where the gate is?", "Could you please indicate the location of the gate?"],
  ["Tenho experiência nesta área.", "I have experience in this area.", "I have experience in this field.", "I have professional experience in this area."]
];

// Vocabulário básico para frases livres
var vocabulario = [
  ["eu", "I"], ["você", "you"], ["olá", "hello"], ["oi", "hi"],
  ["bom", "good"], ["dia", "day"], ["nome", "name"], ["estudo", "study"],
  ["estudar", "study"], ["idioma", "language"], ["ajuda", "help"],
  ["exercício", "exercise"], ["obrigado", "thank you"], ["café", "coffee"],
  ["quero", "want"], ["onde", "where"], ["hoje", "today"],
  ["por favor", "please"], ["experiência", "experience"], ["área", "area"]
];

// Cenários, dicas e sugestões
var dicas = {
  conversa: "Em inglês, “you” pode significar “você” ou “vocês”. O contexto ajuda a entender a frase.",
  cafeteria: "“I would like...” é uma maneira educada de pedir algo em uma cafeteria.",
  aeroporto: "No aeroporto, “gate” significa portão de embarque. Confira também o número no painel.",
  entrevista: "Em entrevistas, prefira frases completas e exemplos objetivos sobre sua experiência."
};

var sugestoes = {
  conversa: ["Olá, como você está hoje?", "Meu nome é Ana.", "Estou aprendendo um novo idioma."],
  cafeteria: ["Quero um café, por favor.", "Pode repetir, por favor?", "Muito obrigado."],
  aeroporto: ["Onde fica o portão?", "Pode repetir, por favor?", "Preciso de ajuda com este exercício."],
  entrevista: ["Tenho experiência nesta área.", "Meu nome é Ana.", "Estou aprendendo um novo idioma."]
};

var palavroes = ["idiota", "burro", "merda", "droga", "caralho", "fuck", "shit", "bitch", "damn", "idiot"];

// Catálogo: 4 filmes/séries e 4 músicas para cada idioma.
// Formato: tipo, título, gênero/artista, nível, expressão, tradução, dica, frase para praticar.
var catalogo = {
  en: [
    ["video", "Finding Nemo", "Filme · Animação", "Iniciante", "Just keep swimming.", "Continue nadando.", "Repita a frase e preste atenção ao ritmo.", "Continue nadando."],
    ["video", "The Good Place", "Série · Comédia", "Intermediário", "What do we owe each other?", "O que devemos uns aos outros?", "Anote perguntas usadas em conversas.", "O que devemos uns aos outros?"],
    ["video", "Sherlock", "Série · Mistério", "Avançado", "The game is on.", "O jogo começou.", "Observe como o contexto muda o sentido.", "O jogo começou."],
    ["video", "The King's Speech", "Filme · Drama", "Intermediário", "Take your time.", "Vá com calma.", "Repita as falas curtas em voz alta.", "Vá com calma."],
    ["musica", "Count on Me · Bruno Mars", "Música · Pop", "Iniciante", "You can count on me.", "Você pode contar comigo.", "Pratique a expressão “count on”.", "Você pode contar comigo."],
    ["musica", "Happy · Pharrell Williams", "Música · Pop", "Iniciante", "Because I'm happy.", "Porque estou feliz.", "Ouça os sons finais das palavras.", "Porque estou feliz."],
    ["musica", "Hello · Adele", "Música · Pop", "Intermediário", "Hello from the other side.", "Olá do outro lado.", "Pratique a pronúncia do som de “th”.", "Olá do outro lado."],
    ["musica", "Imagine · John Lennon", "Música · Pop", "Avançado", "Imagine all the people.", "Imagine todas as pessoas.", "Observe o uso do imperativo.", "Imagine todas as pessoas."]
  ],
  es: [
    ["video", "Coco", "Filme · Animação", "Iniciante", "¡Recuérdame!", "Lembre-se de mim!", "Repita expressões curtas com a legenda.", "Lembre-se de mim!"],
    ["video", "Club de Cuervos", "Série · Comédia", "Intermediário", "¿Qué hacemos ahora?", "O que fazemos agora?", "Perceba a entonação das perguntas.", "O que fazemos agora?"],
    ["video", "La casa de papel", "Série · Drama", "Avançado", "Todo puede cambiar.", "Tudo pode mudar.", "Anote conectores e expressões recorrentes.", "Tudo pode mudar."],
    ["video", "Diarios de motocicleta", "Filme · Aventura", "Intermediário", "¿A dónde vamos?", "Para onde vamos?", "Compare a pronúncia em diferentes regiões.", "Para onde vamos?"],
    ["musica", "Vivir mi vida · Marc Anthony", "Música · Salsa", "Iniciante", "Voy a reír, voy a bailar.", "Vou rir, vou dançar.", "Observe a conjugação de “ir”.", "Vou rir, vou dançar."],
    ["musica", "Color esperanza · Diego Torres", "Música · Pop", "Iniciante", "Saber que se puede.", "Saber que é possível.", "Pratique o som das vogais.", "Saber que é possível."],
    ["musica", "La bicicleta · Carlos Vives", "Música · Pop", "Intermediário", "Me gusta tu manera.", "Gosto do seu jeito.", "Identifique a estrutura “me gusta”.", "Gosto do seu jeito."],
    ["musica", "Bésame mucho · Consuelo Velázquez", "Música · Bolero", "Avançado", "Bésame mucho.", "Beije-me muito.", "Escute as sílabas e a acentuação.", "Beije-me muito."]
  ],
  fr: [
    ["video", "Le Petit Nicolas", "Filme · Comédia", "Iniciante", "On y va ?", "Vamos?", "Repita a pergunta prestando atenção à ligação dos sons.", "Vamos?"],
    ["video", "Lupin", "Série · Mistério", "Intermediário", "Je m'en occupe.", "Eu cuido disso.", "Anote expressões usadas em conversas.", "Eu cuido disso."],
    ["video", "Les Intouchables", "Filme · Drama", "Avançado", "C'est une bonne idée.", "É uma boa ideia.", "Pratique o som nasal das palavras.", "É uma boa ideia."],
    ["video", "Ernest et Célestine", "Filme · Animação", "Iniciante", "Merci beaucoup.", "Muito obrigado.", "Use as legendas para aprender expressões educadas.", "Muito obrigado."],
    ["musica", "Alors on danse · Stromae", "Música · Pop", "Intermediário", "Alors, on danse.", "Então, nós dançamos.", "Pratique a pronúncia do “on” nasal.", "Então, nós dançamos."],
    ["musica", "Je veux · Zaz", "Música · Jazz", "Iniciante", "Je veux de l'amour.", "Eu quero amor.", "Observe a construção “je veux”.", "Eu quero amor."],
    ["musica", "Dernière danse · Indila", "Música · Pop", "Avançado", "Je veux m'en aller.", "Quero ir embora.", "Escute as palavras ligadas na fala.", "Quero ir embora."],
    ["musica", "La vie en rose · Édith Piaf", "Música · Clássica", "Intermediário", "La vie en rose.", "A vida em cor-de-rosa.", "Aprenda a expressão como uma frase inteira.", "A vida em cor-de-rosa."]
  ],
  de: [
    ["video", "Extra auf Deutsch", "Série · Educativa", "Iniciante", "Wie geht es dir?", "Como você está?", "A série é feita para quem está aprendendo alemão.", "Como você está?"],
    ["video", "Lola rennt", "Filme · Ação", "Intermediário", "Wir müssen los.", "Precisamos ir.", "Observe a posição do verbo na frase.", "Precisamos ir."],
    ["video", "Dark", "Série · Mistério", "Avançado", "Alles hat einen Anfang.", "Tudo tem um começo.", "Ative legendas em alemão e anote palavras repetidas.", "Tudo tem um começo."],
    ["video", "Good Bye, Lenin!", "Filme · Comédia", "Intermediário", "Das ist eine gute Idee.", "Essa é uma boa ideia.", "Pratique os sons compostos das palavras.", "Essa é uma boa ideia."],
    ["musica", "Auf uns · Andreas Bourani", "Música · Pop", "Iniciante", "Ein Hoch auf uns.", "Um brinde a nós.", "Observe como as palavras se juntam na fala.", "Um brinde a nós."],
    ["musica", "80 Millionen · Max Giesinger", "Música · Pop", "Intermediário", "Es ist nicht leicht.", "Não é fácil.", "Pratique a pronúncia do “ch”.", "Não é fácil."],
    ["musica", "99 Luftballons · Nena", "Música · Pop", "Avançado", "Hast du etwas Zeit?", "Você tem um tempinho?", "Escute como a pergunta começa.", "Você tem um tempinho?"],
    ["musica", "Guten Tag · Wir sind Helden", "Música · Indie", "Iniciante", "Guten Tag, wie geht's?", "Bom dia, como vai?", "Revise cumprimentos e contrações comuns.", "Bom dia, como vai?"]
  ],
  ja: [
    ["video", "となりのトトロ", "Filme · Animação", "Iniciante", "こんにちは。", "Olá.", "Comece reconhecendo cumprimentos e expressões curtas.", "Olá."],
    ["video", "しろくまカフェ", "Série · Comédia", "Iniciante", "ありがとう。", "Obrigado.", "Repita as falas pausadamente.", "Obrigado."],
    ["video", "君の名は。", "Filme · Animação", "Intermediário", "大丈夫です。", "Está tudo bem.", "Use legendas e observe os níveis de formalidade.", "Está tudo bem."],
    ["video", "千と千尋の神隠し", "Filme · Fantasia", "Avançado", "ここで働かせてください。", "Por favor, deixe-me trabalhar aqui.", "Divida frases longas em partes menores.", "Por favor, deixe-me trabalhar aqui."],
    ["musica", "さんぽ · Joe Hisaishi", "Música · Trilha sonora", "Iniciante", "歩こう。", "Vamos caminhar.", "Pratique a leitura dos caracteres com áudio.", "Vamos caminhar."],
    ["musica", "世界に一つだけの花 · SMAP", "Música · Pop", "Intermediário", "世界に一つだけ。", "Único no mundo.", "Observe a ordem das palavras na frase.", "Único no mundo."],
    ["musica", "Lemon · Kenshi Yonezu", "Música · Pop", "Avançado", "夢ならばよかった。", "Se ao menos fosse um sonho.", "Ouça várias vezes e acompanhe a letra.", "Se ao menos fosse um sonho."],
    ["musica", "上を向いて歩こう · Kyu Sakamoto", "Música · Clássica", "Intermediário", "上を向いて歩こう。", "Vamos caminhar olhando para cima.", "Identifique verbos e expressões recorrentes.", "Vamos caminhar olhando para cima."]
  ]
};

// Quiz por idioma
var dadosQuiz = {
  en: ["Como se diz “obrigado” em inglês?", "Thank you", "Good morning", "See you"],
  es: ["Como se diz “obrigado” em espanhol?", "Gracias", "Buenos días", "Hasta luego"],
  fr: ["Como se diz “obrigado” em francês?", "Merci", "Bonjour", "Au revoir"],
  de: ["Como se diz “obrigado” em alemão?", "Danke", "Guten Morgen", "Tschüss"],
  ja: ["Como se diz “obrigado” em japonês?", "ありがとう", "こんにちは", "さようなら"]
};

// Abas: mostra apenas o conteúdo selecionado
function trocarAba() {
  var botoes = document.getElementsByClassName("aba");
  var paineis = document.getElementsByClassName("conteudo-aba");
  var i;
  var painelEscolhido = this.getAttribute("data-painel");

  for (i = 0; i < botoes.length; i++) {
    botoes[i].className = "aba";
    botoes[i].setAttribute("aria-selected", "false");
  }

  for (i = 0; i < paineis.length; i++) {
    paineis[i].className = "conteudo-aba";
    paineis[i].setAttribute("hidden", "hidden");
  }

  this.className = "aba ativa";
  this.setAttribute("aria-selected", "true");

  var painel = document.getElementById(painelEscolhido);
  painel.className = "conteudo-aba ativo";
  painel.removeAttribute("hidden");
}

document.getElementById("abaProgresso").onclick = trocarAba;
document.getElementById("abaImersao").onclick = trocarAba;
document.getElementById("abaComunidade").onclick = trocarAba;

// Chat e tradução
function normalizar(texto) {
  var resultado = texto.toLowerCase();
  resultado = resultado.replace(/[.,!?;:¿¡'"“”()]/g, "");
  resultado = resultado.replace(/\s+/g, " ");
  resultado = resultado.replace(/^\s+|\s+$/g, "");
  return resultado;
}

function idiomaDaEntrada() {
  if (direcaoInvertida) {
    return document.getElementById("idioma").value;
  }
  return "pt";
}

function idiomaDaSaida() {
  if (direcaoInvertida) {
    return "pt";
  }
  return document.getElementById("idioma").value;
}

function traduzirFrase(texto) {
  var idioma = document.getElementById("idioma").value;
  var idiomaSaida = idiomaDaSaida();
  var procurada = normalizar(texto);
  var i;
  var saida = "";

  for (i = 0; i < frases.length; i++) {
    if (procurada == normalizar(frases[i][0])) {
      if (estiloAtual == 0) {
        saida = frases[i][1];
      } else if (estiloAtual == 1) {
        saida = frases[i][2];
      } else {
        saida = frases[i][3];
      }

      if (idiomaSaida == "en") {
        return saida;
      }
    }

    if (idioma == "en" && procurada == normalizar(frases[i][1])) {
      return frases[i][0];
    }
    if (idioma == "en" && procurada == normalizar(frases[i][2])) {
      return frases[i][0];
    }
    if (idioma == "en" && procurada == normalizar(frases[i][3])) {
      return frases[i][0];
    }
  }

  if (saida != "") {
    return saida;
  }

  // Tradução palavra por palavra para frases livres em português e inglês.
  var palavras = texto.split(/(\s+)/);
  var resultado = "";
  var j;

  if (idiomaSaida == "en") {
    for (j = 0; j < palavras.length; j++) {
      var palavraAtual = palavras[j];
      var limpa = normalizar(palavraAtual);
      var achou = false;
      var k;

      for (k = 0; k < vocabulario.length; k++) {
        if (limpa == normalizar(vocabulario[k][0])) {
          resultado = resultado + vocabulario[k][1];
          achou = true;
          break;
        }
      }

      if (achou == false) {
        resultado = resultado + palavraAtual;
      }
    }
  } else {
    resultado = texto;
  }

  return resultado;
}

function contemPalavraProibida(texto) {
  var frase = normalizar(texto);
  var i;

  for (i = 0; i < palavroes.length; i++) {
    if (frase.indexOf(normalizar(palavroes[i])) != -1) {
      return true;
    }
  }

  return false;
}

function falarTexto(texto, velocidade) {
  if ("speechSynthesis" in window) {
    var fala = new SpeechSynthesisUtterance(texto);
    fala.lang = codigoVoz[idiomaDaSaida()];
    fala.rate = velocidade;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(fala);
  } else {
    alert("A leitura em voz alta não está disponível neste navegador.");
  }
}

function salvarNoDicionario(original, traducao, botao) {
  var lista = document.getElementById("listaDicionario");
  var vazio = document.getElementsByClassName("dicionario-vazio");

  if (vazio.length > 0) {
    lista.removeChild(vazio[0]);
  }

  var item = document.createElement("li");
  var originalElemento = document.createElement("strong");
  var traducaoElemento = document.createElement("span");

  originalElemento.textContent = original;
  traducaoElemento.textContent = traducao;
  item.appendChild(originalElemento);
  item.appendChild(traducaoElemento);
  lista.appendChild(item);

  palavrasSalvas = palavrasSalvas + 1;
  document.getElementById("totalPalavras").textContent = palavrasSalvas;

  if (botao) {
    botao.disabled = true;
    botao.textContent = "Salvo";
  }
}

function criarMensagem(original, traducao) {
  var conversa = document.getElementById("conversa");
  var boasVindas = document.getElementsByClassName("boas-vindas");

  if (boasVindas.length > 0) {
    conversa.removeChild(boasVindas[0]);
  }

  var mensagem = document.createElement("article");
  var cabecalho = document.createElement("div");
  var textoOriginal = document.createElement("p");
  var caixaTraducao = document.createElement("div");
  var rotulo = document.createElement("span");
  var textoTraduzido = document.createElement("p");
  var acoes = document.createElement("div");
  var ouvir = document.createElement("button");
  var lento = document.createElement("button");
  var salvar = document.createElement("button");

  mensagem.className = "mensagem";
  cabecalho.className = "mensagem-cabecalho";
  cabecalho.textContent = "Frase original";
  textoOriginal.className = "mensagem-original";
  textoOriginal.textContent = original;

  caixaTraducao.className = "caixa-traducao";
  rotulo.className = "rotulo-traducao";
  rotulo.textContent = "Tradução";
  textoTraduzido.className = "texto-traduzido";
  textoTraduzido.textContent = traducao;

  acoes.className = "acoes-traducao";

  ouvir.type = "button";
  ouvir.textContent = "🔊 Ouvir";
  ouvir.onclick = function ouvirNormal() {
    falarTexto(traducao, 1);
  };

  lento.type = "button";
  lento.textContent = "🐢 Lento";
  lento.onclick = function ouvirDevagar() {
    falarTexto(traducao, 0.65);
  };

  salvar.type = "button";
  salvar.textContent = "+ Salvar";
  salvar.onclick = function salvarFrase() {
    salvarNoDicionario(original, traducao, salvar);
  };

  acoes.appendChild(ouvir);
  acoes.appendChild(lento);
  acoes.appendChild(salvar);
  caixaTraducao.appendChild(rotulo);
  caixaTraducao.appendChild(textoTraduzido);
  caixaTraducao.appendChild(acoes);
  mensagem.appendChild(cabecalho);
  mensagem.appendChild(textoOriginal);
  mensagem.appendChild(caixaTraducao);
  conversa.appendChild(mensagem);

  conversa.scrollTop = conversa.scrollHeight;
}

function enviarFrase(texto) {
  var frase = texto.replace(/^\s+|\s+$/g, "");

  if (frase == "") {
    return;
  }

  var filtro = document.getElementById("filtroSeguro");

  if (filtro.checked && contemPalavraProibida(frase)) {
    var aviso = document.getElementById("avisoFiltro");
    aviso.textContent = "Mensagem não enviada: essa palavra não é permitida com o Filtro Seguro ativado.";
    aviso.className = "aviso-filtro visivel";
    return;
  }

  document.getElementById("avisoFiltro").textContent = "";
  document.getElementById("avisoFiltro").className = "aviso-filtro";

  criarMensagem(frase, traduzirFrase(frase));
  document.getElementById("campoMensagem").value = "";
}

function enviarFormulario(evento) {
  evento.preventDefault();
  enviarFrase(document.getElementById("campoMensagem").value);
}

document.getElementById("formularioMensagem").onsubmit = enviarFormulario;

// Cenários: troca dicas e frases sugeridas
function atualizarSugestoes() {
  var cenario = document.getElementById("cenario").value;
  var area = document.getElementById("listaSugestoes");
  var lista = sugestoes[cenario];
  var i;

  area.innerHTML = "";

  for (i = 0; i < lista.length; i++) {
    var botao = document.createElement("button");
    botao.type = "button";
    botao.className = "cartao-sugestao";
    botao.textContent = lista[i];
    botao.setAttribute("data-frase", lista[i]);
    botao.onclick = function usarSugestao() {
      enviarFrase(this.getAttribute("data-frase"));
    };
    area.appendChild(botao);
  }

  document.getElementById("dicaTexto").textContent = dicas[cenario];
}

document.getElementById("cenario").onchange = atualizarSugestoes;

// Estilo e direção do idioma
function selecionarEstilo() {
  var botoes = document.getElementsByClassName("botao-estilo");
  var i;

  for (i = 0; i < botoes.length; i++) {
    botoes[i].className = "botao-estilo";
  }

  this.className = "botao-estilo ativo";
  estiloAtual = parseInt(this.getAttribute("data-estilo"), 10);
}

var botoesEstilo = document.getElementsByClassName("botao-estilo");
var i;

for (i = 0; i < botoesEstilo.length; i++) {
  botoesEstilo[i].onclick = selecionarEstilo;
}

function atualizarDirecao() {
  var idioma = document.getElementById("idioma").value;

  if (direcaoInvertida) {
    document.getElementById("idiomaOrigem").textContent = idiomas[idioma];
    document.getElementById("idiomaDestino").textContent = idiomas.pt;
    document.getElementById("campoMensagem").placeholder = "Escreva em " + idiomas[idioma] + "...";
  } else {
    document.getElementById("idiomaOrigem").textContent = idiomas.pt;
    document.getElementById("idiomaDestino").textContent = idiomas[idioma];
    document.getElementById("campoMensagem").placeholder = "Escreva em português...";
  }
}

document.getElementById("botaoInverter").onclick = function inverterDirecao() {
  direcaoInvertida = !direcaoInvertida;
  atualizarDirecao();
};

document.getElementById("idioma").onchange = function trocarIdioma() {
  atualizarDirecao();
  atualizarCatalogo();
  atualizarQuiz();
};

// Catálogo: monta recomendações e aplica os filtros
function atualizarCatalogo() {
  var idioma = document.getElementById("idioma").value;
  var area = document.getElementById("catalogo");
  var lista = catalogo[idioma];
  var i;

  area.innerHTML = "";

  for (i = 0; i < lista.length; i++) {
    if (filtroCatalogoAtual == "todos" || filtroCatalogoAtual == lista[i][0]) {
      var item = document.createElement("article");
      var cabecalho = document.createElement("div");
      var tituloArea = document.createElement("div");
      var titulo = document.createElement("h3");
      var tipo = document.createElement("span");
      var nivel = document.createElement("span");
      var expressao = document.createElement("p");
      var traducao = document.createElement("p");
      var dica = document.createElement("p");
      var botao = document.createElement("button");

      item.className = "item-catalogo";
      cabecalho.className = "cabecalho-item";
      tituloArea.appendChild(titulo);
      tituloArea.appendChild(tipo);

      titulo.textContent = lista[i][1];
      tipo.className = "tipo-item";
      tipo.textContent = lista[i][2];
      nivel.className = "nivel-item";
      nivel.textContent = lista[i][3];

      expressao.className = "expressao";
      expressao.textContent = "“" + lista[i][4] + "”";
      traducao.textContent = "Significado: " + lista[i][5];
      dica.textContent = "Dica: " + lista[i][6];

      botao.type = "button";
      botao.className = "botao-praticar";
      botao.textContent = "Praticar frase no chat";
      botao.setAttribute("data-frase", lista[i][7]);
      botao.onclick = function praticarNoChat() {
        document.getElementById("campoMensagem").value = this.getAttribute("data-frase");
        document.getElementById("campoMensagem").focus();
        document.getElementById("campoMensagem").scrollIntoView();
      };

      cabecalho.appendChild(nivel);
      item.appendChild(cabecalho);
      item.appendChild(tituloArea);
      item.appendChild(expressao);
      item.appendChild(traducao);
      item.appendChild(dica);
      item.appendChild(botao);
      area.appendChild(item);
    }
  }
}

function selecionarFiltroCatalogo() {
  var botoes = document.getElementsByClassName("filtro-catalogo");
  var i;

  for (i = 0; i < botoes.length; i++) {
    botoes[i].className = "filtro-catalogo";
  }

  this.className = "filtro-catalogo ativo";
  filtroCatalogoAtual = this.getAttribute("data-filtro");
  atualizarCatalogo();
}

var botoesFiltro = document.getElementsByClassName("filtro-catalogo");

for (i = 0; i < botoesFiltro.length; i++) {
  botoesFiltro[i].onclick = selecionarFiltroCatalogo;
}

// Quiz: atualiza pergunta e respostas pelo idioma
function atualizarQuiz() {
  var idioma = document.getElementById("idioma").value;
  var dados = dadosQuiz[idioma];
  var opcoes = document.getElementsByClassName("opcao-quiz");
  var i;

  document.getElementById("perguntaQuiz").textContent = dados[0];

  for (i = 0; i < opcoes.length; i++) {
    opcoes[i].textContent = dados[i + 1];
    opcoes[i].disabled = false;
    opcoes[i].setAttribute("data-correta", "nao");
  }

  opcoes[0].setAttribute("data-correta", "sim");
  document.getElementById("resultadoQuiz").textContent = "";
  quizRespondido = false;
}

function responderQuiz() {
  var opcoes = document.getElementsByClassName("opcao-quiz");
  var i;

  if (quizRespondido) {
    return;
  }

  if (this.getAttribute("data-correta") == "sim") {
    pontosQuiz = pontosQuiz + 1;
    document.getElementById("pontosQuiz").textContent = pontosQuiz;
    document.getElementById("resultadoQuiz").textContent = "Correto! Você ganhou um ponto.";
  } else {
    document.getElementById("resultadoQuiz").textContent = "Essa não é a resposta. Tente novamente no próximo desafio.";
  }

  quizRespondido = true;

  for (i = 0; i < opcoes.length; i++) {
    opcoes[i].disabled = true;
  }
}

var opcoesQuiz = document.getElementsByClassName("opcao-quiz");

for (i = 0; i < opcoesQuiz.length; i++) {
  opcoesQuiz[i].onclick = responderQuiz;
}

// Comunidade: curtidas e publicação de dicas
function curtirPost() {
  var curtidas = parseInt(this.getAttribute("data-curtidas"), 10);
  curtidas = curtidas + 1;
  this.setAttribute("data-curtidas", curtidas);
  this.getElementsByTagName("span")[0].textContent = curtidas;
  this.disabled = true;
}

function ligarCurtidas() {
  var botoes = document.getElementsByClassName("botao-curtir");
  var i;

  for (i = 0; i < botoes.length; i++) {
    botoes[i].onclick = curtirPost;
  }
}

function publicarDica(evento) {
  evento.preventDefault();

  var campo = document.getElementById("textoForum");
  var texto = campo.value.replace(/^\s+|\s+$/g, "");

  if (texto == "") {
    alert("Escreva uma dica ou dúvida antes de publicar.");
    return;
  }

  var post = document.createElement("article");
  var mensagem = document.createElement("p");
  var acoes = document.createElement("div");
  var autor = document.createElement("span");
  var curtir = document.createElement("button");
  var numero = document.createElement("span");

  post.className = "post-forum";
  mensagem.textContent = texto;
  acoes.className = "acoes-post";
  autor.textContent = "Você";
  curtir.type = "button";
  curtir.className = "botao-curtir";
  curtir.setAttribute("data-curtidas", "0");
  curtir.appendChild(document.createTextNode("👍 "));
  numero.textContent = "0";
  curtir.appendChild(numero);
  curtir.onclick = curtirPost;

  acoes.appendChild(autor);
  acoes.appendChild(curtir);
  post.appendChild(mensagem);
  post.appendChild(acoes);

  var mural = document.getElementById("muralForum");
  mural.insertBefore(post, mural.firstChild);
  campo.value = "";
}

document.getElementById("formularioForum").onsubmit = publicarDica;
ligarCurtidas();

// Feedback: validação e confirmação simples
function enviarFeedback(evento) {
  evento.preventDefault();

  var texto = document.getElementById("textoFeedback").value;
  var categoria = document.getElementById("categoriaFeedback").value;
  var nota = document.querySelector("input[name='nota']:checked");
  var confirmacao = document.getElementById("confirmacaoFeedback");

  if (texto.replace(/^\s+|\s+$/g, "") == "") {
    confirmacao.textContent = "Escreva uma mensagem antes de enviar.";
  } else {
    confirmacao.textContent = "Obrigado! Seu feedback de " + categoria.toLowerCase() +
      " foi enviado com uma avaliação de " + nota.value + " estrela(s).";
    document.getElementById("textoFeedback").value = "";
  }

  confirmacao.className = "confirmacao-feedback visivel";
}

document.getElementById("formularioFeedback").onsubmit = enviarFeedback;

// Relatório: abre uma página para impressão ou PDF
function gerarRelatorio() {
  var janela = window.open("", "_blank", "width=800,height=700");

  if (janela == null) {
    alert("Permita a abertura de janelas para gerar o relatório.");
    return;
  }

  var seletorIdioma = document.getElementById("idioma");
  var nomeIdioma = seletorIdioma.options[seletorIdioma.selectedIndex].text;

  janela.document.write("<!DOCTYPE html><html lang='pt-BR'><head><meta charset='UTF-8'>");
  janela.document.write("<title>Relatório Escolar - MultiLínguas</title>");
  janela.document.write("<style>");
  janela.document.write("body{font-family:Arial,sans-serif;margin:40px;color:#1E293B}");
  janela.document.write("h1{border-bottom:2px solid #1D63ED;padding-bottom:12px}");
  janela.document.write("table{width:100%;border-collapse:collapse;margin:24px 0}");
  janela.document.write("td,th{border:1px solid #CBD5E1;padding:12px;text-align:left}");
  janela.document.write("th{background:#EFF6FF}");
  janela.document.write("</style></head><body>");
  janela.document.write("<h1>Relatório Escolar — MultiLínguas</h1>");
  janela.document.write("<p>Resumo da prática e imersão do aluno.</p>");
  janela.document.write("<table>");
  janela.document.write("<tr><th>Indicador</th><th>Resultado</th></tr>");
  janela.document.write("<tr><td>Tempo de prática</td><td>42 minutos</td></tr>");
  janela.document.write("<tr><td>Palavras salvas</td><td>" + palavrasSalvas + "</td></tr>");
  janela.document.write("<tr><td>Lições concluídas</td><td>6</td></tr>");
  janela.document.write("<tr><td>Pontos no desafio</td><td>" + pontosQuiz + "</td></tr>");
  janela.document.write("<tr><td>Idioma estudado</td><td>" + nomeIdioma + "</td></tr>");
  janela.document.write("</table>");
  janela.document.write("<p>Continue praticando para ampliar seu vocabulário e sua confiança.</p>");
  janela.document.write("</body></html>");
  janela.document.close();
  janela.focus();
  janela.print();
}

document.getElementById("botaoRelatorio").onclick = gerarRelatorio;

// Inicialização dos conteúdos
atualizarSugestoes();
atualizarCatalogo();
atualizarQuiz();
atualizarDirecao();