

/* Botões que mudam conforme o login*/

if (sessionStorage.ID_USUARIO != undefined) {
  link_entrar.href = "quiz.html";
  link_entrar.innerHTML = "Minha área &rarr;";
  botao_quiz.href = "quiz.html";
}
