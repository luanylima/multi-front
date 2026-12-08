// Dados e estado da página
var estiloAtual = 0;
var direcaoInvertida = false;
var frasesSalvas = 0;

// Cada frase contém variações simples, formais e acadêmicas.
var frases = [
  {
    pt: ["Oi, tudo bem?", "Olá, tudo bem?", "Saudações, espero que esteja bem."],
    en: ["Hi, how are you?", "Hello, how are you doing today?", "Greetings, I trust you are faring well."],
    es: ["Hola, ¿cómo estás?", "Hola, ¿cómo se encuentra hoy?", "Saludos, confío en que se encuentre bien."],
    fr: ["Salut, comment ça va ?", "Bonjour, comment allez-vous aujourd’hui ?", "Salutations, j’espère que vous vous portez bien."],
    de: ["Hi, wie geht es dir?", "Guten Tag, wie geht es Ihnen heute?", "Seien Sie gegrüßt, ich hoffe, es geht Ihnen gut."],
    ja: ["こんにちは、元気？", "こんにちは、お元気ですか？", "ご挨拶申し上げます。お元気でお過ごしのことと存じます。"]
  },
  {
    pt: ["Como você está hoje?", "Como você está hoje?", "Como tem passado neste dia?"],
    en: ["How are you today?", "How are you doing today?", "How have you been feeling today?"],
    es: ["¿Cómo estás hoy?", "¿Cómo se encuentra hoy?", "¿Cómo se ha sentido durante el día de hoy?"],
    fr: ["Comment vas-tu aujourd’hui ?", "Comment allez-vous aujourd’hui ?", "Comment vous sentez-vous au cours de cette journée ?"],
    de: ["Wie geht es dir heute?", "Wie geht es Ihnen heute?", "Wie haben Sie sich am heutigen Tag gefühlt?"],
    ja: ["今日は元気？", "今日はお元気ですか？", "本日はどのようにお過ごしでしょうか？"]
  },
  {
    pt: ["Pode repetir, por favor?", "Poderia repetir, por favor?", "Seria possível repetir a explicação, por gentileza?"],
    en: ["Can you say that again, please?", "Could you repeat that, please?", "Would you kindly repeat the explanation?"],
    es: ["¿Puedes repetirlo, por favor?", "¿Podría repetirlo, por favor?", "¿Sería tan amable de repetir la explicación?"],
    fr: ["Tu peux répéter, s’il te plaît ?", "Pourriez-vous répéter, s’il vous plaît ?", "Serait-il possible de répéter l’explication, s’il vous plaît ?"],
    de: ["Kannst du das bitte wiederholen?", "Könnten Sie das bitte wiederholen?", "Wären Sie so freundlich, die Erklärung zu wiederholen?"],
    ja: ["もう一度言ってくれる？", "もう一度言っていただけますか？", "恐れ入りますが、説明をもう一度お願いできますでしょうか？"]
  },
  {
    pt: ["Preciso de ajuda com este exercício.", "Preciso de ajuda com este exercício.", "Solicito auxílio para compreender este exercício."],
    en: ["I need help with this exercise.", "I would like some help with this exercise.", "I would appreciate assistance with this exercise."],
    es: ["Necesito ayuda con este ejercicio.", "Me gustaría recibir ayuda con este ejercicio.", "Agradecería su apoyo para resolver este ejercicio."],
    fr: ["J’ai besoin d’aide pour cet exercice.", "J’aimerais recevoir de l’aide pour cet exercice.", "Je souhaiterais obtenir de l’aide afin de résoudre cet exercice."],
    de: ["Ich brauche Hilfe bei dieser Übung.", "Ich hätte gern Hilfe bei dieser Übung.", "Ich würde Unterstützung bei der Bearbeitung dieser Übung begrüßen."],
    ja: ["この練習を手伝って。", "この練習を手伝っていただけますか？", "この練習の解答にご協力いただけますと幸いです。"]
  },
  {
    pt: ["Meu nome é Ana.", "Meu nome é Ana.", "Permita-me apresentar-me: meu nome é Ana."],
    en: ["My name is Ana.", "My name is Ana.", "Allow me to introduce myself: my name is Ana."],
    es: ["Me llamo Ana.", "Mi nombre es Ana.", "Permítame presentarme: mi nombre es Ana."],
    fr: ["Je m’appelle Ana.", "Mon nom est Ana.", "Permettez-moi de me présenter : je m’appelle Ana."],
    de: ["Ich heiße Ana.", "Mein Name ist Ana.", "Gestatten Sie mir, mich vorzustellen: Mein Name ist Ana."],
    ja: ["私はアナです。", "私の名前はアナです。", "自己紹介をさせていただきます。私の名前はアナです。"]
  },
  {
    pt: ["Eu estudo idiomas.", "Eu estudo idiomas.", "Dedico-me ao estudo de idiomas."],
    en: ["I study languages.", "I am studying languages.", "I dedicate time to the study of languages."],
    es: ["Estudio idiomas.", "Estoy estudiando idiomas.", "Me dedico al estudio de idiomas."],
    fr: ["J’étudie les langues.", "J’apprends les langues.", "Je consacre du temps à l’étude des langues."],
    de: ["Ich lerne Sprachen.", "Ich lerne gerade Sprachen.", "Ich widme mich dem Studium von Sprachen."],
    ja: ["私は語学を勉強しています。", "私は語学を学んでいます。", "私は語学の学習に取り組んでいます。"]
  },
  {
    pt: ["Eu não entendi.", "Não consegui compreender.", "Não compreendi completamente a explicação."],
    en: ["I don't understand.", "I didn't quite understand.", "I was unable to fully understand the explanation."],
    es: ["No entiendo.", "No logré comprenderlo.", "No comprendí completamente la explicación."],
    fr: ["Je ne comprends pas.", "Je n’ai pas bien compris.", "Je n’ai pas entièrement compris l’explication."],
    de: ["Ich verstehe nicht.", "Ich habe es nicht ganz verstanden.", "Ich konnte die Erklärung nicht vollständig verstehen."],
    ja: ["分かりません。", "よく分かりませんでした。", "説明を完全には理解できませんでした。"]
  },
  {
    pt: ["Muito obrigado.", "Agradeço muito.", "Agradeço sinceramente pela sua ajuda."],
    en: ["Thank you very much.", "Thank you so much.", "I sincerely appreciate your help."],
    es: ["Muchas gracias.", "Se lo agradezco mucho.", "Agradezco sinceramente su ayuda."],
    fr: ["Merci beaucoup.", "Je vous remercie beaucoup.", "Je vous remercie sincèrement pour votre aide."],
    de: ["Vielen Dank.", "Ich danke Ihnen sehr.", "Ich bedanke mich herzlich für Ihre Hilfe."],
    ja: ["ありがとう。", "どうもありがとうございます。", "ご協力に心より感謝申し上げます。"]
  },
  {
    pt: ["Bom dia.", "Tenha um bom dia.", "Desejo-lhe uma excelente manhã."],
    en: ["Good morning.", "Have a good morning.", "I wish you a very pleasant morning."],
    es: ["Buenos días.", "Que tengas un buen día.", "Le deseo una excelente mañana."],
    fr: ["Bonjour.", "Passe une bonne journée.", "Je vous souhaite une excellente matinée."],
    de: ["Guten Morgen.", "Ich wünsche dir einen schönen Morgen.", "Ich wünsche Ihnen einen ausgezeichneten Morgen."],
    ja: ["おはよう。", "良い一日を。", "素晴らしい朝をお過ごしください。"]
  }
];

// Vocabulário usado quando a frase não está na lista.
var vocabulario = [
  ["eu", "I", "yo", "je", "ich", "私"],
  ["você", "you", "tú", "tu", "du", "あなた"],
  ["olá", "hello", "hola", "bonjour", "hallo", "こんにちは"],
  ["oi", "hi", "hola", "salut", "hi", "こんにちは"],
  ["bom", "good", "bueno", "bon", "gut", "良い"],
  ["dia", "day", "día", "jour", "Tag", "日"],
  ["nome", "name", "nombre", "nom", "Name", "名前"],
  ["estudo", "study", "estudio", "étude", "Studium", "勉強"],
  ["estudar", "study", "estudiar", "étudier", "lernen", "勉強する"],
  ["idioma", "language", "idioma", "langue", "Sprache", "言語"],
  ["ajuda", "help", "ayuda", "aide", "Hilfe", "助け"],
  ["exercício", "exercise", "ejercicio", "exercice", "Übung", "練習"],
  ["obrigado", "thank you", "gracias", "merci", "danke", "ありがとう"],
  ["por", "for", "por", "pour", "für", "のために"],
  ["favor", "please", "favor", "plaît", "bitte", "ください"],
  ["como", "how", "cómo", "comment", "wie", "どのように"],
  ["está", "are", "está", "est", "ist", "です"],
  ["hoje", "today", "hoy", "aujourd’hui", "heute", "今日"],
  ["não", "not", "no", "ne", "nicht", "いいえ"],
  ["entendo", "understand", "entiendo", "comprends", "verstehe", "分かります"],
  ["repetir", "repeat", "repetir", "répéter", "wiederholen", "繰り返す"],
  ["por favor", "please", "por favor", "s’il vous plaît", "bitte", "お願いします"]
];

// Nomes usados na barra de direção.
var nomesIdiomas = {
  pt: "PORTUGUÊS",
  en: "INGLÊS",
  es: "ESPANHOL",
  fr: "FRANCÊS",
  de: "ALEMÃO",
  ja: "JAPONÊS"
};

// Palavras bloqueadas no filtro para crianças.
var palavrasBloqueadas = [
  "palavrão", "idiota", "burro", "merda", "droga", "caralho",
  "fuck", "shit", "bitch", "damn", "idiot"
];

// Normaliza uma frase para comparar com o dicionário.
function normalizar(texto) {
  var resultado = texto.toLowerCase();
  resultado = resultado.replace(/[.,!?;:¿¡'"“”()]/g, "");
  resultado = resultado.replace(/\s+/g, " ");
  resultado = resultado.replace(/^\s+|\s+$/g, "");
  return resultado;
}

// Atualiza os idiomas exibidos na direção.
function atualizarDirecao() {
  var idioma = document.getElementById("idioma").value;
  var origem = "pt";
  var destino = idioma;

  if (direcaoInvertida) {
    origem = idioma;
    destino = "pt";
  }

  document.getElementById("idiomaOrigem").innerHTML = nomesIdiomas[origem];
  document.getElementById("idiomaDestino").innerHTML = nomesIdiomas[destino];
}

// Procura frase conhecida e respeita a direção escolhida.
function procurarFrase(texto, idioma, estilo) {
  var procurada = normalizar(texto);
  var i;
  var j;
  var idiomas = ["en", "es", "fr", "de", "ja"];

  for (i = 0; i < frases.length; i++) {
    if (normalizar(frases[i].pt[estilo]) == procurada) {
      return frases[i][idioma][estilo];
    }

    for (j = 0; j < idiomas.length; j++) {
      var variacoes = frases[i][idiomas[j]];

      if (idiomas[j] == idioma) {
        if (normalizar(variacoes[0]) == procurada ||
            normalizar(variacoes[1]) == procurada ||
            normalizar(variacoes[2]) == procurada) {
          return frases[i].pt[estilo];
        }
      }
    }
  }

  return "";
}

// Traduz palavra por palavra quando não há frase pronta.
function traduzirPalavraPorPalavra(texto, origem, destino) {
  var partes = texto.split(/(\s+)/);
  var resultado = "";
  var i;
  var origemPosicao = 0;
  var destinoPosicao = 0;

  if (origem == "pt") {
    origemPosicao = 0;
  } else if (origem == "en") {
    origemPosicao = 1;
  } else if (origem == "es") {
    origemPosicao = 2;
  } else if (origem == "fr") {
    origemPosicao = 3;
  } else if (origem == "de") {
    origemPosicao = 4;
  } else if (origem == "ja") {
    origemPosicao = 5;
  }

  if (destino == "pt") {
    destinoPosicao = 0;
  } else if (destino == "en") {
    destinoPosicao = 1;
  } else if (destino == "es") {
    destinoPosicao = 2;
  } else if (destino == "fr") {
    destinoPosicao = 3;
  } else if (destino == "de") {
    destinoPosicao = 4;
  } else if (destino == "ja") {
    destinoPosicao = 5;
  }

  for (i = 0; i < partes.length; i++) {
    var parte = partes[i];
    var limpa = parte.replace(/[.,!?;:¿¡'"“”()]/g, "");
    var procura = normalizar(limpa);
    var traducao = "";
    var k;

    if (procura == "") {
      resultado = resultado + parte;
    } else {
      for (k = 0; k < vocabulario.length; k++) {
        if (normalizar(vocabulario[k][origemPosicao]) == procura) {
          traducao = vocabulario[k][destinoPosicao];
          break;
        }
      }

      if (traducao == "") {
        traducao = limpa;
      }

      resultado = resultado + traducao;
    }
  }

  return resultado;
}

// Traduz a frase conforme o idioma e o estilo ativos.
function traduzir(texto) {
  var idioma = document.getElementById("idioma").value;
  var origem = "pt";
  var destino = idioma;
  var resultado = "";

  if (direcaoInvertida) {
    origem = idioma;
    destino = "pt";
  }

  if (origem == "pt") {
    resultado = procurarFrase(texto, idioma, estiloAtual);
  } else {
    resultado = procurarFrase(texto, idioma, estiloAtual);
  }

  if (resultado == "") {
    resultado = traduzirPalavraPorPalavra(texto, origem, destino);
  }

  return resultado;
}

// Bloqueia a mensagem caso o filtro infantil encontre uma palavra proibida.
function temPalavraBloqueada(texto) {
  var textoNormalizado = normalizar(texto);
  var i;

  for (i = 0; i < palavrasBloqueadas.length; i++) {
    if (textoNormalizado.indexOf(normalizar(palavrasBloqueadas[i])) != -1) {
      return true;
    }
  }

  return false;
}

// Mostra ou limpa o aviso do filtro.
function mostrarAviso(texto) {
  var aviso = document.getElementById("avisoFiltro");

  if (texto == "") {
    aviso.innerHTML = "";
    aviso.className = "aviso-filtro";
  } else {
    aviso.innerHTML = texto;
    aviso.className = "aviso-filtro visivel";
  }
}

// Pronuncia o resultado com a voz do idioma selecionado.
function ouvirTraducao(texto) {
  var idioma = document.getElementById("idioma").value;
  var origem = "pt";

  if (direcaoInvertida) {
    origem = idioma;
  } else {
    origem = idioma;
  }

  if ("speechSynthesis" in window) {
    var fala = new SpeechSynthesisUtterance(texto);

    if (origem == "en") {
      fala.lang = "en-US";
    } else if (origem == "es") {
      fala.lang = "es-ES";
    } else if (origem == "fr") {
      fala.lang = "fr-FR";
    } else if (origem == "de") {
      fala.lang = "de-DE";
    } else if (origem == "ja") {
      fala.lang = "ja-JP";
    } else {
      fala.lang = "pt-BR";
    }

    window.speechSynthesis.speak(fala);
  } else {
    alert("A leitura em voz alta não está disponível neste navegador.");
  }
}

// Salva a frase traduzida no dicionário lateral.
function salvarNoDicionario(fraseOriginal, fraseTraduzida) {
  var lista = document.getElementById("listaDicionario");
  var vazio = lista.getElementsByClassName("dicionario-vazio");

  if (vazio.length > 0) {
    lista.removeChild(vazio[0]);
  }

  var item = document.createElement("li");
  var original = document.createElement("strong");
  var traducao = document.createElement("span");

  original.innerHTML = fraseOriginal;
  traducao.innerHTML = fraseTraduzida;
  item.appendChild(original);
  item.appendChild(traducao);
  lista.appendChild(item);

  frasesSalvas = frasesSalvas + 1;
  document.getElementById("totalPalavras").innerHTML = frasesSalvas;
}

// Cria um cartão com original, tradução e ações.
function adicionarMensagem(original, traduzida) {
  var conversa = document.getElementById("conversa");
  var boasVindas = conversa.getElementsByClassName("boas-vindas");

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
  var botaoOuvir = document.createElement("button");
  var botaoSalvar = document.createElement("button");

  mensagem.className = "mensagem";
  cabecalho.className = "mensagem-cabecalho";
  cabecalho.innerHTML = "FRASE ORIGINAL";
  textoOriginal.className = "mensagem-original";
  textoOriginal.innerHTML = original;

  caixaTraducao.className = "caixa-traducao";
  rotulo.className = "rotulo-traducao";
  rotulo.innerHTML = "TRADUÇÃO";
  textoTraduzido.className = "texto-traduzido";
  textoTraduzido.innerHTML = traduzida;

  acoes.className = "acoes-traducao";
  botaoOuvir.type = "button";
  botaoOuvir.innerHTML = "🔊 OUVIR";
  botaoOuvir.onclick = function () {
    ouvirTraducao(traduzida);
  };

  botaoSalvar.type = "button";
  botaoSalvar.innerHTML = "+ SALVAR";
  botaoSalvar.onclick = function () {
    salvarNoDicionario(original, traduzida);
    botaoSalvar.disabled = true;
    botaoSalvar.innerHTML = "SALVO";
  };

  acoes.appendChild(botaoOuvir);
  acoes.appendChild(botaoSalvar);
  caixaTraducao.appendChild(rotulo);
  caixaTraducao.appendChild(textoTraduzido);
  caixaTraducao.appendChild(acoes);
  mensagem.appendChild(cabecalho);
  mensagem.appendChild(textoOriginal);
  mensagem.appendChild(caixaTraducao);
  conversa.appendChild(mensagem);

  conversa.scrollTop = conversa.scrollHeight;
}

// Envia a frase digitada ou escolhida.
function enviarFrase(texto) {
  var frase = texto.replace(/^\s+|\s+$/g, "");

  if (frase == "") {
    return;
  }

  var filtro = document.getElementById("filtroSeguro");

  if (filtro.checked && temPalavraBloqueada(frase)) {
    mostrarAviso("Mensagem bloqueada: essa palavra não é permitida com o Filtro Seguro ativado.");
    return;
  }

  mostrarAviso("");
  var resultado = traduzir(frase);
  adicionarMensagem(frase, resultado);
  document.getElementById("campoMensagem").value = "";
}

// Envio pelo formulário.
document.getElementById("formularioMensagem").onsubmit = function (evento) {
  evento.preventDefault();
  enviarFrase(document.getElementById("campoMensagem").value);
};

// Liga as respostas rápidas.
var respostasRapidas = document.getElementsByClassName("botao-resposta");
var i;

for (i = 0; i < respostasRapidas.length; i++) {
  respostasRapidas[i].onclick = function () {
    enviarFrase(this.getAttribute("data-frase"));
  };
}

// Troca o estilo de vocabulário.
var botoesEstilo = document.getElementsByClassName("botao-estilo");

for (i = 0; i < botoesEstilo.length; i++) {
  botoesEstilo[i].onclick = function () {
    var todosBotoes = document.getElementsByClassName("botao-estilo");
    var j;

    for (j = 0; j < todosBotoes.length; j++) {
      todosBotoes[j].className = "botao-estilo";
    }

    this.className = "botao-estilo ativo";
    estiloAtual = parseInt(this.getAttribute("data-estilo"), 10);
  };
}

// Atualiza a direção quando o aluno troca o idioma.
document.getElementById("idioma").onchange = atualizarDirecao;

// Inverte a direção entre português e o idioma escolhido.
document.getElementById("botaoInverter").onclick = function () {
  direcaoInvertida = !direcaoInvertida;
  atualizarDirecao();

  if (direcaoInvertida) {
    document.getElementById("campoMensagem").placeholder = "Escreva em " +
      document.getElementById("idioma").options[
        document.getElementById("idioma").selectedIndex
      ].text + "...";
  } else {
    document.getElementById("campoMensagem").placeholder = "Escreva em português...";
  }
};

// Abre uma versão imprimível do relatório escolar.
document.getElementById("botaoRelatorio").onclick = function () {
  var janela = window.open("", "_blank", "width=800,height=700");

  if (janela == null) {
    alert("Permita a abertura de janelas para gerar o relatório.");
    return;
  }

  janela.document.write("<!DOCTYPE html><html lang='pt-BR'><head><meta charset='UTF-8'>");
  janela.document.write("<title>Relatório Escolar - MultiLínguas</title>");
  janela.document.write("<style>");
  janela.document.write("body{font-family:Arial,sans-serif;margin:40px;color:#111}");
  janela.document.write("h1{border-bottom:3px solid #111;padding-bottom:12px}");
  janela.document.write("table{width:100%;border-collapse:collapse;margin:24px 0}");
  janela.document.write("td,th{border:2px solid #111;padding:12px;text-align:left}");
  janela.document.write("th{background:#EAF2FF}");
  janela.document.write("</style></head><body>");
  janela.document.write("<h1>RELATÓRIO ESCOLAR — MULTILÍNGUAS</h1>");
  janela.document.write("<p>Resumo da prática de idiomas do aluno.</p>");
  janela.document.write("<table>");
  janela.document.write("<tr><th>Indicador</th><th>Resultado</th></tr>");
  janela.document.write("<tr><td>Tempo de prática</td><td>42 minutos</td></tr>");
  janela.document.write("<tr><td>Frases salvas</td><td>" + frasesSalvas + "</td></tr>");
  janela.document.write("<tr><td>Lições concluídas</td><td>6</td></tr>");
  janela.document.write("<tr><td>Idioma estudado</td><td>" +
    document.getElementById("idioma").options[
      document.getElementById("idioma").selectedIndex
    ].text + "</td></tr>");
  janela.document.write("</table>");
  janela.document.write("<p>Continue praticando para ampliar seu vocabulário e sua confiança.</p>");
  janela.document.write("</body></html>");
  janela.document.close();
  janela.focus();
  janela.print();
};

// Prepara a direção inicial.
atualizarDirecao();