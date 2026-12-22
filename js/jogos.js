/* =====================================================================
   SEUS JOGOS FICAM AQUI. Este é o único arquivo que você precisa editar.

   Para colocar um jogo novo: copie um bloco { ... }, cole embaixo do
   último e troque os textos. A ordem da lista é a ordem no site.

   nome       nome que aparece no letreiro da máquina
   link       endereço do jogo (GitHub Pages, Render, itch.io...)
              vazio = a máquina aparece com o botão "Em breve"
   descricao  uma frase curta
   jogadores  ex.: "1 a 4 pessoas"
   controle   ex.: "Tela e celulares", "Teclado", "Controle ou toque"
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
    link: "",
    descricao: "O Ludo de sempre ou com poderes: foguete, TNT, gelo e escudo.",
    jogadores: "1 a 4 pessoas",
    controle: "Toque ou controle",
    tipos: ["Tabuleiro"],
    previa: "previas/ludo-faisca.gif",
    parada: "previas/ludo-faisca.png",
    cor: "#ff6433", tinta: "#2b0a02", letra: "cartaz"
  },
  {
    nome: "Stop",
    link: "",
    descricao: "Sorteie a letra, preencha tudo no celular e grite antes dos outros.",
    jogadores: "2 a 10 pessoas",
    controle: "Tela e celulares",
    tipos: ["Palavras", "Em grupo"],
    previa: "previas/stop.gif",
    parada: "previas/stop.png",
    cor: "#e3122a", tinta: "#ffffff", letra: "cartaz",
    celulares: true
  },
  {
    nome: "Traço Torto",
    link: "",
    descricao: "Um desenha no celular, o resto da sala tenta adivinhar em voz alta.",
    jogadores: "2 a 10 pessoas",
    controle: "Tela e celulares",
    tipos: ["Desenho", "Em grupo"],
    previa: "previas/traco-torto.gif",
    parada: "previas/traco-torto.png",
    cor: "#f2b134", tinta: "#1d1d2c", letra: "mao",
    celulares: true
  }
];

/* Mostra uma máquina desligada no fim, avisando que vem jogo novo. */
const MOSTRAR_PROXIMO = true;

/* Links do rodapé. Deixe vazio o que não quiser mostrar. */
const REDES = {
  "GitHub": "",
  "itch.io": "",
  "Instagram": ""
};
