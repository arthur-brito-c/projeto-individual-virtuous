

// Só quem fez login pode ver esta página
validarSessao();

// variáveis globais
let listaDeQuestoes = []        // perguntas do quiz escolhido
let tipoAtual = ""              // "afinidade" ou "conhecimento"
let numeroDaQuestaoAtual = 0
let pontuacaoFinal = 0
let certas = 0
let erradas = 0
let quantidadeDeQuestoes = 0
let respostas = []              // conhecimento: true/false de cada pergunta
let pontos = {}                 // afinidade: pontos de cada compositor

// ids da tabela quiz e da tabela compositor (iguais aos INSERTs do script-tabelas.sql)
const ID_QUIZ_CONHECIMENTO = 1
const ID_QUIZ_AFINIDADE = 2
const idsCompositores = { beethoven: 1, chopin: 2, mozart: 3, vivaldi: 4, liszt: 5, rachmaninoff: 6 }

function onloadEsconder() {
    document.getElementById('pontuacao').style.display = "none"
    document.getElementById('jogo').style.display = "none"
}

function iniciarQuiz(tipo) {
    tipoAtual = tipo
    numeroDaQuestaoAtual = 0
    pontuacaoFinal = 0
    certas = 0
    erradas = 0
    respostas = []

    
    pontos = { beethoven: 0, chopin: 0, mozart: 0, vivaldi: 0, liszt: 0, rachmaninoff: 0 }

    if (tipo == "afinidade") {
        listaDeQuestoes = listaAfinidade
    } else {
        listaDeQuestoes = listaConhecimento
    }
    quantidadeDeQuestoes = listaDeQuestoes.length

    // esconde o resto da página: menu, cabeçalho, escolha dos quizzes e rodapé
    document.getElementById('menuTopo').style.display = "none"
    document.getElementById('cabecalhoPagina').style.display = "none"
    document.getElementById('areaEscolha').style.display = "none"
    document.getElementById('rodapePagina').style.display = "none"

    // mostra só o jogo
    document.getElementById('pontuacaoEJogo').style.display = "block"
    document.getElementById('jogo').style.display = "flex"
    document.getElementById('pontuacaoFinalJogo').style.display = "none"

    // o placar de acertos e erros só faz sentido no quiz de conhecimento
    if (tipo == "conhecimento") {
        document.getElementById('pontuacao').style.display = "flex"
        document.getElementById('pontuacaoDuranteJogo').style.display = "flex"
    } else {
        document.getElementById('pontuacao').style.display = "none"
        document.getElementById('pontuacaoDuranteJogo').style.display = "none"
    }

    document.getElementById('spanCertas').innerHTML = 0
    document.getElementById('spanErradas').innerHTML = 0
    document.getElementById('qtdQuestoes').innerHTML = quantidadeDeQuestoes

    preencherHTMLcomQuestaoAtual(0)

    btnSubmeter.disabled = false
    btnProx.disabled = true
    btnTentarNovamente.disabled = true

    window.scrollTo(0, 0)
}

function preencherHTMLcomQuestaoAtual(index) {
    habilitarAlternativas(true)
    const questaoAtual = listaDeQuestoes[index]
    numeroDaQuestaoAtual = index
    document.getElementById("spanNumeroDaQuestaoAtual").innerHTML = Number(index) + 1 // ajustando porque o index começa em 0
    document.getElementById("spanQuestaoExibida").innerHTML = questaoAtual.pergunta
    document.getElementById("labelOpcaoUm").innerHTML = questaoAtual.alternativaA
    document.getElementById("labelOpcaoDois").innerHTML = questaoAtual.alternativaB
    document.getElementById("labelOpcaoTres").innerHTML = questaoAtual.alternativaC
    document.getElementById("labelOpcaoQuatro").innerHTML = questaoAtual.alternativaD
    document.getElementById("labelOpcaoCinco").innerHTML = questaoAtual.alternativaE

    // some a explicação da pergunta anterior
    document.getElementById("feedback").style.display = "none"

    // na última questão o botão passa a dizer "Ver resultado"
    if (index == quantidadeDeQuestoes - 1) {
        btnProx.innerHTML = "Ver resultado"
    } else {
        btnProx.innerHTML = "Avançar para próxima questão"
    }
}

function submeter() {
    const options = document.getElementsByName("option") // recupera alternativas no html

    let hasChecked = false
    for (let i = 0; i < options.length; i++) {
        if (options[i].checked) {
            hasChecked = true
            break
        }
    }

    if (!hasChecked) {
        alert("Não há alternativas escolhidas. Escolha uma opção.")
    } else {
        btnSubmeter.disabled = true
        btnProx.disabled = false

        habilitarAlternativas(false)

        checarResposta()
    }
}

function habilitarAlternativas(trueOrFalse) {
    let opcaoEscolhida = trueOrFalse ? false : true

    primeiraOpcao.disabled = opcaoEscolhida
    segundaOpcao.disabled = opcaoEscolhida
    terceiraOpcao.disabled = opcaoEscolhida
    quartaOpcao.disabled = opcaoEscolhida
    quintaOpcao.disabled = opcaoEscolhida
}

function avancar() {
    btnProx.disabled = true
    btnSubmeter.disabled = false

    desmarcarRadioButtons()


    if (numeroDaQuestaoAtual < quantidadeDeQuestoes) {
        preencherHTMLcomQuestaoAtual(numeroDaQuestaoAtual)
    } else {
        finalizarJogo()
    }
    limparCoresBackgroundOpcoes()
}

function tentarNovamente() {
    // atualiza a página e volta para a escolha dos quizzes. O login continua
    window.location.reload()
}

function checarResposta() {
    const questaoAtual = listaDeQuestoes[numeroDaQuestaoAtual] 
    const options = document.getElementsByName("option") // recupera alternativas no html

    // afinidade: não existe resposta certa. A alternativa escolhida dá um ponto ao compositor ligado a ela.
    if (tipoAtual == "afinidade") {
        options.forEach((option) => {
            if (option.checked) {
                const letra = option.value.replace("alternativa", "")
                const compositor = questaoAtual["compositor" + letra] 
                pontos[compositor]++
                numeroDaQuestaoAtual++
            }
        })
        return
    }

    // conhecimento: confere se a alternativa marcada é a correta
    const respostaQuestaoAtual = questaoAtual.alternativaCorreta // qual é a resposta correta da questão atual

    let alternativaCorreta = null // variável para armazenar a alternativa correta

    options.forEach((option) => {
        if (option.value === respostaQuestaoAtual) {
            alternativaCorreta = option.labels[0].id
        }
    })

    // verifica se resposta assinalada é correta
    options.forEach((option) => {
        if (option.checked === true && option.value === respostaQuestaoAtual) {
            document.getElementById(alternativaCorreta).classList.add("text-success-with-bg")
            pontuacaoFinal++
            certas++
            respostas.push(true)
            document.getElementById("spanCertas").innerHTML = certas
            document.getElementById("feedback").innerHTML = "<strong>Correto!</strong> " + questaoAtual.explicacao
            numeroDaQuestaoAtual++
        } else if (option.checked && option.value !== respostaQuestaoAtual) {
            const wrongLabelId = option.labels[0].id

            document.getElementById(wrongLabelId).classList.add("text-danger-with-bg")
            document.getElementById(alternativaCorreta).classList.add("text-success-with-bg")
            erradas++
            respostas.push(false)
            document.getElementById("spanErradas").innerHTML = erradas
            document.getElementById("feedback").innerHTML = "<strong>Não foi dessa vez.</strong> " + questaoAtual.explicacao
            numeroDaQuestaoAtual++
        }
    })

    document.getElementById("feedback").style.display = "block"
}

function limparCoresBackgroundOpcoes() {
    const options = document.getElementsByName("option")
    options.forEach((option) => {
        document.getElementById(option.labels[0].id).classList.remove("text-danger-with-bg")
        document.getElementById(option.labels[0].id).classList.remove("text-success-with-bg")
    })
}

function desmarcarRadioButtons() {
    const options = document.getElementsByName("option")
    for (let i = 0; i < options.length; i++) {
        options[i].checked = false
    }
}

function finalizarJogo() {
    let textoParaMensagemFinal = ""
    let classComCoresParaMensagemFinal = ""

    document.getElementById('msgFinal').className = "" // limpa a cor de um resultado anterior

    if (tipoAtual == "afinidade") {
        // descobre quem fez mais pontos (em caso de empate, vence o que vem primeiro na lista)
        let vencedor = ""
        let maior = 0

       const nomes = ["beethoven", "chopin", "mozart", "vivaldi", "liszt", "rachmaninoff"]

for (let i = 0; i < nomes.length; i++) {
    const compositor = nomes[i]

    if (pontos[compositor] > maior) {
        maior = pontos[compositor]
        vencedor = compositor
    }
}


        const dados = compositoresResultado[vencedor]

        textoParaMensagemFinal = '<div class="cartao_resultado">' +
    '<div class="cartao_retrato">' +
      '<img class="retrato_img" src="' + dados.imagem + '" alt="Retrato de ' + dados.nome + '">' +
      '<div class="estrelas" aria-label="5 de 5 estrelas">★★★★★</div>' +
    '</div>' +
    '<div class="cartao_obra">' +
      '<span class="rotulo_cartao">Seu compositor</span>' +
      '<h3>' + dados.nome + '</h3>' +
      '<p>' + dados.texto + '</p>' +
      '<span class="rotulo_cartao">Para começar a ouvir:</span>' +
      '<strong class="titulo_obra">' + dados.obra + '</strong>' +
    '</div>' +
  '</div>'

        document.getElementById('pontuacaoFinal').style.display = "none" // afinidade não tem pontuação final

      
        enviarParaBanco(ID_QUIZ_AFINIDADE, null, idsCompositores[vencedor], [])
    } else {
        const porcentagemFinalDeAcertos = pontuacaoFinal / quantidadeDeQuestoes

        if (porcentagemFinalDeAcertos <= 0.3) {
            textoParaMensagemFinal = "Ótimo ponto de partida. Explore as páginas de Descobrir para aprender mais."
            classComCoresParaMensagemFinal = "text-danger-with-bg"
        }
        else if (porcentagemFinalDeAcertos > 0.3 && porcentagemFinalDeAcertos < 0.9) {
            textoParaMensagemFinal = "Bom resultado! Ainda há muito para descobrir."
            classComCoresParaMensagemFinal = "text-warning-with-bg"
        }
        else if (porcentagemFinalDeAcertos >= 0.9) {
            textoParaMensagemFinal = "Resultado excelente! Você conhece bem o universo da música erudita."
            classComCoresParaMensagemFinal = "text-success-with-bg"
        }

        textoParaMensagemFinal += "<br> Você acertou " + Math.round((porcentagemFinalDeAcertos) * 100) + "% das questões."

        document.getElementById('pontuacaoFinal').style.display = ""
        document.getElementById('spanPontuacaoFinal').innerHTML = pontuacaoFinal + " de " + quantidadeDeQuestoes

     
        enviarParaBanco(ID_QUIZ_CONHECIMENTO, pontuacaoFinal, null, respostas)
    }

    document.getElementById('msgFinal').innerHTML = textoParaMensagemFinal
    if (classComCoresParaMensagemFinal != "") {
        document.getElementById('msgFinal').classList.add(classComCoresParaMensagemFinal)
    }

    // mostra o quadro do resultado e deixa o jogo mais "apagado"
    document.getElementById('pontuacao').style.display = "flex"
    document.getElementById('pontuacaoFinalJogo').style.display = "flex"
    document.getElementById('jogo').classList.add("text-new-gray")

    btnProx.disabled = true
    btnSubmeter.disabled = true
    btnTentarNovamente.disabled = false

    window.scrollTo(0, 0)
}

function enviarParaBanco(idQuiz, pontuacao, idCompositor, listaRespostas) {
    fetch("/quiz/salvar", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            idUsuarioServer: sessionStorage.ID_USUARIO,
            idQuizServer: idQuiz,
            pontuacaoServer: pontuacao,
            idCompositorServer: idCompositor,
            respostasServer: listaRespostas
        })
    }).then(function (resposta) {
        if (!resposta.ok) {
            console.log("Não foi possível salvar o resultado no banco. Status: " + resposta.status)
        }
    }).catch(function (erro) {
        console.log("Erro ao enviar o resultado para a API: " + erro)
    })
}