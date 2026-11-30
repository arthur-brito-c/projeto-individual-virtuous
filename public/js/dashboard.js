

function alternarMenu() {
  var menu = document.getElementById("menu_lateral");

  if (menu.style.display == "none") {
    menu.style.display = "flex";
  } else {
    menu.style.display = "none";
  }
}

// A ordem e os nomes dos níveis de familiaridade (valores iguais aos do cadastro / tabela usuario)
var ordemFamiliaridade = ["nenhum", "iniciante", "ocasional", "conhecedor"];
var nomesFamiliaridade = ["Não conheço", "Iniciante", "Às vezes", "Conheço bem"];

// Os instrumentos do cadastro (valores iguais aos da tabela usuario) e seus nomes na tela
var ordemInstrumento = ["nenhum", "piano", "violino", "violoncelo", "flauta", "harpa", "outro"];
var nomesInstrumento = ["Nenhum", "Piano", "Violino", "Violoncelo", "Flauta", "Harpa", "Outro"];

// Cores dos gráficos 
var DOURADO = "#e0b35c";
var AZUL_CLARO = "#7f9bd6";
var VERMELHO = "#c9604f";
var ROXO = "#8a6f9e";
var VERDE = "#6f9e8a";
var CINZA = "#7a7f8a";
var MARROM = "#5b4e1a";

// Função chamada quando a página termina de carregar (body onload)
function obterDados() {
  // só quem fez login vê o dashboard
  if (!sessionStorage.ID_USUARIO) {
    window.location.href = "login.html";
    return;
  }

 
  document.getElementById("nomeUsuario").textContent = sessionStorage.NOME_USUARIO;

  // se o Chart.js não carregou (sem internet), avisa e para
  if (typeof Chart == "undefined") {
    mostrarErro("Não foi possível carregar a biblioteca de gráficos. Verifique a conexão com a internet e recarregue a página.");
    return;
  }

  
  Chart.defaults.color = "#f1ead9";
  Chart.defaults.borderColor = "rgba(241, 234, 217, 0.12)";
  Chart.defaults.font.family = '"Josefin Sans", sans-serif';
  Chart.defaults.font.size = 11;

  buscar("/indicadores/familiaridade", mostrarParticipacao);
  buscar("/indicadores/perguntas", plotarPerguntas);
  buscar("/indicadores/desempenho", plotarDesempenho);
  buscar("/indicadores/pianoCompositor", plotarCompositores);
  buscar("/indicadores/publicoInstrumento", plotarPublicoInstrumento);

}

// Faz o fetch (GET) de uma rota e entrega os dados para a função indicada
function buscar(rota, funcaoQueDesenha) {
  fetch(rota)
    .then(function (resposta) {
      if (!resposta.ok) {
        throw new Error("status " + resposta.status);
      }
      return resposta.json();
    })
    .then(function (dados) {
      funcaoQueDesenha(dados);
    })
    .catch(function (erro) {
      console.log("Erro ao buscar " + rota + ": " + erro);
      mostrarErro("Não foi possível carregar alguns indicadores. Tente recarregar a página.");
    });
}

function mostrarErro(texto) {
  var aviso = document.getElementById("aviso_erro");
  aviso.innerHTML = texto;
  aviso.style.display = "block";
}


function semDados(idArea) {
  document.getElementById(idArea).innerHTML = '<p class="sem_dados">Ainda não há dados para este gráfico.</p>';
}

// Procura, nos dados, a linha de um nível de familiaridade
function acharFamiliaridade(dados, chave) {
  for (var i = 0; i < dados.length; i++) {
    if (dados[i].familiaridade == chave) {
      return dados[i];
    }
  }
  return null;
}

// Monta o texto "1 quiz" ou "3 quizzes"
function textoQuizzes(quantidade) {
  if (quantidade == 1) {
    return "1 quiz";
  }
  return quantidade + " quizzes";
}

// Cria um gráfico de barras em pé, de 0 a 100% (usado por três gráficos)
function criarGraficoPorcentagem(idCanvas, rotulos, taxas, cores) {
  var ctx = document.getElementById(idCanvas).getContext("2d");
  new Chart(ctx, {
    type: "bar",
    data: {
      labels: rotulos,
      datasets: [{ label: "Taxa de acerto (%)", data: taxas, borderRadius: 10, backgroundColor: cores, maxBarThickness: 67 }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { autoSkip: false } },
        y: {
          min: 0,
          max: 100,
          ticks: {
            stepSize: 50,
            callback: function (valor) {
              return valor + "%";
            }
          }
        }
      }
    }
  });
}

// KPIS: cadastrados e participantes
function mostrarParticipacao(dados) {
  var cadastrados = 0;
  var participantes = 0;

  // o banco devolve uma linha por cadstro
  for (var i = 0; i < dados.length; i++) {
    cadastrados += Number(dados[i].cadastrados);
    participantes += Number(dados[i].participantes);
  }

  document.getElementById("kpi_cadastrados").innerHTML = cadastrados;
  document.getElementById("kpi_participantes").innerHTML = participantes;

  if (cadastrados > 0) {
    var porcentagem = Math.round((participantes / cadastrados) * 100);
    document.getElementById("kpi_participantes_nota").innerHTML = porcentagem + "% das pessoas cadastradas";
  }
}

//Gráfico de taxa de acerto por pergunta e KPI de acerto geral 
function plotarPerguntas(dados) {
  if (dados.length == 0) {
    semDados("area_perguntas");
    return;
  }

  var rotulos = [];
  var taxas = [];
  var cores = [];
  var somaAcertos = 0;
  var somaRespostas = 0;
  var posicaoMenor = 0;

  for (var i = 0; i < dados.length; i++) {
    var numero = Number(dados[i].num_pergunta);
    var total = Number(dados[i].total);
    var acertos = Number(dados[i].acertos);
    var taxa = Math.round((acertos / total) * 100);

    // rótulo em duas linhas: "P1 · 93%" e o tema (num_pergunta 1 é a posição 0 da lista)
    rotulos.push(["P" + numero + " · " + taxa + "%"]);
    taxas.push(taxa);
    cores.push(DOURADO);

    somaAcertos += acertos;
    somaRespostas += total;

    if (taxa < taxas[posicaoMenor]) {
      posicaoMenor = i;
    }
  }

  document.getElementById("kpi_acerto").innerHTML = Math.round((somaAcertos / somaRespostas) * 100) + "%";
  document.getElementById("kpi_acerto_nota").innerHTML = somaAcertos + " acertos em " + somaRespostas + " respostas";

  // pinta de vermelho a pergunta de menor taxa e escreve o texto dela embaixo
  // (em caso de empate, fica a primeira)
  if (taxas.length > 1) {
    cores[posicaoMenor] = VERMELHO;
    var numeroMenor = Number(dados[posicaoMenor].num_pergunta);
    document.getElementById("nota_menor").innerHTML =
      "Menor acerto, P" + numeroMenor + ": " + listaConhecimento[numeroMenor - 1].pergunta;
  }

  criarGraficoPorcentagem("grafico_perguntas", rotulos, taxas, cores);
}

//Gráfico: taxa de acerto por familiaridade
function plotarDesempenho(dados) {
  if (dados.length == 0) {
    semDados("area_desempenho");
    return;
  }

  var rotulos = [];
  var taxas = [];

  for (var i = 0; i < ordemFamiliaridade.length; i++) {
    var linha = acharFamiliaridade(dados, ordemFamiliaridade[i]);

    if (linha == null) {
      // nível sem nenhum quiz: sem barra (null) e sem inventar 0%
      rotulos.push([nomesFamiliaridade[i], "-", "sem quizzes"]);
      taxas.push(null);
    } else {
      var taxa = Number(linha.taxaAcerto);
      rotulos.push([nomesFamiliaridade[i], taxa + "%", textoQuizzes(Number(linha.tentativas))]);
      taxas.push(taxa);
    }
  }

  criarGraficoPorcentagem("grafico_desempenho", rotulos, taxas, DOURADO);
}

//Gráfico: público por instrumento
function plotarPublicoInstrumento(dados) {
  if (dados.length == 0) {
    semDados("area_instrumento");
    return;
  }

  // uma cor por instrumento, na mesma ordem de ordemInstrumento
  var coresInstrumento = [CINZA, DOURADO, AZUL_CLARO, VERMELHO, ROXO, VERDE, MARROM];

  var rotulos = [];
  var quantidades = [];
  var cores = [];

  // só entram os instrumentos que têm gente cadastrada (percorre na ordem do cadastro)
  for (var i = 0; i < ordemInstrumento.length; i++) {
    for (var j = 0; j < dados.length; j++) {
      if (dados[j].instrumento == ordemInstrumento[i]) {
        var n = Number(dados[j].cadastrados);
        rotulos.push(nomesInstrumento[i] + " (" + n + ")");
        quantidades.push(n);
        cores.push(coresInstrumento[i]);
      }
    }
  }

  var ctx = document.getElementById("grafico_instrumento").getContext("2d");
  new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: rotulos,
      datasets: [{ data: quantidades, backgroundColor: cores, borderWidth: 0 }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "60%",
      plugins: { legend: { position: "right", labels: { boxWidth: 12 } } }
    }
  });
}

// Troca os valores de duas posições de um vetor
function trocar(vetor, a, b) {
  var guardado = vetor[a];
  vetor[a] = vetor[b];
  vetor[b] = guardado;
}

// ---------- Gráfico: resultados de afinidade, divididos entre pianistas e outros ----------
function plotarCompositores(dados) {
  if (dados.length == 0) {
    semDados("area_compositores");
    return;
  }

  var nomes = [];
  var piano = [];
  var outros = [];
  var totalPiano = 0;
  var totalOutros = 0;

  // o banco devolve uma linha por compositor + instrumento; aqui juntamos em "piano" e "outros"
  for (var i = 0; i < dados.length; i++) {
    var posicao = nomes.indexOf(dados[i].nome); // -1 quando o nome ainda não está no vetor

    if (posicao == -1) {
      nomes.push(dados[i].nome);
      piano.push(0);
      outros.push(0);
      posicao = nomes.length - 1;
    }

    var v = Number(dados[i].vezes);
    if (dados[i].instrumento == "piano") {
      piano[posicao] += v;
      totalPiano += v;
    } else {
      outros[posicao] += v;
      totalOutros += v;
    }
  }

  // Bubble Sort: do compositor com mais resultados para o com menos.
  // Quando troca, troca os três vetores juntos para não misturar os dados.
  for (var a = 0; a < nomes.length - 1; a++) {
    for (var b = 0; b < nomes.length - 1 - a; b++) {
      if (piano[b] + outros[b] < piano[b + 1] + outros[b + 1]) {
        trocar(nomes, b, b + 1);
        trocar(piano, b, b + 1);
        trocar(outros, b, b + 1);
      }
    }
  }

  // indicador do topo: depois de ordenar, o líder está na posição 0
  var maior = piano[0] + outros[0];
  var empatados = 0;
  var rotulos = [];

  for (var k = 0; k < nomes.length; k++) {
    var total = piano[k] + outros[k];
    if (total == maior) {
      empatados++;
    }
    // só o último nome ("Ludwig van Beethoven" vira "Beethoven") e o total
    var partes = nomes[k].split(" ");
    rotulos.push(partes[partes.length - 1] + " (" + total + ")");
  }

  var partesLider = nomes[0].split(" ");
  document.getElementById("kpi_compositor").innerHTML = partesLider[partesLider.length - 1];

  var nota = maior + " de " + (totalPiano + totalOutros) + " resultados de afinidade";
  if (empatados > 1) {
    nota = "Empate";
  }
  document.getElementById("kpi_compositor_nota").innerHTML = nota;

   
 
    var ctx = document.getElementById("grafico_compositores").getContext("2d");
  new Chart(ctx, {
    type: "bar",
    data: {
      labels: rotulos,
      datasets: [
        { label: "Toca piano (" + totalPiano + ")", data: piano, backgroundColor: DOURADO, borderRadius: 20, maxBarThickness: 35 },
        { label: "Não toca piano (" + totalOutros + ")", data: outros, backgroundColor: AZUL_CLARO, borderRadius: 20, maxBarThickness: 35 }
      ]
    },
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { labels: { boxWidth: 12 } } },
      scales: {
     
        x: { stacked: true, beginAtZero: true, ticks: { precision: 0 } },
        y: { stacked: true, grid: { display: false } }
      }
    }
  });
}