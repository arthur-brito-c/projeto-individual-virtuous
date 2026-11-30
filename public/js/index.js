/* =====================================================
   index.js - JavaScript só da Home (versão simplificada)
   ===================================================== */

/* ---------- Botões que mudam conforme o login ---------- */

// O login guarda o id da pessoa em sessionStorage.ID_USUARIO.
// Com login: "Entrar" vira "Minha área" e o quiz abre direto.
// Sem login: o quiz leva para o cadastro.
if (sessionStorage.ID_USUARIO != undefined) {
  link_entrar.href = "quiz.html";
  link_entrar.innerHTML = "Minha área &rarr;";
  botao_quiz.href = "quiz.html";
}


/* ---------- Teclado de piano (rodapé) ---------- */

// Distância em semitons de cada tecla branca até o Dó
let semitons_brancas = [0, 2, 4, 5, 7, 9, 11];
let nomes_notas = ["Dó", "Ré", "Mi", "Fá", "Sol", "Lá", "Si"];
// Depois de quais teclas brancas existe uma tecla preta
let tem_preta = [true, true, false, true, true, true, false];

let contexto_audio = null; // criado só no primeiro clique (exigência dos navegadores)

// Lá 440 Hz é a nota 69; cada semitom multiplica a frequência por 2^(1/12)
function frequencia(nota_midi) {
  return 440 * Math.pow(2, (nota_midi - 69) / 12);
}

function tocar_nota(nota_midi) {
  if (contexto_audio == null) {
    contexto_audio = new AudioContext();
  }

  let oscilador = contexto_audio.createOscillator();
  let volume = contexto_audio.createGain();
  let agora = contexto_audio.currentTime;

  oscilador.type = "triangle";
  oscilador.frequency.value = frequencia(nota_midi);

  // o som sobe rápido e some devagar, como uma corda de piano
  volume.gain.setValueAtTime(0.0001, agora);
  volume.gain.exponentialRampToValueAtTime(0.35, agora + 0.02);
  volume.gain.exponentialRampToValueAtTime(0.0001, agora + 1.6);

  oscilador.connect(volume);
  volume.connect(contexto_audio.destination);
  oscilador.start(agora);
  oscilador.stop(agora + 1.7);
}

function apertar_tecla(evento) {
  evento.stopPropagation(); // a preta não aperta a branca junto
  let tecla = evento.currentTarget;
  tocar_nota(Number(tecla.getAttribute("data-nota")));

  tecla.classList.add("apertada");
  setTimeout(function () {
    tecla.classList.remove("apertada");
  }, 200);
}

// Monta 3 oitavas (2 no celular): teclas brancas e, dentro delas, as pretas
let oitavas = window.innerWidth < 700 ? 2 : 3;

for (let o = 0; o < oitavas; o++) {
  for (let t = 0; t < 7; t++) {
    let nota = 60 + o * 12 + semitons_brancas[t];

    let branca = document.createElement("button");
    branca.className = "tecla_branca";
    branca.setAttribute("data-nota", nota);
    branca.setAttribute("aria-label", nomes_notas[t]);
    branca.addEventListener("pointerdown", apertar_tecla);

    if (tem_preta[t]) {
      let preta = document.createElement("span");
      preta.className = "tecla_preta";
      preta.setAttribute("data-nota", nota + 1);
      preta.addEventListener("pointerdown", apertar_tecla);
      branca.appendChild(preta);
    }

    teclado.appendChild(branca);
  }
}
