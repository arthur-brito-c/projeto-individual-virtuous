

function cadastrar() {
  // aguardar();
  var cardErro = document.getElementById("cardErro");
  var mensagemErro = document.getElementById("mensagemErro");

  //Recupere o valor da nova input pelo nome do id
  // Agora vá para o método fetch logo abaixo
  var nomeVar = ipt_nome.value.trim();
  var emailVar = ipt_email.value.trim().toLowerCase();
  var senhaVar = ipt_senha.value.trim();
  var confirmacaoSenhaVar = ipt_confirmacao_senha.value.trim();
  var instrumentoVar = slct_instrumento.value;
  var familiaridadeVar = slct_familiaridade.value;

  // var codigoVar = codigo_input.value;
  // var idEmpresaVincular

  // Verificando se há algum campo em branco
  if (
    nomeVar == "" ||
    emailVar == "" ||
    senhaVar == "" ||
    confirmacaoSenhaVar == "" ||
    instrumentoVar == "" ||
    familiaridadeVar == ""
    //   codigoVar == ""
  ) {
    cardErro.style.display = "block";
    mensagemErro.textContent = "Campos em branco! Por favor, preencha!";


    return false ;

  } else{
    cardErro.style.display = "none";
  }

  // Verificando se o código de ativação é de alguma empresa cadastrada
  // for (let i = 0; i < listaEmpresasCadastradas.length; i++) {
  //   if (listaEmpresasCadastradas[i].codigo_ativacao == codigoVar) {
  //     idEmpresaVincular = listaEmpresasCadastradas[i].id
  //     console.log("Código de ativação válido.");
  //     break;
  //   } else {
  //     cardErro.style.display = "block";
  //     mensagem_erro.innerHTML = "(Mensagem de erro para código inválido)";
  //     finalizarAguardar();
  //   }
  // }

  // Enviando o valor da nova input
  fetch("/usuarios/cadastrar", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      // crie um atributo que recebe o valor recuperado aqui
      // Agora vá para o arquivo routes/usuario.js
      nomeServer: nomeVar,
      emailServer: emailVar,
      senhaServer: senhaVar,
      confirmacaoSenhaServer: confirmacaoSenhaVar,
      instrumentoServer: instrumentoVar,
      familiaridadeServer: familiaridadeVar
      // idEmpresaVincularServer: idEmpresaVincular
    }),
  })
    .then(function (resposta) {
      console.log("resposta: ", resposta);

      if (resposta.ok) {

        aguardar();

        setTimeout(function () {
          cardErro.style.display = "none";
          window.location = "./login.html";
        }, 1500);




      } else {


        console.log("Houve um erro ao tentar realizar o cadastro!");
         return resposta.text().then(function (erro) {
          mensagemErro.textContent = erro || "Não foi possível realizar o cadastro.";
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
      console.log(erro) 
    });

  return false;
}

// Listando empresas cadastradas 
// function listar() {
//   fetch("/empresas/listar", {
//     method: "GET",
//   })
//     .then(function (resposta) {
//       resposta.json().then((empresas) => {
//         empresas.forEach((empresa) => {
//           listaEmpresasCadastradas.push(empresa);

//           console.log("listaEmpresasCadastradas")
//           console.log(listaEmpresasCadastradas[0].codigo_ativacao)
//         });
//       });
//     })
//     .catch(function (resposta) {
//       console.log(`#ERRO: ${resposta}`);
//     });
// }

// function sumirMensagem() {
//   cardErro.style.display = "none";
// }

function validar_email() {
  let email = ipt_email.value;
  let posArroba = email.indexOf('@')
  let posDot = email.lastIndexOf('.')

  if (posArroba < posDot && email.includes('@')) {
    regra_arrobaPonto.style.color = "green";
    regra_arrobaPonto.textContent = "✓ @ antes de '.'";
  } else {
    regra_arrobaPonto.style.color = "red";
    regra_arrobaPonto.textContent = "✖ @ antes de '.'";
  }

  if (email.includes('@')) {
    regra_arroba.style.color = "green";
    regra_arroba.textContent = "✓ um caractere @";
  } else {
    regra_arroba.style.color = "red";
    regra_arroba.textContent = "✖ um caractere @";

  }
  if (email.includes('.')) {
    regra_ponto.style.color = "green";
    regra_ponto.textContent = "✓ sufixo '.'";
  } else {
    regra_ponto.style.color = "red";
    regra_ponto.textContent = "✖ sufixo '.'";

  }

}

function validar_senha() {
  let senha = ipt_senha.value;

  if (senha.length >= 8) {
    regra_tamanho.style.color = "green";
    regra_tamanho.textContent = "✓ 8 ou mais caracteres";
  } else {
    regra_tamanho.style.color = "red";
    regra_tamanho.textContent = "✖ 8 ou mais caracteres";
  }

  if (senha != senha.toLowerCase()) {
    regra_maiuscula.style.color = "green";
    regra_maiuscula.textContent = "✓ Uma letra maiúscula";
  } else {
    regra_maiuscula.style.color = "red";
    regra_maiuscula.textContent = "✖ Uma letra maiúscula";
  }

  if (
    senha.includes("0") || senha.includes("1") || senha.includes("2") || senha.includes("3") || senha.includes("4") || senha.includes("5") || senha.includes("6") || senha.includes("7") || senha.includes("8") || senha.includes("9")
  ) {
    regra_numero.style.color = "green";
    regra_numero.textContent = "✓ Um número";
  } else {
    regra_numero.style.color = "red";
    regra_numero.textContent = "✖ Um número";
  }
}






