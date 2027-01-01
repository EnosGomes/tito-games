/* =====================================================================
   SEUS JOGOS FICAM AQUI. Este é o único arquivo que você precisa editar.

   Para colocar um jogo novo: copie um bloco { ... }, cole embaixo do
   último e troque os textos. No topo ficam os que cada pessoa curtiu
   e mais jogou; para quem é novo, vale a ordem desta lista.

   nome       nome que aparece no letreiro da máquina
   subnome    opcional: segunda linha, menor, no letreiro
   link       endereço do jogo (GitHub Pages, Render, itch.io...)
              vazio = a máquina aparece com o botão "Em breve"
   acorda     só para jogos que dormem no Render: endereço de uma imagem pequena
              do próprio jogo. O portal espera ela abrir antes de mandar a pessoa
   lancado    data de lançamento, "ano-mês-dia". Mostra "Novo" por 14 dias
   chave      só quando o jogo muda de nome: o nome antigo, para não perder
              as partidas e curtidas já contadas
   repo       nome do projeto no GitHub (tem que ser público). A versão sobe
              sozinha a cada commit e aparece na máquina e dentro do jogo
   versao     só para jogo sem "repo": o número da versão, trocado na mão
   atualizado junto com "versao": data da última atualização, "ano-mês-dia"
   nivel      "Fácil", "Médio" ou "Difícil": a etiqueta em cima da máquina
   online     true = tem modo online. Vira etiqueta e filtro
   offline    todo jogo já ganha a etiqueta Offline; ponha false se só der online
   antecipado acesso antecipado para quem ajudou com um Pix. Use a data em que o
              jogo abre para todo mundo, "ano-mês-dia", ou true para não ter data.
              Apague a linha para abrir o jogo para todos
   descricao  uma frase curta
   jogadores  ex.: "1 a 4 pessoas"
   controles  com o que dá para jogar. Opções:
              "remoto"   controle remoto da TV
              "celular"  o celular vira controle
              "joystick" controle de videogame
              "wii"      controle do Wii com MotionPlus, no Chrome ou Edge do PC
              "virtual"  botões e alavanca desenhados na tela do celular ou tablet
              "teclado"
              "camera"   o corpo da pessoa, visto pela webcam
              "mouse"
              "toque"    basta tocar na tela
   tv         "remoto", "celular" ou "joystick": o que a pessoa precisa
              ter na mão para jogar na TV. Aceita mais de um.
   roda       onde o jogo funciona; apague da lista o que não servir
              opções: "PC", "TV", "Celular", "Tablet", "Navegador"
   tipos      viram os botões de filtro lá em cima
   sobre      texto maior, da tela de detalhes
   como       lista de dicas, da tela de detalhes
   previa     GIF que toca na tela da máquina (proporção 4:3, ex. 480x360)
   parada     imagem parada, usada quando a pessoa pausa as prévias
   cor        cor do letreiro e do brilho da máquina
   tinta      cor do texto no letreiro
   letra      "larga", "cartaz" ou "mao"
   ===================================================================== */

const JOGOS = [
  {
    nome: "Ludo Faísca",
    link: "https://ludo-faisca.onrender.com/",
    repo: "ludofaisca",
    acorda: "https://ludo-faisca.onrender.com/acordado.svg",
    nivel: "Fácil",
    online: true,
    descricao: "O Ludo de sempre ou com poderes: foguete, TNT, gelo e escudo.",
    jogadores: "1 a 4 pessoas",
    controles: ["remoto", "celular", "joystick", "teclado", "toque"],
    tv: ["remoto", "celular", "joystick"],
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Tabuleiro"],
    sobre: "Quatro cores, muita sorte e um pouco de maldade. No modo clássico vale a regra que todo mundo conhece; no modo poderes o tabuleiro ganha foguete, trampolim, TNT, fogo, gelo e escudo.",
    como: ["Jogue no mesmo aparelho, com bots ou online", "Tem um modo Natal, com neve e gorros", "Na TV, setas e OK do controle remoto bastam"],
    previa: "previas/ludo-faisca.gif",
    parada: "previas/ludo-faisca.png",
    cor: "#ff6433", tinta: "#2b0a02", letra: "cartaz"
  },
  {
    nome: "Stop",
    link: "https://stop-enos.onrender.com/",
    repo: "stop-enos",
    acorda: "https://stop-enos.onrender.com/comum/convite.png",
    nivel: "Médio",
    online: true,
    descricao: "Sorteie a letra, preencha tudo no celular e grite antes dos outros.",
    jogadores: "2 a 10 pessoas",
    controles: ["celular"],
    tv: ["celular"],
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Palavras", "Em grupo"],
    sobre: "O Stop de papel e caneta da infância, com cara de caderno. Sai a letra, todo mundo escreve no próprio celular e quem completar primeiro grita STOP.",
    como: ["Escolha as categorias antes de começar", "Resposta que ninguém repetiu vale mais", "Desconfiou de uma resposta? Conteste e a turma vota"],
    previa: "previas/stop.gif",
    parada: "previas/stop.png",
    cor: "#e3122a", tinta: "#ffffff", letra: "cartaz"
  },
  {
    nome: "Acerte o Desenho",
    chave: "traco-torto",
    link: "https://traco-torto.onrender.com/tela",
    repo: "traco-torto",
    acorda: "https://traco-torto.onrender.com/icone.svg",
    nivel: "Fácil",
    online: true,
    descricao: "Um desenha no celular, o resto da sala tenta adivinhar em voz alta.",
    jogadores: "2 a 10 pessoas",
    controles: ["celular"],
    tv: ["celular"],
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Desenho", "Em grupo"],
    sobre: "Uma pessoa recebe a palavra e desenha com o dedo no celular. O desenho aparece na tela grande e a sala inteira tenta adivinhar em voz alta. Baseado no Pictionary da Netflix.",
    como: ["Aponte a câmera para o QR Code e entre", "Quanto antes acertarem, mais pontos", "No fim, uma exposição refaz os desenhos"],
    previa: "previas/traco-torto.gif",
    parada: "previas/traco-torto.png",
    cor: "#f2b134", tinta: "#1d1d2c", letra: "mao"
  },
  {
    nome: "Vigilanche",
    link: "https://kizaboladao.itch.io/vigilante-navegador",
    versao: 12, atualizado: "2026-12-04",
    nivel: "Difícil",
    online: false,
    descricao: "Combate de carros com todo mundo dividindo a mesma tela. Ainda sem modo online.",
    jogadores: "Até 8 pessoas na mesma tela",
    controles: ["joystick", "virtual"],
    tv: ["joystick"],
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Ação", "Em grupo"],
    sobre: "Combate de carros sem trégua, com a tela dividida para caber todo mundo. Ainda não tem modo online.",
    como: ["Junte controles: são até 8 na mesma tela", "No celular e no tablet, os controles aparecem na tela"],
    previa: "previas/vigilanche.gif",
    parada: "previas/vigilanche.png",
    cor: "#1f6bff", tinta: "#ffffff", letra: "cartaz"
  },
  {
    nome: "Esconde-Esconde",
    subnome: "Chicote Queimado",
    link: "https://enosgomes.github.io/esconde/",
    repo: "esconde",
    nivel: "Médio",
    online: false,
    lancado: "2026-12-24",
    descricao: "Duas brincadeiras de rua em 3D: conte no pique ou suma, e ache a camisa para dar camisada.",
    jogadores: "1 pessoa contra a turma do jogo",
    controles: ["joystick", "virtual", "teclado"],
    tv: ["joystick"],
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Ação"],
    sobre: "Duas brincadeiras de rua em 3D, na Rua 27 e no Sítio do Netto. No Esconde-Esconde, conte no poste ou suma antes do fim da contagem. No Chicote Queimado, siga o quente e frio até achar a camisa.",
    como: ["Olhe para cima: tem gente em árvore e telhado", "Agachado você faz menos barulho", "Três dificuldades e seis personagens"],
    previa: "previas/esconde-esconde.gif",
    parada: "previas/esconde-esconde.png",
    cor: "#4fb84a", tinta: "#1d1030", letra: "cartaz"
  },
  {
    nome: "Futebol",
    subnome: "Travinha, Travão e Areia",
    chave: "bola-na-rua",
    link: "https://travinha.onrender.com/",
    repo: "travinha",
    acorda: "https://travinha.onrender.com/saude",
    nivel: "Difícil",
    online: true,
    lancado: "2026-12-24",
    descricao: "2 contra 2 em 3D: gol pequeno na rua, golzão com goleiro ou bicicleta na areia.",
    jogadores: "1 a 4 pessoas, cada uma no seu aparelho, ou sozinho com os bots",
    controles: ["joystick", "virtual", "teclado"],
    tv: ["joystick"],
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Esporte"],
    sobre: "Três jogos em um. Na Travinha o gol é pequeno e a rua é sua. No Travão tem um gol de estádio com um goleiro só, e os dois times atacam o mesmo lado. No Futebol de Areia são dois goleiros, falta, pênalti e três períodos. Dá para treinar sozinho ou em dupla.",
    como: ["Modo simples: só passe e chute", "Modo completo: bicicleta e sete dribles", "Online com salas para chamar os amigos"],
    previa: "previas/futebol.gif",
    parada: "previas/futebol.png",
    cor: "#20c0cc", tinta: "#1d1030", letra: "cartaz"
  },
  {
    nome: "Vôlei",
    subnome: "Vôlei e Futevôlei",
    link: "https://volei-5y3r.onrender.com/",
    repo: "volei",
    acorda: "https://volei-5y3r.onrender.com/saude",
    nivel: "Difícil",
    online: true,
    lancado: "2026-12-25",
    descricao: "2 contra 2 em 3D: cortada e bloqueio no vôlei, peito e shark attack no futevôlei.",
    jogadores: "1 a 4 pessoas, cada uma no seu aparelho, ou sozinho com os bots",
    controles: ["joystick", "virtual", "teclado"],
    tv: ["joystick"],
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Esporte"],
    sobre: "Dois jogos em um. No Vôlei tem saque viagem, manchete, bloqueio e peixinho, na rua ou na areia, com vento e troca de lado. No Futevôlei a mão não vale: é pé, coxa, peito e cabeça, em sets de 18 pontos.",
    como: ["Modo simples: só saque, toque e ataque", "Modo completo: todas as jogadas, com treino para aprender", "Online com salas para chamar os amigos"],
    previa: "previas/volei.gif",
    parada: "previas/volei.png",
    cor: "#ffe04a", tinta: "#1b3a8a", letra: "cartaz"
  },
  {
    nome: "Queimado",
    link: "https://enosgomes.github.io/queimado/",
    repo: "queimado",
    nivel: "Médio",
    online: true,
    lancado: "2026-12-24",
    descricao: "4 contra 4 em 3D: queime, agarre e esquive. Levou bolada, vai pros Queimados.",
    jogadores: "1 a 4 pessoas no mesmo aparelho ou online, com bots",
    controles: ["celular", "joystick", "virtual", "teclado"],
    tv: ["celular", "joystick"],
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Esporte", "Em grupo"],
    sobre: "4 contra 4 na Rua 27 ou no ginásio Castelinho. Quem leva bolada vai pros Queimados e continua jogando de lá. Bots completam os times.",
    como: ["Solte a força na faixa amarela: bolada perfeita", "Agarre na hora certa e a bola é sua", "Seis bolas, e cada uma voa de um jeito"],
    previa: "previas/queimado.gif",
    parada: "previas/queimado.png",
    cor: "#ff6fb0", tinta: "#1d1030", letra: "cartaz"
  },
  {
    nome: "Manchete",
    link: "https://enosgomes.github.io/manchete/",
    repo: "manchete",
    nivel: "Médio",
    online: true,
    lancado: "2026-12-24",
    descricao: "5 contra 5 em 3D: derrube a torre de tampinhas, monte o M de giz e fuja da bola.",
    jogadores: "1 pessoa com bots, ou até 10 online, 5 de cada lado",
    controles: ["virtual", "teclado"],
    tv: [],
    roda: ["PC", "Celular", "Tablet", "Navegador"],
    tipos: ["Ação"],
    sobre: "Brincadeira de rua dos anos 90, na Rua 27. Uma equipe derruba a torre com a bola e arrasta cada tampinha até uma ponta do M. A outra corre atrás para queimar todo mundo antes da quinta tampinha.",
    como: ["Solte a força na faixa verde para arremessar bem", "Quem monta o M não pode encostar na bola", "Escolha se quem é queimado sai do jogo ou congela"],
    previa: "previas/manchete.gif",
    parada: "previas/manchete.png",
    cor: "#fff6e2", tinta: "#2b1b3d", letra: "cartaz"
  },
  {
    nome: "Rouba-Bandeira",
    link: "https://enosgomes.github.io/rouba-bandeira/",
    repo: "rouba-bandeira",
    nivel: "Médio",
    online: true,
    lancado: "2026-12-24",
    descricao: "5 contra 5 em 3D: invada o campo rival, pegue a bandeira e volte sem ser pego.",
    jogadores: "1 a 4 pessoas no mesmo aparelho ou online, com bots",
    controles: ["celular", "joystick", "virtual", "teclado"],
    tv: ["celular", "joystick"],
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Ação"],
    sobre: "O pique-bandeira da infância, na Rua 27 ou no ginásio Castelinho. No seu campo você está seguro; no deles, encostou, colou. Um colega pode correr até lá e salvar quem ficou parado.",
    como: ["Controle só você, troque de jogador ou comande o time todo", "Dentro da roda ninguém pega você, por 4 segundos", "Drible no campo deles, bote no seu"],
    previa: "previas/rouba-bandeira.gif",
    parada: "previas/rouba-bandeira.png",
    cor: "#c3e63b", tinta: "#1f2a05", letra: "cartaz"
  },
  {
    nome: "Guerra de Tinta",
    link: "https://enosgomes.github.io/guerra-de-tinta/",
    repo: "guerra-de-tinta",
    nivel: "Médio",
    online: true,
    lancado: "2026-12-25",
    descricao: "4 contra 4 em 3D: guerra de tinta, de água ou de neve, na rua e no sítio.",
    jogadores: "1 a 4 pessoas na mesma tela, com bots, ou até 8 online",
    controles: ["joystick", "virtual", "teclado"],
    tv: ["joystick"],
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Ação", "Em grupo"],
    sobre: "Três brincadeiras em uma. Na tinta, vence quem pintar mais chão. Na água, cada banho vale um ponto. Na neve, tem bola feita com a neve do chão e uma bolona que engole gente. As moedas da partida compram personagens, roupas e armas na loja.",
    como: ["Só o chão vale ponto, parede e telhado não contam", "Mergulhado na sua cor, você corre mais e enche a tinta", "A tela se divide para até 4 pessoas"],
    previa: "previas/guerra-de-tinta.gif",
    parada: "previas/guerra-de-tinta.png",
    cor: "#c9a6ff", tinta: "#231632", letra: "cartaz"
  },
  {
    nome: "Taco Betis",
    link: "https://enosgomes.github.io/taco-betis/",
    repo: "taco-betis",
    nivel: "Médio",
    online: true,
    lancado: "2026-12-25",
    descricao: "2 contra 2 em 3D: defenda a garrafa, rebata a bola e corra para bater os tacos em X.",
    jogadores: "1 a 4 pessoas no mesmo aparelho ou em salas online, com bots",
    controles: ["celular", "joystick", "wii", "virtual", "teclado"],
    tv: ["celular", "joystick"],
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Esporte", "Em grupo"],
    sobre: "O taco de rua, também chamado de bets ou bete-ombro, na Rua 27 ou no Sítio do Netto, de dia ou de noite. Uma dupla defende as garrafas com os tacos, a outra arremessa para derrubar. As moedas da partida compram tacos, bolas, garrafas e roupas na loja.",
    como: ["Cada batida dos tacos em X vale 10 pontos, com 50 você ganha", "Garrafa no chão vale 50 e acaba o jogo", "Sem ninguém no círculo, a garrafa fica aberta", "Com o controle do Wii, balance de verdade para rebater"],
    previa: "previas/taco-betis.gif",
    parada: "previas/taco-betis.png",
    cor: "#b05c28", tinta: "#fff8ea", letra: "cartaz"
  },
  {
    nome: "Ping Pong",
    link: "https://enosgomes.github.io/ping-pong/",
    repo: "ping-pong",
    nivel: "Médio",
    online: false,
    lancado: "2026-12-26",
    descricao: "Tênis de mesa em 3D: efeito, cortada, curtinha e bola de fogo contra os bots.",
    jogadores: "1 pessoa contra bots, sozinha ou em dupla",
    controles: ["joystick", "wii", "virtual", "teclado"],
    tv: ["joystick"],
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Esporte"],
    sobre: "O tênis de mesa da turma, no ginásio, na praia ou no quintal da vó. Tem partida em 1 contra 1 ou duplas, torneio e treino. As moedas do jogo compram mesas, bolas e raquetes na loja, até frigideira e chinelo da vó.",
    como: ["Bata quando o anel em volta da bola ficar verde", "A direção que você segura é para onde a bola vai", "Encha a barra e solte a bola de fogo", "Com o controle do Wii, balance de verdade para bater"],
    previa: "previas/ping-pong.gif",
    parada: "previas/ping-pong.png",
    cor: "#1557c0", tinta: "#ffffff", letra: "cartaz"
  },
  {
    nome: "Corrida de Rolimã",
    link: "https://enosgomes.github.io/corrida-rolima/",
    repo: "corrida-rolima",
    nivel: "Médio",
    online: false,
    lancado: "2026-12-27",
    descricao: "Empurre, pule no carrinho e desça a ladeira em 3D, com rampa, derrapagem e cachorro atrás.",
    jogadores: "1 pessoa",
    controles: ["joystick", "virtual", "teclado"],
    tv: ["joystick"],
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Corrida"],
    sobre: "O carrinho de rolimã da infância, numa rua dos anos 90. São duas ladeiras: a do bairro, fácil, e a Praça Gonçalves Dias, média, inspirada em São Luís do Maranhão, que chega a 60 km/h. Quem cai se suja, ganha curativo e continua.",
    como: ["Deitado corre mais, sentado vira melhor", "Freie virando para derrapar e solte para ganhar embalo", "Entre inteiro na rampa e bata o recorde de salto", "Pegue os caixotes: tem refri, mola, tampa de panela e osso para os cachorros"],
    previa: "previas/corrida-de-rolima.gif",
    parada: "previas/corrida-de-rolima.png",
    cor: "#1f5b45", tinta: "#ffcf3a", letra: "cartaz"
  },
  {
    nome: "Pilha Fraca",
    link: "https://enosgomes.github.io/pilha-fraca/",
    repo: "pilha-fraca",
    nivel: "Médio",
    online: false,
    lancado: "2026-12-27",
    descricao: "Terror com humor em 3D: chacoalhe a lanterna para ter luz, mas o barulho acorda os fantasmas.",
    jogadores: "1 pessoa",
    controles: ["wii", "joystick", "virtual", "teclado"],
    tv: ["joystick"],
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Terror", "Ação"],
    sobre: "A luz da casa da Vó Nair caiu e três fantasmas esconderam os fusíveis. Mude a cor da lanterna para achar cada um, prenda na luz e puxe. Depois, encare o Apagão na casa de força. São três níveis de coragem e um final secreto.",
    como: ["Espere o trovão para chacoalhar: ele abafa o barulho", "O móvel que treme esconde alguém", "Ache os cinco recados nas paredes para ver o final verdadeiro", "Com o controle do Wii, chacoalhe de verdade e sinta o fantasma na vibração"],
    previa: "previas/pilha-fraca.gif",
    parada: "previas/pilha-fraca.png",
    cor: "#17302d", tinta: "#ffd84a", letra: "cartaz"
  },
  {
    nome: "Convés Zero",
    link: "https://enosgomes.github.io/conves-zero/",
    repo: "conves-zero",
    nivel: "Médio",
    online: false,
    lancado: "2026-12-27",
    descricao: "Tiro em primeira pessoa num ferryboat de carnaval: armas de energia, 4 contra 4 e bots.",
    jogadores: "1 a 4 pessoas na mesma tela, com bots",
    controles: ["joystick", "virtual", "teclado"],
    tv: ["joystick"],
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Ação", "Em grupo"],
    sobre: "Uma guerra de energia num navio em alto-mar, com trio elétrico, salão, casa de máquinas e botes pendurados. Jogue em equipes ou cada um por si. A rampa sobe e desce, os barris escorregam com as ondas e, quando você é eliminado, o replay mostra a jogada.",
    como: ["Corra e agache para escorregar", "Três eliminações seguidas chamam a gaivota espiã, cinco a torreta e sete a chuva de rojão", "O corredor da direita é molhado: cuidado para não cair no mar", "A tela se divide para até 4 pessoas"],
    previa: "previas/conves-zero.gif",
    parada: "previas/conves-zero.png",
    cor: "#1d7f86", tinta: "#fff1da", letra: "cartaz"
  },
  {
    nome: "Caçapa",
    link: "https://enosgomes.github.io/cacapa/",
    repo: "cacapa",
    nivel: "Médio",
    online: false,
    lancado: "2026-12-28",
    descricao: "Sinuca de boteco com o controle do Wii no lugar do taco: a força é a do seu braço.",
    jogadores: "1 pessoa contra o computador",
    controles: ["wii"],
    roda: ["PC", "Navegador"],
    tipos: ["Esporte"],
    sobre: "Aponte o controle do Wii para a TV, mire e dê a tacada de verdade: quanto mais rápido o braço, mais forte a branca sai. Tem sinuca brasileira, bola 8 e treino livre, três adversários, replay das jogadas bonitas e uma loja de tacos, panos e bolas.",
    como: ["Só dá para jogar com o controle do Wii com MotionPlus, no Chrome ou no Edge do computador", "Antes da primeira partida, faça Calibrar a força", "Mire, segure B para travar a mira, puxe o braço e bata", "Com o B seguro, as setas escolhem onde o taco pega na branca, para dar efeito", "Quer ajuda para mirar? Ligue a linha de mira nos Ajustes"],
    previa: "previas/cacapa.gif",
    parada: "previas/cacapa.png",
    cor: "#14724a", tinta: "#f7f1e3", letra: "cartaz"
  },
  {
    nome: "Peteca",
    link: "https://enosgomes.github.io/peteca-codigo/",
    repo: "peteca-codigo",
    nivel: "Médio",
    online: false,
    lancado: "2026-12-28",
    descricao: "A bolinha de gude de São Luís em 3D: tire as petecas do triângulo e fique com elas.",
    jogadores: "1 a 4 pessoas, uma de cada vez, com bots",
    controles: ["joystick", "teclado", "toque"],
    tv: ["joystick"],
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Esporte", "Em grupo"],
    sobre: "Rua de terra batida, casarões de azulejo e o bolso cheio de petecas. No Triângulo, tire as petecas com o seu capitão. Na Borroca, vá e volte pelos três buracos e ganhe o poder de eliminar os outros. No Cai, é todos contra todos, com um círculo vermelho que vai fechando. O que você ganha ou perde muda a sua coleção.",
    como: ["No celular, puxe para trás e solte; no computador, segure o clique para dar força", "Capitão preso no triângulo perde a vez: bata com força", "Na Borroca, chegue devagar para a peteca cair no buraco", "Zoe um bot na hora da mira: com raiva, ele erra mais"],
    previa: "previas/peteca.gif",
    parada: "previas/peteca.png",
    cor: "#b8321a", tinta: "#ffd84a", letra: "cartaz"
  },
  {
    nome: "Pipa",
    link: "https://enosgomes.github.io/pipa/",
    repo: "pipa",
    nivel: "Fácil",
    online: false,
    lancado: "2026-12-28",
    descricao: "Empine pipa em São Luís em 3D: dê linha, recolha e dê aquele puxão no vento da praia.",
    jogadores: "1 pessoa, com até 5 amigos bots no céu",
    controles: ["joystick", "virtual", "teclado"],
    tv: ["joystick"],
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Esporte"],
    sobre: "Fim de tarde no Viva da Cidade Operária ou vento forte na praia: escolha a criança, a pipa, a hora do dia e solte a linha. Por enquanto é voo livre, sem derrota e sem pressa, com uma aula curta para quem nunca empinou. A batalha no céu vem em uma próxima atualização.",
    como: ["Dar linha leva a pipa para longe; recolher faz ela subir", "O puxão arranca para o lado que você aponta", "Folhas voando avisam que vem rajada", "Na praia o vento é mais forte"],
    previa: "previas/pipa.gif",
    parada: "previas/pipa.png",
    cor: "#c4124a", tinta: "#ffe27a", letra: "cartaz"
  },
  {
    nome: "Guerra de Frutas",
    link: "https://enosgomes.github.io/guerra-de-frutas/",
    repo: "guerra-de-frutas",
    nivel: "Médio",
    online: false,
    lancado: "2026-12-28",
    descricao: "Guerra de frutas na feira em 3D: jogue, coma e se disfarce de vendedor.",
    jogadores: "1 pessoa com bots",
    controles: ["joystick", "virtual", "teclado"],
    tv: ["joystick"],
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Ação"],
    sobre: "Dois times e uma feira livre inteira de munição. A fruta que você joga é a mesma que come para recuperar vida. Tem três modos: Guerra, Alien, com um disco voador que abduz as frutas, e Tanques, em que o último que sobrar ganha.",
    como: ["Fruta leve é rápida, fruta pesada machuca muito", "Vire vendedor e ande devagar para enganar os rivais", "Vendedor de verdade fica bravo se levar frutada", "Casca de banana derruba quem pisa correndo"],
    previa: "previas/guerra-de-frutas.gif",
    parada: "previas/guerra-de-frutas.png",
    cor: "#e23b4e", tinta: "#fff6c9", letra: "cartaz"
  },
  {
    nome: "Roda Solta",
    link: "https://enosgomes.github.io/roda-solta/",
    repo: "roda-solta",
    nivel: "Médio",
    online: true,
    lancado: "2026-12-28",
    descricao: "Patins, bicicleta, patinete e skate em 3D, com rampa, corrimão e manobra no ar.",
    jogadores: "1 a 4 pessoas na mesma tela, ou até 6 online, com bots",
    controles: ["celular", "joystick", "wii", "virtual", "teclado"],
    tv: ["celular", "joystick"],
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Esporte", "Corrida", "Em grupo"],
    sobre: "Escolha as rodas e vá para a praça, a praia, o bairro ou as ladeiras. São quatro modos: Manobras, Corrida, Entregas e Pega-pega. Na garagem você monta o seu veículo, e o replay guarda as melhores jogadas.",
    como: ["Pule e aperte a combinação no ar para fazer a manobra", "Emende manobras para o combo valer mais", "Rampa e manobra enchem o turbo", "A tela se divide para até 4 pessoas"],
    previa: "previas/roda-solta.gif",
    parada: "previas/roda-solta.png",
    cor: "#ff7a2f", tinta: "#24103f", letra: "cartaz"
  },
  {
    nome: "Navegantes",
    link: "https://enosgomes.github.io/navegantes/",
    repo: "navegantes",
    nivel: "Médio",
    online: false,
    lancado: "2026-12-28",
    descricao: "Marinha contra piratas em 3D: batalha de canhões, corrida com kraken e barquinho de papel.",
    jogadores: "1 pessoa com bots",
    controles: ["joystick", "virtual", "teclado"],
    tv: ["joystick"],
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Ação", "Corrida"],
    sobre: "Três jogos no mesmo mar. Na batalha no lago, até 8 rivais e só um navio sobra. Na corrida em mar aberto, comande a tripulação e fuja do kraken. Na corrida no córrego, leve o barquinho de papel até o bueiro antes que ele desmanche.",
    como: ["Vire o lado do navio, segure o canhão e solte na distância certa", "Barril verde conserta o navio", "Remar forte cansa a tripulação", "No barquinho de papel, um sopro dá um empurrão"],
    previa: "previas/navegantes.gif",
    parada: "previas/navegantes.png",
    cor: "#12395c", tinta: "#f7e3b0", letra: "cartaz"
  },
  {
    nome: "Cozinha Maluca",
    link: "https://enosgomes.github.io/cozinha-maluca/",
    repo: "cozinha-maluca",
    nivel: "Médio",
    online: false,
    lancado: "2026-12-28",
    descricao: "Corte, frite e entregue em 3D antes que o cliente desista, o gás acabe ou a panela exploda.",
    jogadores: "1 a 4 pessoas na mesma tela, com bots",
    controles: ["celular", "joystick", "virtual", "teclado"],
    tv: ["celular", "joystick"],
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Ação", "Em grupo"],
    sobre: "Escolha a casa: um bar de esquina, uma pizzaria com forno a lenha ou um restaurante chique. Compre os ingredientes, prepare os pratos e entregue os pedidos. Dá para jogar todos juntos ou time contra time, com duas cozinhas.",
    como: ["Panela apitando? Segure Usar para tirar a pressão", "Deu fogo? Pegue o extintor na base vermelha", "Compre o botijão antes de o gás acabar", "Rato rouba comida largada no chão e na bancada"],
    previa: "previas/cozinha-maluca.gif",
    parada: "previas/cozinha-maluca.png",
    cor: "#b3301f", tinta: "#fff6e3", letra: "cartaz"
  },
  {
    nome: "Rumo à Arca",
    link: "https://enosgomes.github.io/rumo-a-arca/",
    repo: "rumo-a-arca",
    nivel: "Fácil",
    online: false,
    lancado: "2026-12-31",
    descricao: "Quiz bíblico em equipes: cada acerto leva o seu bicho mais perto da arca.",
    jogadores: "Sozinho ou de 2 a 4 equipes, na mesma tela",
    controles: ["remoto", "teclado", "toque"],
    tv: ["remoto"],
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Perguntas", "Em grupo"],
    sobre: "Escolha um bicho para cada equipe e abra as cartas do painel. São 180 perguntas em seis provas: perguntas, que cena é essa, mímica, quem sou eu, versículos e verdade ou mentira. A partida dura de 10 a 40 minutos e pode continuar depois.",
    como: ["Tem nível para crianças, adolescentes e adultos, ou todos juntos", "As cartas de baixo valem mais", "Errou? A próxima equipe pode ficar com os pontos", "Duas cartas escondem pontos em dobro, e a pergunta final vale 50"],
    previa: "previas/rumo-a-arca.gif",
    parada: "previas/rumo-a-arca.png",
    cor: "#1a7fb0", tinta: "#ffffff", letra: "cartaz"
  },
  {
    nome: "Show de Perguntas",
    link: "https://enosgomes.github.io/show-de-perguntas/",
    repo: "show-de-perguntas",
    nivel: "Fácil",
    online: false,
    lancado: "2026-12-31",
    descricao: "A TV pergunta, o celular responde e joga torta na cara dos amigos.",
    jogadores: "1 a 6 pessoas, com robôs para completar",
    controles: ["celular", "toque"],
    tv: ["celular"],
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Perguntas", "Em grupo"],
    sobre: "Um programa de auditório na sua sala, apresentado pelo Seu Bicudo. São três rodadas: aquecimento, sabotagem com poderes e aposta final. Tem comida, música, novela, Brasil, bichos, ciência, esporte e filmes.",
    como: ["Aponte a câmera para o QR code e monte seu boneco", "Cada partida sorteia 8 de 17 poderes", "Duas certas seguidas dão mais uma carta", "Na última pergunta dá para apostar tudo", "Precisa de internet. Melhor com todos no mesmo Wi-Fi"],
    previa: "previas/show-de-perguntas.gif",
    parada: "previas/show-de-perguntas.png",
    cor: "#d3312b", tinta: "#fff6e3", letra: "cartaz"
  },
  {
    nome: "Feira Voadora",
    link: "https://enosgomes.github.io/feira-voadora/",
    repo: "feira-voadora",
    nivel: "Médio",
    online: false,
    lancado: "2026-12-31",
    descricao: "Fique na frente da câmera e corte no ar, com as próprias mãos, as frutas que voam da feira.",
    jogadores: "1 pessoa",
    controles: ["camera", "mouse", "toque"],
    roda: ["PC", "Celular", "Tablet", "Navegador"],
    tipos: ["Ação"],
    sobre: "Corte com as duas mãos, com uma só ou segurando uma espada. Tem modo clássico, 1 minuto e treino, e as moedas das partidas compram espadas na loja. A imagem da câmera é lida no seu aparelho: não é gravada nem enviada.",
    como: ["Fique de pé, a uns 2 metros da câmera, e afaste os móveis", "Passe a mão rápido: mão devagar não corta", "Duas ou mais frutas de uma vez dão combo", "Não encoste na casa de marimbondo", "Sem câmera, dá para jogar com o mouse ou o dedo"],
    previa: "previas/feira-voadora.gif",
    parada: "previas/feira-voadora.png",
    cor: "#ffc928", tinta: "#3b0f2e", letra: "cartaz"
  },
  {
    nome: "Encontre a Palavra",
    link: "https://encontre-a-palavra.onrender.com/",
    repo: "encontre-a-palavra",
    nivel: "Médio",
    online: true,
    lancado: "2026-12-31",
    descricao: "Caça-palavras com roleta: gire, ganhe seu tempo e ache a palavra antes que ele acabe.",
    jogadores: "1 a 4 pessoas na mesma tela, na TV ou online, com bots",
    controles: ["celular", "joystick", "virtual", "teclado", "mouse", "toque"],
    tv: ["celular", "joystick"],
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Palavras", "Em grupo"],
    sobre: "O caça-palavras da revistinha virou disputa. O tabuleiro é o mesmo para todos, mas cada um procura a sua palavra, com o tempo que a roleta der: de 5 a 60 segundos. Achou, joga de novo; perdeu, a palavra vai para a repescagem e outro pode pegar. Tem oito temas de palavras, sete tamanhos de tabuleiro e cinco visuais.",
    como: ["Na TV, aponte a câmera para o QR code e o celular vira controle", "Tabuleiro 5x5 ou 10x10 dá partida rápida", "Para jogar sem pressa, escolha o modo Livre: não tem roleta nem tempo", "Travou no modo Livre? Ligue a ajuda para ver a lista", "No online, o servidor pode levar cerca de 1 minuto para acordar"],
    previa: "previas/encontre-a-palavra.gif",
    parada: "previas/encontre-a-palavra.png",
    cor: "#2333c4", tinta: "#ffd21f", letra: "cartaz"
  },
  {
    nome: "Última!",
    link: "https://enosgomes.github.io/uno/",
    repo: "uno",
    nivel: "Fácil",
    online: false,
    lancado: "2026-12-31",
    descricao: "Combine cor ou número e fique sem cartas antes dos outros, com fogo, gelo e bomba na mesa.",
    jogadores: "1 pessoa contra 1 a 3 bots",
    controles: ["toque", "mouse", "teclado"],
    roda: ["PC", "Celular", "Tablet", "Navegador"],
    tipos: ["Cartas"],
    sobre: "Jogo de cartas numa mesa de pôquer, em três modos. O Tradicional tem as regras de sempre. O Minhas Regras deixa ligar e desligar nove regras da casa. O Poderes tem fogo, gelo, raio, bomba, tornado, escudo, espelho e buraco negro.",
    como: ["Com 2 cartas na mão, aperte Última! antes de jogar a penúltima", "Sem carta que sirva? Compre do monte", "Os bots têm nível fácil, médio e difícil", "No teclado: setas escolhem, Enter joga e Espaço compra"],
    previa: "previas/ultima.gif",
    parada: "previas/ultima.png",
    cor: "#ffc23c", tinta: "#3a0a1c", letra: "cartaz"
  },
  {
    nome: "Dominó",
    link: "https://enosgomes.github.io/domino/",
    repo: "domino",
    nivel: "Fácil",
    online: false,
    lancado: "2026-12-31",
    descricao: "A mesa fica na TV e as suas peças, escondidas, no seu celular.",
    jogadores: "1 a 4 pessoas, com bots nas vagas",
    controles: ["celular", "toque"],
    tv: ["celular"],
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Tabuleiro", "Em grupo"],
    sobre: "Abra a mesa na TV ou no computador, e cada pessoa entra com o celular pelo QR code. Dá para jogar cada um por si ou em duplas, no modo normal ou em pontos de 5. Se um celular cair, um bot joga no lugar até ele voltar.",
    como: ["O maior camburão da mesa começa", "Sem peça que encaixe? Compre do monte. Com 4 jogadores não há monte", "Jogo fechado: ganha quem tem menos pontos na mão", "Precisa de internet. Melhor com todos no mesmo Wi-Fi", "O treino funciona em um aparelho só"],
    previa: "previas/domino.gif",
    parada: "previas/domino.png",
    cor: "#0f5a6e", tinta: "#ffd24a", letra: "cartaz"
  },
  {
    nome: "Jogo da Forca",
    link: "https://enosgomes.github.io/pirata-ao-mar/",
    repo: "pirata-ao-mar",
    nivel: "Fácil",
    online: true,
    offline: false,
    lancado: "2027-01-01",
    descricao: "Forca com piratas: acerte a palavra antes de cair da prancha no meio dos tubarões.",
    jogadores: "1 a 5 pessoas, cada uma no seu aparelho, com bots",
    controles: ["joystick", "teclado", "toque"],
    tv: ["joystick"],
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Palavras", "Em grupo"],
    sobre: "Quem está na prancha não sabe a palavra; os outros sabem. Chute uma letra por vez ou arrisque tudo. Cada erro é um passo e no sexto você cai no mar. Cada pirata tem três vidas, e a loja troca moedas do jogo por visual novo.",
    como: ["Crie a sala e mande o convite para os amigos", "Quem criou a sala deixa o jogo aberto até o fim", "Sozinho? Coloque bots e escolha a dificuldade", "O Treino ensina a jogar com calma"],
    previa: "previas/jogo-da-forca.gif",
    parada: "previas/jogo-da-forca.png",
    cor: "#7a4a24", tinta: "#fff1d0", letra: "cartaz"
  },
  {
    nome: "Brasil",
    link: "https://enosgomes.github.io/brasil/",
    repo: "brasil",
    nivel: "Médio",
    online: false,
    lancado: "2027-01-01",
    descricao: "Jogo de tabuleiro em 3D: compre cidades, financie a casa própria, fuja do Leão e vença na vida.",
    jogadores: "2 a 6 na mesa: pessoas no mesmo aparelho e bots",
    controles: ["joystick", "teclado", "mouse", "toque"],
    tv: ["joystick"],
    roda: ["PC", "TV", "Celular", "Tablet", "Navegador"],
    tipos: ["Tabuleiro", "Em grupo"],
    sobre: "Escolha um personagem e tente vencer na vida, com humor e crítica social. Tem cartas, prisão, eleições e um sonho secreto para cada um. A partida vai de 30 minutos a sem limite de tempo, e o tabuleiro tem três visuais: Clássico, Cordel e Rua.",
    como: ["Vence quem juntar casa própria quitada, nome limpo e o sonho secreto", "Na partida de 30 minutos, duas das três bastam", "Todos jogam no mesmo aparelho, um de cada vez", "Bots no Fácil, Médio ou Difícil"],
    previa: "previas/brasil.gif",
    parada: "previas/brasil.png",
    cor: "#1f6b45", tinta: "#f7cb3e", letra: "cartaz"
  }
];

/* Mostra uma máquina desligada no fim, avisando que vem jogo novo.
   Ela some sozinha quando ficaria isolada em uma fileira. */
const MOSTRAR_PROXIMO = true;

/* Pix, usado só no acesso antecipado. Vazio = desligado, nada de Pix aparece no site. */
const PIX = { chave: "", nome: "", cidade: "BRASIL" };

/* Acesso antecipado: quanto custa, em reais. 0 = a pessoa escolhe o valor.
   Os jogos que entram são os que têm "antecipado" na lista lá em cima.
   Para liberar quem pagou, abra liberar.html (passo a passo no LEIA-ME.md). */
const ACESSO = { valor: 0 };

/* Contadores de pessoas online, jogadas e ranking. Cole aqui o endereço do
   seu Realtime Database do Firebase (o passo a passo está no LEIA-ME.md).
   Vazio = nada de contador nem de troféu aparece. */
const CONTADOR = "https://titogames-2eec1-default-rtdb.firebaseio.com/";

/* Links do rodapé. Deixe vazio o que não quiser mostrar. */
const REDES = {
  "GitHub": "",
  "itch.io": "",
  "Instagram": ""
};
