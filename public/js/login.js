
function entrar() {
    // aguardar();

    var emailVar = ipt_email.value.trim().toLowerCase();
    var senhaVar = ipt_senha.value.trim();

    if (emailVar == "" || senhaVar == "") {
        cardErro.style.display = "block";
        mensagemErro.textContent = "Campos em branco! Por favor, preencha!";

        return false;
    }
    // else {
    // setInterval(sumirMensagem, 5000)
    // }

    // console.log("FORM LOGIN: ", emailVar);
    // console.log("FORM SENHA: ", senhaVar);

    fetch("/usuarios/autenticar", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            emailServer: emailVar,
            senhaServer: senhaVar
        })
    }).then(function (resposta) {
        console.log("ESTOU NO THEN DO entrar()!")

        if (resposta.ok) {
            console.log(resposta);

            resposta.json().then(json => {
                console.log(json);
                console.log(JSON.stringify(json));
                sessionStorage.EMAIL_USUARIO = json.email;
                sessionStorage.NOME_USUARIO = json.nome;
                sessionStorage.ID_USUARIO = json.id;
                // sessionStorage.AQUARIOS = JSON.stringify(json.aquarios)
                aguardar();

                setTimeout(function () {

                    cardErro.style.display = "none"
                    window.location = "./quiz.html";
                }, 1500); 

            });

        } else {


            console.log("Houve um erro ao tentar realizar o login!");
            return resposta.text().then(function (mensagem) {
                mensagemErro.textContent = mensagem || "Não foi possível realizar o login.";
                cardErro.style.display = "block";
                console.error(
                    `Falha no cadastro (HTTP ${resposta.status} ${resposta.statusText}):`,
                    mensagemErro.textContent
                );
            });
        }
    })
        .catch(function (erro) {
            console.error("Erro de rede ou processamento durante o cadastro:", erro);
            mensagemErro.textContent = "Não foi possível conectar ao servidor. Tente novamente.";
            cardErro.style.display = "block";
        });
    return false;
}

// function sumirMensagem() {
//     card_erro.style.display = "none"
// }

