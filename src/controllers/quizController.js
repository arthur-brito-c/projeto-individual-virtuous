var quizModel = require("../models/quizModel");


var QUIZ_CONHECIMENTO = 1;
var QUIZ_AFINIDADE = 2;

function salvar(req, res) {
    // as chaves precisam ser iguais às que o quiz.js manda no body do fetch
    var idUsuario = req.body.idUsuarioServer;
    var idQuiz = req.body.idQuizServer;
    var pontuacao = req.body.pontuacaoServer;
    var idCompositor = req.body.idCompositorServer;
    var respostas = req.body.respostasServer;

    
    idUsuario = Number(idUsuario);
    idQuiz = Number(idQuiz);

    if (!Number.isInteger(idUsuario) || idUsuario <= 0) {
        res.status(400).send("O idUsuario é inválido!");
        return;
    }

    if (idQuiz == QUIZ_CONHECIMENTO) {
        // conhecimento: tem pontuação e respostas, mas não tem compositor
        if (!Array.isArray(respostas) || respostas.length == 0) {
            res.status(400).send("As respostas do quiz de conhecimento estão ausentes!");
            return;
        }

        if (pontuacao === undefined || pontuacao === null) {
            res.status(400).send("A pontuação está ausente!");
            return;
        }

        // cada resposta precisa ser true ou false, e a pontuação precisa bater com a quantidade de true
        var totalAcertos = 0;
        for (var i = 0; i < respostas.length; i++) {
            if (respostas[i] !== true && respostas[i] !== false) {
                res.status(400).send("As respostas precisam ser true ou false!");
                return;
            }
            if (respostas[i] === true) {
                totalAcertos++;
            }
        }

        pontuacao = Number(pontuacao);
        if (!Number.isInteger(pontuacao) || pontuacao != totalAcertos) {
            res.status(400).send("A pontuação não confere com as respostas!");
            return;
        }

        idCompositor = null;

    } else if (idQuiz == QUIZ_AFINIDADE) {
        // afinidade: tem compositor, mas não tem pontuação nem respostas
        idCompositor = Number(idCompositor);
        if (!Number.isInteger(idCompositor) || idCompositor <= 0) {
            res.status(400).send("O idCompositor é inválido!");
            return;
        }

        pontuacao = null;
        respostas = [];

    } else {
        res.status(400).send("O idQuiz é inválido!");
        return;
    }


    quizModel.inserirTentativa(idUsuario, idQuiz, pontuacao, idCompositor)
        .then(
            function (resultado) {
                
                var idTentativa = resultado.insertId;

                if (respostas.length > 0) {
                    return quizModel.inserirRespostas(idTentativa, respostas)
                        .then(function () {
                            res.status(201).json({ idTentativa: idTentativa });
                        });
                }

                res.status(201).json({ idTentativa: idTentativa });
            }
        ).catch(
            function (erro) {
                console.log("\nHouve um erro ao salvar o resultado do quiz! Erro: ", erro.sqlMessage);
                res.status(500).json(erro.sqlMessage);
            }
        );
}

module.exports = {
    salvar
};
