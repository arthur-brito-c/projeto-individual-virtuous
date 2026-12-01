// sessão
function validarSessao() {
    var email = sessionStorage.EMAIL_USUARIO;
    var nome = sessionStorage.NOME_USUARIO;
    var id = sessionStorage.ID_USUARIO;


    if (email != null && nome != null && id != null) {
        nomeUsuario.textContent = nome;
    } else {
        window.location = "../login.html";
    }
}

function logout() {
    sessionStorage.clear();
    window.location.href = "/login.html";
}

function aguardar() {
    var divAguardar = document.getElementById("div_aguardar");
    divAguardar.style.display = "flex";
}



