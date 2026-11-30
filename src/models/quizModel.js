var database = require("../database/config");


function inserirTentativa(idUsuario, idQuiz, pontuacao, idCompositor) {
    var instrucaoSql = `
        INSERT INTO tentativa (fk_usuario, fk_quiz, pontuacao, fk_compositor)
        VALUES (?, ?, ?, ?);
    `;
    return database.executar(instrucaoSql, [idUsuario, idQuiz, pontuacao, idCompositor]);
}

function inserirRespostas(idTentativa, respostas) {
    var linhas = "";

    for (var i = 0; i < respostas.length; i++) {
        var acertou = 0;
        if (respostas[i] === true) {
            acertou = 1;
        }

        if (i > 0) {
            linhas += ", ";
        }
        linhas += `(${idTentativa}, ${i + 1}, ${acertou})`;
    }

    var instrucaoSql = `
        INSERT INTO resposta (?, ?, ?) VALUES ${linhas};
    `;
    return database.executar(instrucaoSql, [fk_tentativa, num_pergunta, acertou]);
}

module.exports = {
    inserirTentativa,
    inserirRespostas
};
