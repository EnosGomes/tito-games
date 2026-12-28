# Tito Games

Portal estático em HTML, CSS e JavaScript. Não precisa instalar nada: abra o `index.html` no navegador.

## Colocar o link de um jogo

Abra `js/jogos.js` e preencha o campo `link` com o endereço completo:

```js
link: "https://seu-usuario.github.io/ludo-faisca/",
```

Enquanto o `link` estiver vazio, a máquina mostra "Em breve". Com o link, ela mostra "Jogar" e a máquina inteira vira o botão.

## Adicionar um jogo novo

1. Coloque o GIF em `previas/`, na proporção 4:3 (480 × 360 fica ótimo, de preferência com menos de 1 MB).
2. Coloque também uma imagem parada do jogo (PNG ou JPG) na mesma pasta.
3. Em `js/jogos.js`, copie um bloco `{ ... }`, cole depois do último e troque os textos. Separe os blocos com vírgula.

Os filtros são criados sozinhos a partir do campo `tipos`. A busca aparece quando houver 6 jogos ou mais.

### Fazer o GIF a partir de um vídeo da tela

Com o ffmpeg instalado, este comando usa 5 segundos a partir do segundo 3:

```
ffmpeg -ss 3 -t 5 -i video.mp4 -vf "fps=12,scale=480:360:force_original_aspect_ratio=increase,crop=480:360,split[a][b];[a]palettegen=max_colors=96[p];[b][p]paletteuse" previas/meu-jogo.gif
```

## Publicar no GitHub Pages

1. Crie um repositório público e envie todo o conteúdo desta pasta, com o `index.html` na raiz.
2. No repositório, abra Settings > Pages.
3. Em Source, escolha "Deploy from a branch", depois `main` e `/ (root)`, e salve.

Em alguns minutos o endereço aparece nessa mesma página.

## Ligar os contadores (online, jogadas e curtidas)

O GitHub Pages não guarda dados, então os números ficam em um banco gratuito do Google, o Firebase. Leva uns 5 minutos:

1. Entre em https://console.firebase.google.com com sua conta Google e crie um projeto. Pode desligar o Google Analytics. Fique no plano gratuito, sem cadastrar cartão.
2. No menu, abra **Realtime Database** e clique em **Criar banco de dados**. Escolha o local e o modo **bloqueado**.
3. Na aba **Regras**, apague tudo, cole as regras criadas em `liberar.html` (veja "Acesso antecipado por Pix") e clique em **Publicar**.
4. Na aba **Dados**, copie o endereço que aparece no topo, parecido com `https://seu-projeto-default-rtdb.firebaseio.com`.
5. Em `js/jogos.js`, cole o endereço em `const CONTADOR = "";`, entre as aspas, e envie para o GitHub.

Esse endereço pode ficar público: as regras só deixam somar de um em um.

O que cada número conta:

- **Online agora:** quem está com o portal aberto. Quem já entrou em um jogo sai da conta.
- **Já testaram:** quem abriu pelo menos um jogo pelo portal. Conta uma vez por navegador.
- **Jogadas:** quantas vezes cada jogo foi aberto pelo portal, somando todo mundo. A mesma pessoa conta uma vez a cada meia hora por jogo.

Para zerar ou corrigir um número, edite na aba Dados do Firebase.

As **curtidas** usam o mesmo banco. Se elas não aparecerem, publique de novo as regras na aba Regras do Firebase.

## Pódio

O pódio é de cada pessoa, e não de todo mundo junto. Primeiro vêm os jogos que ela curtiu; entre eles, e depois deles, os que ela mais jogou pelo portal. Isso fica guardado só no navegador dela: em outro aparelho, ou se ela limpar os dados do site, o pódio começa de novo. Quem entra pela primeira vez vê a ordem de `js/jogos.js`, sem troféus.

## Outras coisas do portal

- **Novo:** a linha `lancado: "2026-12-24"` mostra a etiqueta por 14 dias e depois ela some sozinha.
- **Jogo que dorme no Render:** a linha `acorda` tem o endereço de uma imagem do próprio jogo. A aba nova passa por `abrir.html`, que espera ela abrir, mostra "Ligando" e só então entra no jogo.
- **Aba nova:** todo jogo abre em outra aba do navegador, e o portal continua aberto.
- **Capa do link:** é o `capa.jpg` (1200 × 630). O WhatsApp guarda a capa antiga por um tempo; mandar o link com `?2` no fim costuma forçar a nova.
- **Aplicativo:** o nome e o ícone ficam em `app.webmanifest` e na pasta `icones/`. O `sw.js` sempre busca a versão nova do site.

## Versão dos jogos

A versão sobe sozinha: cada commit na `master` do jogo soma 1. Ela aparece no portal e na tela inicial do jogo. Quem lê o GitHub é o `js/versao.js`, que os jogos também usam; se mudar o nome ou o lugar dele, a versão some de dentro dos jogos.

Jogo novo: ponha `repo` em `js/jogos.js` e, no menu do jogo, `<versao-tito jogo="nome-do-repo"></versao-tito>` com `<script async src="https://enosgomes.github.io/tito-games/js/versao.js"></script>` antes de `</body>`.

O Vigilanche está no itch.io: troque `versao` e `atualizado` à mão em `js/jogos.js`.

## Acesso antecipado por Pix

Um jogo pode abrir primeiro só para quem ajudou com um Pix. Hoje está desligado, porque a chave Pix foi retirada do site. Para usar, preencha `chave` e `nome` em `const PIX`, no `js/jogos.js`.

Uma vez só:

1. Abra `liberar.html` no site, em **Primeira vez**, e clique em **Criar senha e regras**. Guarde a senha.
2. Copie as regras e cole no Firebase, em Realtime Database, aba **Regras**, no lugar das antigas. Clique em **Publicar**.

Não cole mais o `contador-regras.json` direto: ele vem sem a sua senha, e aí ninguém consegue ser liberado.

Para cada jogo: ponha `antecipado: "2027-01-10"` no bloco dele em `js/jogos.js`. Nesse dia ele abre para todo mundo sozinho. O valor fica em `ACESSO`, no mesmo arquivo (0 = a pessoa escolhe).

Quando chegar um Pix: veja o código de 8 letras e números na mensagem ou no identificador, abra `liberar.html` e libere. O jogo abre para a pessoa em até 30 segundos. Um código libera todos os jogos antecipados.

Limites: o Pix não é conferido sozinho, porque a chave é pessoal. E a trava é só do portal: quem já tiver o link direto do jogo entra.

## Jogos secretos

O botão "Código secreto", ao lado de "Pausar prévias", mostra os jogos secretos para quem tem o código. O aparelho lembra. Para tirar, clique de novo no botão e em "Esconder jogos secretos".

- Os textos e as imagens ficam embaralhados na pasta `segredos/`. O código não fica no projeto: anote.
- Para esconder mais um jogo, com o mesmo código: coloque ele normalmente em `js/jogos.js` e, antes de enviar, rode `node ferramentas/segredo.mjs guardar chave-do-jogo`. Se ele nunca passou pelo GitHub aberto, nem o histórico mostra.
- Para trocar o código: `node ferramentas/segredo.mjs trocar`. Os aparelhos que já tinham aberto perdem o acesso.
- As partidas e curtidas dos secretos ficam só no aparelho, porque os contadores são públicos.
- O portal esconde a máquina, não o jogo: quem tem o endereço direto consegue abrir. Para fechar isso, o próprio jogo precisa pedir o código.

## Futebol e Vôlei

O Futebol é o projeto `travinha`, e o Vôlei é o projeto `volei`, cada um com seu endereço no Render. Não mexa no `chave` do Futebol: ele guarda as jogadas e curtidas do antigo Bola na Rua.

## Painel de controle

Abra `painel.html` no endereço do portal. Ele mostra pessoas, salas, quanto ainda cabe em cada jogo e as horas grátis do Render. Nenhuma página do portal aponta para ele, mas ele não tem senha: quem souber o endereço consegue ver os totais.

- Conferir um jogo que está dormindo não o acorda. O botão "Acordar e ver" acorda e gasta horas.
- As horas usadas são digitadas por você, copiadas da página de cobrança do Render, e ficam salvas só naquele navegador.
- Cada servidor precisa ter as rotas `/status` e `/robots.txt`. Para incluir um jogo novo, coloque-o na lista do começo de `js/painel.js`.

## Mudar o nome e as cores

- Nome: procure por "Tito Games" no `index.html`. O ícone da aba é o `icone.svg`.
- Cores: estão no começo do `css/estilo.css`, um bloco para o modo escuro e outro para o claro.
- Links do rodapé (GitHub, itch.io, Instagram): no fim do `js/jogos.js`.

As fontes em `fonts/` (Unbounded, Onest, Lilita One e Patrick Hand) têm licença aberta SIL OFL. O QR Code usa a biblioteca qrcode-generator, de Kazuhiko Arase, licença MIT.
