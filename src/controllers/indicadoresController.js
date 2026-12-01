var indicadoresModel = require("../models/indicadoresModel");


function participacao(req, res) {
    indicadoresModel.participacao()
        .then(
            function (resultado) {
                res.status(200).json(resultado);
            }
        ).catch(
            function (erro) {
                console.log("\nHouve um erro ao buscar o indicador de familiaridade! Erro: ", erro.sqlMessage);
                res.status(500).json(erro.sqlMessage);
            }
        );
}

function desempenho(req, res) {
    indicadoresModel.desempenho()
        .then(
            function (resultado) {
                res.status(200).json(resultado);
            }
        ).catch(
            function (erro) {
                console.log("\nHouve um erro ao buscar o indicador de desempenho! Erro: ", erro.sqlMessage);
                res.status(500).json(erro.sqlMessage);
            }
        );
}

function perguntas(req, res) {
    indicadoresModel.perguntas()
        .then(
            function (resultado) {
                res.status(200).json(resultado);
            }
        ).catch(
            function (erro) {
                console.log("\nHouve um erro ao buscar o indicador de perguntas! Erro: ", erro.sqlMessage);
                res.status(500).json(erro.sqlMessage);
            }
        );
}


function pianoCompositor(req, res) {
    indicadoresModel.pianoCompositor()
        .then(
            function (resultado) {
                res.status(200).json(resultado);
            }
        ).catch(
            function (erro) {
                console.log("\nHouve um erro ao buscar o indicador de evolução! Erro: ", erro.sqlMessage);
                res.status(500).json(erro.sqlMessage);
            }
        );
}

function publicoInstrumento(req, res) {
    indicadoresModel.publicoInstrumento()
        .then(
            function (resultado) {
                res.status(200).json(resultado);
            }
        ).catch(
            function (erro) {
                console.log("\nHouve um erro ao buscar o público por instrumento! Erro: ", erro.sqlMessage);
                res.status(500).json(erro.sqlMessage);
            }
        );
}

module.exports = {
    participacao,
    desempenho,
    perguntas,
    pianoCompositor,
    publicoInstrumento
};
