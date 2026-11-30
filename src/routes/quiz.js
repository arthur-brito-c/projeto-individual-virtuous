var express = require("express");
var router = express.Router();

var quizController = require("../controllers/quizController");

// Recebe o resultado do quiz enviado pelo quiz.js e direciona para a função salvar do quizController.js
router.post("/salvar", function (req, res) {
    quizController.salvar(req, res);
});

module.exports = router;
