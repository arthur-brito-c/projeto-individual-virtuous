
const listaAfinidade = [
    {
    pergunta: "Em uma música, o que mais chama sua atenção?",
    alternativaA: "Uma mudança divertida, que você não esperava",
    alternativaB: "O ritmo, que dá vontade de se mexer",
    alternativaC: "Quando ela vai ficando cada vez mais forte",
    alternativaD: "A emoção forte que ela faz você sentir",
    alternativaE: "Um momento que parece muito difícil de tocar ou cantar",
    compositorA: "mozart",
    compositorB: "vivaldi",
    compositorC: "beethoven",
    compositorD: "rachmaninoff",
    compositorE: "liszt"
  },
  {
    pergunta: "Em um filme ou série, que tipo de cena mais prende você?",
    alternativaA: "Um reencontro emocionante depois de muito tempo",
    alternativaB: "Um feito arriscado que deixa todos de boca aberta",
    alternativaC: "Uma sequência cheia de ação, em que tudo acontece rápido",
    alternativaD: "Uma situação engraçada, com uma saída inesperada",
    alternativaE: "A virada de alguém que estava perdendo e não desistiu",
    compositorA: "rachmaninoff",
    compositorB: "liszt",
    compositorC: "vivaldi",
    compositorD: "mozart",
    compositorE: "beethoven"
  },
  {
    pergunta: "A qual apresentação musical você iria com mais vontade?",
    alternativaA: "Uma tão emocionante que deixa o público arrepiado",
    alternativaB: "Uma em um lugar pequeno e tranquilo, perto de quem está tocando",
    alternativaC: "Uma animada, com ritmo do começo ao fim",
    alternativaD: "Um grande espetáculo, com um artista que impressiona no palco",
    alternativaE: "Uma que começa tensa e vai crescendo até um final poderoso",
    compositorA: "rachmaninoff",
    compositorB: "chopin",
    compositorC: "vivaldi",
    compositorD: "liszt",
    compositorE: "beethoven"
  },
  {
    pergunta: "Para qual passeio você iria com mais vontade?",
    alternativaA: "Um café tranquilo, para conversar com alguém próximo",
    alternativaB: "Uma visita a um lugar que traz lembranças marcantes",
    alternativaC: "Uma competição decidida na raça, até o último instante",
    alternativaD: "Uma aventura radical, como descer uma tirolesa gigante",
    alternativaE: "Uma feira ou festa de rua, com movimento por todo lado",
    compositorA: "chopin",
    compositorB: "rachmaninoff",
    compositorC: "beethoven",
    compositorD: "liszt",
    compositorE: "vivaldi"
  },
  {
    pergunta: "Depois de um dia especial, o que mais fica na sua memória?",
    alternativaA: "A sensação de ter conseguido algo que deu trabalho",
    alternativaB: "O momento em que você fez algo que surpreendeu todo mundo",
    alternativaC: "A emoção forte que você sentiu e a saudade que ficou",
    alternativaD: "As risadas e as situações divertidas",
    alternativaE: "Um pequeno gesto de carinho que talvez só você tenha notado",
    compositorA: "beethoven",
    compositorB: "liszt",
    compositorC: "rachmaninoff",
    compositorD: "mozart",
    compositorE: "chopin"
  },
  {
    pergunta: "Se um momento importante da sua vida tivesse uma trilha sonora, como ela seria?",
    alternativaA: "Determinada, como quem supera um grande obstáculo",
    alternativaB: "Animada, como o começo de uma viagem",
    alternativaC: "Impressionante, como uma entrada que ninguém esquece",
    alternativaD: "Suave, como uma conversa em voz baixa",
    alternativaE: "Alegre, como uma comemoração entre amigos",
    compositorA: "beethoven",
    compositorB: "vivaldi",
    compositorC: "liszt",
    compositorD: "chopin",
    compositorE: "mozart"
  },
  {
    pergunta: "Uma música começa a tocar. Quando é mais provável que você queira ouvir até o fim?",
    alternativaA: "Quando faz você imaginar lugares ou cenas",
    alternativaB: "Quando começa de um jeito e vai ficando cada vez mais forte",
    alternativaC: "Quando é leve, gostosa de ouvir e melhora o seu humor",
    alternativaD: "Quando mexe com você e traz sentimentos fortes",
    alternativaE: "Quando é calma e combina com um momento só seu",
    compositorA: "vivaldi",
    compositorB: "beethoven",
    compositorC: "mozart",
    compositorD: "rachmaninoff",
    compositorE: "chopin"
  },
  {
    pergunta: "Qual destes momentos você mais gostaria de viver?",
    alternativaA: "Uma viagem animada, com algo novo a cada parada",
    alternativaB: "Uma comemoração descontraída, com boas conversas e risadas",
    alternativaC: "Reviver por um instante uma época de que sente saudade",
    alternativaD: "Uma noite tranquila com alguém em quem você confia",
    alternativaE: "Uma ocasião em que você brilha diante de muitas pessoas",
    compositorA: "vivaldi",
    compositorB: "mozart",
    compositorC: "rachmaninoff",
    compositorD: "chopin",
    compositorE: "liszt"
  },
  {
    pergunta: "Qual destas cenas você mais gostaria de ouvir em forma de música?",
    alternativaA: "Uma grande tempestade, com raios cortando o céu",
    alternativaB: "Uma estrada ao entardecer, que lembra alguém distante",
    alternativaC: "Um quarto silencioso enquanto chove lá fora",
    alternativaD: "Um dia de vento, com tudo em movimento antes da chuva",
    alternativaE: "Um jardim iluminado, com uma festa acontecendo",
    compositorA: "liszt",
    compositorB: "rachmaninoff",
    compositorC: "chopin",
    compositorD: "vivaldi",
    compositorE: "mozart"
  },
  {
    pergunta: "Você precisa apresentar algo para um grupo. Como gostaria de se sair?",
    alternativaA: "Fazendo algo ousado, que ninguém esperava",
    alternativaB: "Fazendo cada pessoa sentir que a conversa é com ela",
    alternativaC: "Deixando o clima leve e arrancando risadas",
    alternativaD: "Mantendo a firmeza, mesmo se algo der errado",
    alternativaE: "Emocionando as pessoas com o que tem a dizer",
    compositorA: "liszt",
    compositorB: "chopin",
    compositorC: "mozart",
    compositorD: "beethoven",
    compositorE: "rachmaninoff"
  },
  {
    pergunta: "Em um trabalho em grupo, como você mais gostaria de contribuir?",
    alternativaA: "Achando uma saída esperta que simplifica tudo",
    alternativaB: "Insistindo na solução quando o problema complica",
    alternativaC: "Cuidando dos detalhes que fazem diferença",
    alternativaD: "Trazendo energia e fazendo o projeto andar",
    alternativaE: "Fazendo o resultado tocar as pessoas",
    compositorA: "mozart",
    compositorB: "beethoven",
    compositorC: "chopin",
    compositorD: "vivaldi",
    compositorE: "rachmaninoff"
  },
  {
    pergunta: "Se a sua história virasse uma música, como ela terminaria?",
    alternativaA: "Baixinho e com calma, até chegar ao silêncio",
    alternativaB: "Com uma brincadeira que ninguém esperava",
    alternativaC: "De forma impressionante, pedindo aplausos de pé",
    alternativaD: "Com um som de vitória depois de muita luta",
    alternativaE: "Animada, como o começo de uma nova aventura",
    compositorA: "chopin",
    compositorB: "mozart",
    compositorC: "liszt",
    compositorD: "beethoven",
    compositorE: "vivaldi"
  }
];

// Texto do resultado de cada compositor
const compositoresResultado = {
  beethoven: {
    nome: "Ludwig van Beethoven",
    texto: "Suas escolhas se aproximam da determinação. Você se atrai por desafios, histórias de superação e momentos que ganham força aos poucos. Para você, o caminho até uma conquista também importa.",
    obra: "Moonlight Sonata Mov.III",
    imagem: "assets/imgs/beethoven.jpg"  
  },
  chopin: {
    nome: "Frédéric Chopin",
    texto: "Suas escolhas se aproximam da delicadeza. Você valoriza momentos tranquilos, conexões próximas e pequenos gestos. Para você, nem tudo o que é importante precisa chamar atenção.",
    obra: "Waltz in A minor",
    imagem: "assets/imgs/Chopin.jpeg" 
  },
  mozart: {
    nome: "Wolfgang Amadeus Mozart",
    texto: "Suas escolhas se aproximam da leveza. Você gosta de bom humor, surpresas e soluções criativas. Para você, algo pode ser marcante sem precisar ser pesado ou complicado.",
    obra: "Turkish March (Rondo Alla Turca)",
    imagem: "assets/imgs/Mozart.jpg"
  },
  vivaldi: {
    nome: "Antonio Vivaldi",
    texto: "Suas escolhas se aproximam da energia e do movimento. Você se atrai por novidades, paisagens e experiências cheias de vida. Para você, cada mudança pode abrir uma nova cena.",
    obra: "As Quatro Estações",
    imagem: "assets/imgs/Vivaldi.jpg" 
  },
  liszt: {
    nome: "Franz Liszt",
    texto: "Suas escolhas se aproximam da ousadia. Você se atrai por grandes desafios, momentos impressionantes e presenças marcantes. Para você, vale a pena ir além do esperado.",
    obra: "La Campanella",
    imagem: "assets/imgs/Liszt.jpg" 
  },
  rachmaninoff: {
    nome: "Sergei Rachmaninoff",
    texto: "Suas escolhas se aproximam da intensidade emocional. Você valoriza lembranças, reencontros e experiências que mexem com o que sente. Para você, os momentos marcantes continuam presentes mesmo depois que passam.",
    obra: "Concerto para Piano nº 2",
    imagem: "assets/imgs/Rachmaninoff.jpg"
  }
};


const listaConhecimento = [
  {
    pergunta: "Quem compôs \"As Quatro Estações\"?",
    alternativaA: "Johann Sebastian Bach",
    alternativaB: "Antonio Vivaldi",
    alternativaC: "Wolfgang Amadeus Mozart",
    alternativaD: "Joseph Haydn",
    alternativaE: "Fredéric Chopin",
    alternativaCorreta: "alternativaB",
    explicacao: "Vivaldi publicou os quatro concertos para violino em 1725, um para cada estação do ano."
  },
  {
    pergunta: "Quantas sinfonias completas Beethoven compôs?",
    alternativaA: "Cinco",
    alternativaB: "Sete",
    alternativaC: "Nove",
    alternativaD: "Doze",
    alternativaE: "Três",
    alternativaCorreta: "alternativaC",
    explicacao: "São nove. A última, a Nona, termina com coro e solistas cantando a famosa \"Ode à Alegria (Ode to Joy)\"."
  },
  {
    pergunta: "Quantas teclas tem um piano moderno padrão?",
    alternativaA: "76",
    alternativaB: "88",
    alternativaC: "92",
    alternativaD: "100",
    alternativaE: "56",
    alternativaCorreta: "alternativaB",
    explicacao: "São 88 teclas: 52 brancas e 36 pretas."
  },
  {
    pergunta: "Em um piano de cauda, qual pedal prolonga o som das notas?",
    alternativaA: "O da direita",
    alternativaB: "O da esquerda",
    alternativaC: "O do meio",
    alternativaD: "Nenhum dos três",
    alternativaE: "Pianos de cauda não possuem pedais",
    alternativaCorreta: "alternativaA",
    explicacao: "O pedal da direita levanta os abafadores e deixa as cordas vibrando livremente."
  },
  {
    pergunta: "Qual compositor é conhecido por sua obra Für Elise (a música do gás)?",
    alternativaA: "Franz Liszt",
    alternativaB: "Johann Sebastian Bach",
    alternativaC: "Frédéric Chopin",
    alternativaD: "Wolfgang Amadeus Mozart",
    alternativaE: "Ludwig van Beethoven",
    alternativaCorreta: "alternativaE",
    explicacao: "Beethoven a escreveu por volta de 1810, mas só veio ao público após sua morte."
  },
  {
    pergunta: "O piano é considerado um instrumento de:",
    alternativaA: "Percussão",
    alternativaB: "Teclas",
    alternativaC: "Sopro",
    alternativaD: "Cordas",
    alternativaE: "Eletrofones",
    alternativaCorreta: "alternativaD",
    explicacao: "Especificamente cordas percutidas, uma vez que, ao pressionar uma tecla um martelo golpeia a corda (percute) em seu interior."
  },
  {
    pergunta: "Qual compositor enfrentou uma progressiva perda de audição?",
    alternativaA: "Johann Sebastian Bach",
    alternativaB: "Sergei Rachmaninoff",
    alternativaC: "Franz Liszt",
    alternativaD: "Niccolò Paganini",
    alternativaE: "Ludwig van Beethoven",
    alternativaCorreta: "alternativaE",
    explicacao: "Beethoven. Ele começou a notar os primeiros sintomas por volta dos 26 anos e perdeu completamente por volta dos 45, antes de compor sua última sinfonia"
  },
  {
    pergunta: "Qual é o nome dado a um conjunto de músicos que executam uma composição em grupo?",
    alternativaA: "Solista",
    alternativaB: "Compositor",
    alternativaC: "Orquestra",
    alternativaD: "Sinfonia",
    alternativaE: "Banda",
    alternativaCorreta: "alternativaC",
    explicacao: "O termo vem do grego antigo orkhéstra, que designava o espaço entre o palco e a plateia. Com o surgimento da ópera, esse espaço passou a abrigar os instrumentistas."
  }
];
