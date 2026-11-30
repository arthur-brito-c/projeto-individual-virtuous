var express = require("express");
var router = express.Router();

var indicadoresController = require("../controllers/indicadoresController");


router.get("/familiaridade", function (req, res) {
    indicadoresController.participacao(req, res);
});

router.get("/desempenho", function (req, res) {
    indicadoresController.desempenho(req, res);
});

router.get("/perguntas", function (req, res) {
    indicadoresController.perguntas(req, res);
});


router.get("/pianoCompositor", function (req, res) {
    indicadoresController.pianoCompositor(req, res);
});

router.get("/publicoInstrumento", function (req, res) {
    indicadoresController.publicoInstrumento(req, res);
});

module.exports = router;
