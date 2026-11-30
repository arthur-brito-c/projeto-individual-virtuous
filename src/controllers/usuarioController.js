var usuarioModel = require("../models/usuarioModel");
//  var aquarioModel = require("../models/aquarioModel");

function autenticar(req, res) {
    var email = req.body.emailServer;
    var senha = req.body.senhaServer;

    if (email == undefined) {
        res.status(400).send("Seu email está undefined!");
    } else if (senha == undefined) {
        res.status(400).send("Sua senha está indefinida!");
    } else {

        usuarioModel.autenticar(email, senha)
            .then(
                function (resultadoAutenticar) {
                    console.log(`\nResultados encontrados: ${resultadoAutenticar.length}`);
                    console.log(`Resultados: ${JSON.stringify(resultadoAutenticar[0])}`); // transforma JSON em String

                    if (resultadoAutenticar.length == 1) {
                        console.log(resultadoAutenticar[0]);

                     res.status(200).json(resultadoAutenticar[0]);


                    } else if (resultadoAutenticar.length == 0) {
                        res.status(401).send("Email e/ou senha inválido(s)");
                    } else {
                        res.status(401).send("Mais de um usuário com o mesmo login e senha!");
                    }
                }
            ).catch(
                function (erro) {
                    console.log(erro);
                    console.log("\nHouve um erro ao realizar o login! Erro: ", erro.sqlMessage);
                    res.status(500).json(erro.sqlMessage);
                }
            );
    }

}

function cadastrar(req, res) {
    // Crie uma variável que vá recuperar os valores do arquivo cadastro.html
    var nome = req.body.nomeServer;
    var email = req.body.emailServer;
    var senha = req.body.senhaServer;
    var confirmacaoSenha = req.body.confirmacaoSenhaServer;
    var instrumento = req.body.instrumentoServer;
    var familiaridade = req.body.familiaridadeServer;
    var emailComoTexto = typeof email === "string" ? email : "";
    var temArroba = emailComoTexto.includes("@");
    var temPonto = emailComoTexto.includes(".");
    var arrobaAntesDePonto = temArroba && temPonto &&
        emailComoTexto.indexOf("@") < emailComoTexto.lastIndexOf(".");
    // var fkEmpresa = req.body.idEmpresaVincularServer;

    // Faça as validações dos valores
    if (nome == undefined) {
        res.status(400).send("Seu   nome está undefined!");
    } else if (email == undefined) {
        res.status(400).send("Seu email está undefined!");
    } else if (senha == undefined) {
        res.status(400).send("Sua senha está undefined!");
    } else if (instrumento == undefined) {
        res.status(400).send("Sua opção para instrumento está undefined!");
    }  else if (senha.length < 8 ) {
        res.status(400).send("A senha precisa ter ao menos 8 caracteres.");
    } else if (senha == senha.toLowerCase()) {
        res.status(400).send("A senha precisa ter no mínimo uma letra maiúscula.");
    } else if (!senha.includes(1) && !senha.includes(2) && !senha.includes(3) && !senha.includes(4) && !senha.includes(5) && !senha.includes(6) && !senha.includes(7) && !senha.includes(8) && !senha.includes(9) && !senha.includes(0)) {
        res.status(400).send("A senha precisa ter no mínimo um caractere numérico.");
    } else if (senha != confirmacaoSenha) {
        res.status(400).send("As senhas precisam coincidir.");
    }  else if (!temArroba || !temPonto) {
        res.status(400).send("O e-mail deve conter '@' e '.'");
    } else if (!arrobaAntesDePonto) {
        res.status(400).send("O e-mail deve conter '@' antes de '.'");
    }  else {

        // Passe os valores como parâmetro e vá para o arquivo usuarioModel.js
        usuarioModel.cadastrar(nome, email, senha, instrumento, familiaridade)
            .then(
                function (resultado) {
                    res.json(resultado);
                }
            ).catch(
                function (erro) {
                    console.log(
                        "\nHouve um erro ao realizar o cadastro! Erro: ",
                        erro.sqlMessage
                    );
                    res.status(400).json(erro.sqlMessage);
                    
                    
                }
            );
    }
}

module.exports = {
    autenticar,
    cadastrar
}