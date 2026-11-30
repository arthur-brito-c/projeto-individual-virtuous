var database = require("../database/config");



function participacao() {
    var instrucaoSql = `
        SELECT 
               COUNT(DISTINCT u.id) AS cadastrados,
               COUNT(DISTINCT t.fk_usuario) AS participantes
        FROM usuario u
        LEFT JOIN tentativa t ON t.fk_usuario = u.id
            ;
    `;
    return database.executar(instrucaoSql);
}

// Gráfico 2: taxa de acerto (%) no quiz de conhecimento, por nível de familiaridade.
// Cada linha da tabela resposta vale 1 (acertou) ou 0 (errou); a média disso x 100 é a porcentagem de acertos.
function desempenho() {
    var instrucaoSql = `
        SELECT u.familiaridade,
               ROUND(AVG(r.acertou) * 100) AS taxaAcerto,
               COUNT(DISTINCT t.id) AS tentativas
        FROM resposta r
        JOIN tentativa t ON r.fk_tentativa = t.id
        JOIN usuario u ON t.fk_usuario = u.id
        GROUP BY u.familiaridade;
    `;
    return database.executar(instrucaoSql);
}

// Gráfico 3: para cada pergunta do quiz de conhecimento, quantas vezes foi respondida e quantas vezes foi acertada.
// num_pergunta é a posição da pergunta na listaConhecimento (dados_quiz.js).
function perguntas() {
    var instrucaoSql = `
        SELECT num_pergunta,
               COUNT(*) AS total,
               SUM(acertou) AS acertos
        FROM resposta
        GROUP BY num_pergunta
        ORDER BY num_pergunta;
    `;
    return database.executar(instrucaoSql);
}


// Gráfico 4: quantas vezes cada compositor foi resultado do quiz de afinidade, separado pelo instrumento de quem fez.
// Devolve uma linha por compositor + instrumento; o dashboard.js junta "piano" x "outros".
function pianoCompositor() {
    var instrucaoSql = `
        SELECT c.nome,
               u.instrumento,
               COUNT(*) AS vezes
        FROM tentativa t
        JOIN compositor c ON t.fk_compositor = c.id
        JOIN usuario u ON t.fk_usuario = u.id
        GROUP BY c.id, c.nome, u.instrumento
        ORDER BY c.id;
    `;
    return database.executar(instrucaoSql);
}

// Gráfico 5: quantas pessoas cadastradas tocam cada instrumento (público da plataforma).

function publicoInstrumento() {
    var instrucaoSql = `
        SELECT instrumento,
               COUNT(*) AS cadastrados
        FROM usuario
        GROUP BY instrumento;
    `;
    return database.executar(instrucaoSql);
}

module.exports = {
    participacao,
    desempenho,
    perguntas,
    pianoCompositor,
    publicoInstrumento
};
