/* =====================================================================
   SEUS JOGOS FICAM AQUI. Este é o único arquivo que você precisa editar.

   Para colocar um jogo novo: copie um bloco { ... }, cole embaixo do
   último e troque os textos. A ordem da lista é a ordem no site.

   nome       nome que aparece no letreiro da máquina
   subnome    opcional: segunda linha, menor, no letreiro
   link       endereço do jogo (GitHub Pages, Render, itch.io...)
              vazio = a máquina aparece com o botão "Em breve"
   descricao  uma frase curta
   jogadores  ex.: "1 a 4 pessoas"
   controle   ex.: "Tela e celulares", "Teclado", "Controle ou tela do celular"
   destaque   opcional: algo especial do jogo, em amarelo na máquina
   iconeDestaque  opcional: "controle" (padrão) ou "pessoas"
   roda       onde o jogo funciona; apague da lista o que não servir
              opções: "PC", "TV", "Celular", "Tablet", "Navegador"
   tipos      viram os botões de filtro lá em cima
   previa     GIF que toca na tela da máquina (proporção 4:3, ex. 480x360)
   parada     imagem parada, usada quando a pessoa pausa as prévias
   cor        cor do letreiro e do brilho da máquina
   tinta      cor do texto no letreiro
   letra      "larga", "cartaz" ou "mao"
   celulares  true = entra na lista de jogos em grupo com QR Code
   ===================================================================== */

const JOGOS = [
  {
    nome: "Ludo Faísca",
    link: "https://ludo-faisca.onrender.com/",
    descricao: "O Ludo de sempre ou com poderes: foguete, TNT, gelo e escudo.",
    jogadores: "1 a 4 pessoas",
    controle: "Controle ou tela do celular",
    destaque: "Funciona com o controle remoto da TV",
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Tabuleiro"],
    previa: "previas/ludo-faisca.gif",
    parada: "previas/ludo-faisca.png",
    cor: "#ff6433", tinta: "#2b0a02", letra: "cartaz"
  },
  {
    nome: "Stop",
    link: "https://stop-enos.onrender.com/",
    descricao: "Sorteie a letra, preencha tudo no celular e grite antes dos outros.",
    jogadores: "2 a 10 pessoas",
    controle: "Tela e celulares",
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Palavras", "Em grupo"],
    previa: "previas/stop.gif",
    parada: "previas/stop.png",
    cor: "#e3122a", tinta: "#ffffff", letra: "cartaz",
    celulares: true
  },
  {
    nome: "Traço Torto",
    link: "https://traco-torto.onrender.com/tela",
    descricao: "Um desenha no celular, o resto da sala tenta adivinhar em voz alta.",
    jogadores: "2 a 10 pessoas",
    controle: "Tela e celulares",
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Desenho", "Em grupo"],
    previa: "previas/traco-torto.gif",
    parada: "previas/traco-torto.png",
    cor: "#f2b134", tinta: "#1d1d2c", letra: "mao",
    celulares: true
  },
  {
    nome: "Vigilanche",
    link: "https://kizaboladao.itch.io/vigilante-navegador",
    descricao: "Combate de carros com todo mundo dividindo a mesma tela. Ainda sem modo online.",
    jogadores: "Até 8 pessoas",
    controle: "Controle ou tela do celular",
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Ação", "Em grupo"],
    previa: "previas/vigilanche.gif",
    parada: "previas/vigilanche.png",
    cor: "#1f6bff", tinta: "#ffffff", letra: "cartaz"
  },
  {
    nome: "Esconde-Esconde",
    subnome: "Chicote Queimado",
    link: "https://enosgomes.github.io/esconde/",
    descricao: "Duas brincadeiras de rua em 3D: conte no pique ou suma, e ache a camisa para dar camisada.",
    jogadores: "1 pessoa contra a turma do jogo",
    controle: "Teclado, controle ou toque na tela",
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Ação"],
    previa: "previas/esconde-esconde.gif",
    parada: "previas/esconde-esconde.png",
    cor: "#4fb84a", tinta: "#1d1030", letra: "cartaz"
  },
  {
    nome: "Bola na Rua",
    subnome: "Travinha e Vôlei",
    link: "https://travinha.onrender.com/",
    descricao: "Travinha 2 contra 2 em 3D, com caneta, lençol e bicicleta. O vôlei de rua chega em breve.",
    jogadores: "1 pessoa, com dupla e rivais do jogo",
    controle: "Teclado, controle ou toque na tela",
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Esporte"],
    previa: "previas/bola-na-rua.gif",
    parada: "previas/bola-na-rua.png",
    cor: "#1fc2c9", tinta: "#1d1030", letra: "cartaz"
  },
  {
    nome: "Queimado",
    link: "https://enosgomes.github.io/queimado/",
    descricao: "4 contra 4 em 3D: queime, agarre e esquive. Levou bolada, vai para o cemitério.",
    destaque: "Até 4 pessoas no mesmo aparelho",
    iconeDestaque: "pessoas",
    jogadores: "1 a 4 pessoas",
    controle: "Teclado, controle ou toque na tela",
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Esporte", "Em grupo"],
    previa: "previas/queimado.gif",
    parada: "previas/queimado.png",
    cor: "#ff6fb0", tinta: "#1d1030", letra: "cartaz"
  }
];

/* Mostra uma máquina desligada no fim, avisando que vem jogo novo.
   Ela some sozinha quando ficaria isolada em uma fileira. */
const MOSTRAR_PROXIMO = true;

/* Links do rodapé. Deixe vazio o que não quiser mostrar. */
const REDES = {
  "GitHub": "",
  "itch.io": "",
  "Instagram": ""
};
