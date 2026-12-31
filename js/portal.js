{
const $ = id => document.getElementById(id);
const raiz = document.documentElement;
const quieto = matchMedia("(prefers-reduced-motion: reduce)");
const guardar = (k, v) => { try { localStorage.setItem(k, v) } catch (e) {} };
const ler = k => { try { return localStorage.getItem(k) } catch (e) { return null } };
const limpo = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const simples = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const endereco = l => /^https?:\/\//i.test(l || "") ? l : "";

/* ---------- modo claro e escuro ---------- */
function pintarModo() {
  const claro = raiz.dataset.modo === "claro";
  $("modoTxt").textContent = claro ? "Modo escuro" : "Modo claro";
  $("modo").setAttribute("aria-label", claro ? "Mudar para o modo escuro" : "Mudar para o modo claro");
}
$("modo").onclick = () => {
  raiz.dataset.modo = raiz.dataset.modo === "claro" ? "escuro" : "claro";
  guardar("tito-modo", raiz.dataset.modo);
  pintarModo();
};
pintarModo();

/* ---------- pódio de cada pessoa ---------- */
const num = n => Number(n).toLocaleString("pt-BR");
const chaveDe = j => j.chave || simples(j.nome).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
let jogadas = {}, lugares = {}, parado = ler("tito-pausa") === "sim" || (ler("tito-pausa") === null && quieto.matches);

/* ---------- máquinas ---------- */
const painel = `<svg class="comandos" viewBox="0 0 240 46" aria-hidden="true">
  <ellipse cx="52" cy="34" rx="22" ry="8" fill="#0006"/><g class="manche"><path d="M52 33V13" stroke="#cfc4e6" stroke-width="6" stroke-linecap="round"/><circle cx="52" cy="11" r="10" fill="var(--c)"/><circle cx="49" cy="8" r="3" fill="#fff9"/></g>
  ${[[134, 28], [166, 19], [198, 25]].map(([x, y], i) => `<g><ellipse cx="${x}" cy="${y + 4}" rx="12" ry="8" fill="#0006"/><ellipse class="bt b${i}" cx="${x}" cy="${y}" rx="12" ry="8" fill="${["#ffd23f", "var(--c)", "#fff"][i]}"/></g>`).join("")}</svg>`;

const icones = {
  "PC": '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
  "TV": '<rect x="2" y="7" width="20" height="13" rx="2"/><path d="M7 2l5 5 5-5"/>',
  "Celular": '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
  "Tablet": '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M10 17.5h4"/>',
  "Navegador": '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2c-7 6-7 14 0 20M12 2c7 6 7 14 0 20"/>'
};
const compat = r => (r || []).length ? `<ul class="roda" aria-label="Compatível com">${r.map(n => `<li><svg viewBox="0 0 24 24" aria-hidden="true">${icones[n] || ""}</svg>${limpo(n)}</li>`).join("")}</ul>` : "";

/* com o que se joga */
const jeitos = {
  remoto: ["Controle remoto da TV", '<rect x="7" y="1" width="10" height="22" rx="4"/><circle cx="12" cy="7.5" r="2.4"/><path d="M10.5 14h3M10.5 18h3"/>'],
  celular: ["Celular vira controle", '<rect x="6" y="1.5" width="12" height="21" rx="3"/><path d="M9 12h6M12 9v6"/>'],
  joystick: ["Controle de videogame", '<path d="M7 6h10a5 5 0 0 1 5 4.5l.6 5a3 3 0 0 1-5.4 2L15.5 15h-7l-1.7 2.5a3 3 0 0 1-5.4-2l.6-5A5 5 0 0 1 7 6z"/><path d="M8 9v3.5M6.2 10.7h3.6M16 9.5v.1M17.8 11.7v.1"/>'],
  wii: ["Controle do Wii, no computador", '<rect x="7.5" y="1" width="9" height="22" rx="2.5"/><path d="M12 4v4M10 6h4M12 18.5v.1M12 20.6v.1"/><circle cx="12" cy="12" r="1.3"/>'],
  virtual: ["Controles na tela do celular ou tablet", '<rect x="1.5" y="5" width="21" height="14" rx="3"/><circle cx="7.5" cy="12" r="2.6"/><circle cx="17.5" cy="10" r=".8"/><circle cx="15.5" cy="14" r=".8"/>'],
  teclado: ["Teclado", '<rect x="1.5" y="5" width="21" height="14" rx="3"/><path d="M5.5 9.5v.1M9.5 9.5v.1M13.5 9.5v.1M17.5 9.5v.1M7.5 14.5h9"/>'],
  camera: ["Seu corpo, na frente da câmera", '<rect x="1.5" y="6" width="14.5" height="12" rx="3"/><path d="M16 10.5l6.5-3.5v10L16 13.5z"/>'],
  mouse: ["Mouse", '<rect x="6" y="1.5" width="12" height="21" rx="6"/><path d="M12 6v4"/>'],
  toque: ["Toque na tela", '<path d="M9 12V5a2 2 0 0 1 4 0v6l5 1.3a2.5 2.5 0 0 1 1.9 2.9L19 22h-8l-5-6.5a1.8 1.8 0 0 1 2.7-2.3z"/>']
};
const desenho = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
/* a frase que diz, sem rodeio, o que precisa ter na mão */
function avisos(j) {
  const tv = j.tv || [];
  const l = [];
  if (tv.includes("remoto")) l.push(["remoto", "Funciona com o controle remoto da TV"]);
  if (tv.includes("celular")) l.push(["celular", "O celular vira controle"]);
  if (tv.length === 1 && tv[0] === "joystick") l.push(["joystick", "Na TV, só com controle de videogame"]);
  if ((j.controles || []).includes("camera")) l.push(["camera", "Jogue com o corpo, usando a câmera"]);
  if ((j.controles || []).includes("virtual")) l.push(["virtual", "No celular e tablet, controles na tela"]);
  return l.map(([k, t]) => `<li class="${k}">${desenho(jeitos[k][1])}${t}</li>`).join("");
}
const nivelBarras = { "Fácil": 1, "Médio": 2, "Difícil": 3 };
const nivel = (n, extra = "") => nivelBarras[n] ? `<p class="nivel n${nivelBarras[n]} ${extra}"><svg viewBox="0 0 20 16" aria-hidden="true">${[1, 2, 3].map(k => `<rect x="${k * 7 - 7}" y="${15 - k * 5}" width="5" height="${k * 5}" rx="1.5" opacity="${k <= nivelBarras[n] ? 1 : .3}"/>`).join("")}</svg><span class="so-leitor">Dificuldade: </span>${n}</p>` : "";
/* offline vale para todos, a não ser que o jogo diga offline: false */
const modos = j => [...(j.offline === false ? [] : ["Offline"]), ...(j.online ? ["Online"] : [])];
const rede = (j, extra = "") => modos(j).map(m => `<p class="nivel ${m === "Online" ? "on" : "off"} ${extra}"><svg viewBox="0 0 20 16" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M2 6c5-5 11-5 16 0M5.5 9.5c3-3 6-3 9 0"/>${m === "Online" ? "" : '<path d="M4 15L16 1"/>'}</g><circle cx="10" cy="13.4" r="1.9"/></svg>${m}</p>`).join("");
const trofeu = n => `<svg viewBox="0 0 48 52" aria-hidden="true"><path d="M11 9H3c0 11 4 16 11 17M37 9h8c0 11-4 16-11 17" fill="none" stroke="var(--m2)" stroke-width="4.5"/><path d="M10 3h28v14c0 10-6 16-14 16S10 27 10 17z" fill="var(--m1)"/><path d="M15 3h5v27c-4-2-5-7-5-12z" fill="#fff" opacity=".45"/><path d="M21 33h6v7h-6z" fill="var(--m2)"/><rect x="13" y="40" width="22" height="9" rx="2.5" fill="var(--m2)"/><text x="24" y="24.5" text-anchor="middle" font-size="19" font-weight="900" fill="#2a1602">${n}</text></svg>`;
const botao = (j, url) => trancado(j) ? `<button class="jogar antes" type="button" aria-haspopup="dialog" aria-label="Acesso antecipado a ${limpo(j.nome)}">Acesso antecipado</button>` : url ? `<a class="jogar" href="${limpo(url)}" target="_blank" rel="noopener" aria-label="Jogar ${limpo(j.nome)}, abre em outra aba">Jogar</a>`
  : `<button class="jogar breve" type="button" aria-label="${limpo(j.nome)}, em breve">Em breve</button>`;

/* ---------- acesso antecipado ----------
   Um jogo com "antecipado" em jogos.js abre primeiro para quem ajudou com um Pix.
   Com uma data, ele abre para todo mundo sozinho quando o dia chega. */
const ALFABETO = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const eCodigo = c => /^[A-HJKMNP-Z2-9]{8}$/.test(c || "");
let liberado = eCodigo(ler("tito-acesso"));
const abreEm = j => { const [a, m, d] = String(j.antecipado || "").split("-").map(Number); return a && m && d ? new Date(a, m - 1, d) : null };
const antecipado = j => { if (!j.antecipado || !Contador.ligado || !PIX.chave) return false; const d = abreEm(j); return d ? Date.now() < d : true };
const trancado = j => antecipado(j) && !liberado;
const quandoAbre = j => { const d = abreEm(j); return d ? `Abre para todo mundo em ${d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })}` : "Aberto só para quem ajudou" };

/* "Novo" some sozinho 14 dias depois do lançamento */
const eNovo = j => { const [a, m, d] = String(j.lancado || "").split("-").map(Number); const t = a ? Date.now() - new Date(a, m - 1, d) : -1; return t >= 0 && t < 14 * 864e5 };
const curtir = (j, extra = "") => `<button class="curtir ${extra}" type="button" data-curtir="${chaveDe(j)}" aria-pressed="false" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21C5 15.5 2 12 2 8a5.3 5.3 0 0 1 10-2.5A5.3 5.3 0 0 1 22 8c0 4-3 7.5-10 13z"/></svg><span></span></button>`;

/* a versão vem do GitHub (js/versao.js); o Vigilanche, do itch.io, tem número fixo em jogos.js */
const versoes = {};
const maquina = (j, i) => `<article class="maq" data-i="${i}" style="--c:${limpo(j.cor || "#8b3dff")};--t:${limpo(j.tinta || "#fff")}">
    <div class="topoMaq${modos(j).length > 1 ? " dois" : ""}">${rede(j)}${nivel(j.nivel)}</div>
    <h2 class="letreiro ${limpo(j.letra || "larga")}">${limpo(j.nome)}${j.subnome ? ` <small>${limpo(j.subnome)}</small>` : ""}</h2>
    <div class="tela">${antecipado(j) ? '<p class="novo cedo">Antecipado</p>' : j.secreto ? '<p class="novo cedo">Secreto</p>' : eNovo(j) ? '<p class="novo">Novo</p>' : ""}<img src="${limpo(j.previa)}" data-gif="${limpo(j.previa)}" data-parada="${limpo(j.parada || j.previa)}" alt="Prévia do jogo ${limpo(j.nome)}" width="480" height="360"></div>
    <div class="painel">${painel}</div>
    <div class="corpo">
      <p>${limpo(j.descricao)}</p>
      <ul class="avisos" aria-label="Como controlar">${avisos(j)}</ul>
      <p class="gente">${limpo(j.jogadores)}</p>
      <p class="versao" data-versao="${chaveDe(j)}" hidden></p>
      ${antecipado(j) ? `<p class="quandoAbre">${quandoAbre(j)}</p>` : ""}
      ${compat(j.roda)}
      ${botao(j, endereco(j.link))}
      <div class="pe">${curtir(j)}<button class="mais" type="button" aria-haspopup="dialog" aria-label="Ver detalhes de ${limpo(j.nome)}">Ver detalhes</button></div>
    </div></article>`;

/* a tela de detalhes, usada ao passar o mouse e no botão "Ver detalhes" */
function ficha(i, id) {
  const j = JOGOS[i], n = jogadas[chaveDe(j)] || 0, l = lugares[i], v = Contador.vezes(chaveDe(j));
  return `<div class="fichaTopo" style="--c:${limpo(j.cor)};--t:${limpo(j.tinta)}">
      <h2 ${id ? `id="${id}"` : ""} class="${limpo(j.letra || "larga")}">${limpo(j.nome)}${j.subnome ? ` <small>${limpo(j.subnome)}</small>` : ""}</h2>${id ? `<button type="button" class="fechar" aria-label="Fechar">${desenho('<path d="M5 5l14 14M19 5L5 19"/>')}</button>` : ""}</div>
    <div class="fichaCorpo">
      <img src="${limpo(parado ? j.parada || j.previa : j.previa)}" alt="" width="480" height="360">
      <div class="fichaDados">${nivel(j.nivel, "solta")}${rede(j, "solta")}${antecipado(j) ? `<p class="novo solto cedo">Antecipado</p><p>${quandoAbre(j)}</p>` : j.secreto ? '<p class="novo solto cedo">Secreto</p>' : eNovo(j) ? '<p class="novo solto">Novo</p>' : ""}${l ? `<p class="medalha m${l}">${trofeu(l)}${l}º no seu pódio</p>` : ""}${v ? `<p>Você jogou ${num(v)} ${v === 1 ? "vez" : "vezes"}</p>` : ""}${n ? `<p>${num(n)} ${n === 1 ? "partida" : "partidas"} no total</p>` : ""}${curtir(j, "solta")}<p data-versao="${chaveDe(j)}" ${versoes[chaveDe(j)] ? "" : "hidden"}>${limpo(versoes[chaveDe(j)] || "")}</p></div>
      <p class="sobre">${limpo(j.sobre || j.descricao)}</p>
      ${(j.como || []).length ? `<ul class="como">${j.como.map(c => `<li>${limpo(c)}</li>`).join("")}</ul>` : ""}
      <h3>Dá para jogar com</h3>
      <ul class="jeitos">${(j.controles || []).filter(k => jeitos[k]).map(k => `<li>${desenho(jeitos[k][1])}${jeitos[k][0]}</li>`).join("")}</ul>
      ${(j.tv || []).join() === "joystick" ? `<ul class="avisos"><li>${desenho(jeitos.joystick[1])}Na TV, só com controle de videogame</li></ul>` : ""}
      <p class="gente">${limpo(j.jogadores)}</p>
      ${botao(j, endereco(j.link))}
    </div>`;
}
const proxima = `<article class="maq desligada" style="--c:#8b3dff;--t:#fff">
    <div class="topoMaq"></div>
    <h2 class="letreiro larga">Próximo jogo</h2>
    <div class="tela"><svg viewBox="0 0 480 360" aria-hidden="true"><rect width="480" height="360" fill="#1d0d3a"/>
      <g fill="none" stroke="#3b1f73" stroke-width="4"><path d="M0 60h480M0 120h480M0 180h480M0 240h480M0 300h480M60 0v360M120 0v360M180 0v360M240 0v360M300 0v360M360 0v360M420 0v360"/></g>
      <g class="rosto" transform="translate(110 42) scale(5.4)"><g class="curva" fill="none" stroke="#8b3dff" stroke-width="3.4" stroke-linecap="round"><path d="M23 11c-3-6 3-11 7-7 2.5 3-2 6-4 3"/></g><g fill="#8b3dff"><circle cx="6.5" cy="28" r="5"/><circle cx="41.5" cy="28" r="5"/><circle cx="24" cy="27.5" r="18"/></g><g class="olhos"><circle cx="16.5" cy="25" r="5.5" fill="#fff"/><circle cx="31.5" cy="25" r="5.5" fill="#fff"/><circle cx="17.5" cy="25.5" r="3" fill="#150728"/><circle cx="30.5" cy="25.5" r="3" fill="#150728"/></g><path d="M15 33.5c3-2.6 6-1 9-1s6-1.6 9 1c2.5 2.2 1 6-2 6H17c-3 0-4.5-3.8-2-6z" fill="#ffd23f"/><circle cx="24" cy="41.5" r="4.3" fill="none" stroke="#fff" stroke-width="2.6"/><circle cx="24" cy="36.5" r="3" fill="#e3122a"/></g></svg></div>
    <div class="painel">${painel}</div>
    <div class="corpo"><p>Esta máquina ainda está em montagem. O próximo jogo entra aqui.</p></div></article>`;

$("maquinas").innerHTML = JOGOS.map(maquina).join("") + (MOSTRAR_PROXIMO ? proxima : "");
JOGOS.forEach(j => {
  const k = chaveDe(j), pronta = v => { if (!v) return; versoes[k] = Versao.texto(v); document.querySelectorAll(`[data-versao="${k}"]`).forEach(e => { e.textContent = versoes[k]; e.hidden = false }) };
  if (j.repo) Versao.de(j.repo).then(pronta);
  else if (j.versao) pronta({ numero: j.versao, quando: j.atualizado ? j.atualizado + "T12:00" : "" });
});
const cartas = [...document.querySelectorAll(".maq[data-i]")];

/* o pódio é de cada pessoa: primeiro os jogos que ela curtiu, depois os que ela mais jogou.
   As duas coisas ficam guardadas no navegador dela. Empate segue a ordem de jogos.js. */
function ranquear() {
  lugares = {};
  const nota = c => { const k = chaveDe(JOGOS[c.dataset.i]); return [Contador.curtiu(k) ? 1 : 0, Contador.vezes(k)] };
  const notas = new Map(cartas.map(c => [c, nota(c)]));
  cartas.sort((a, b) => { const x = notas.get(a), y = notas.get(b); return y[0] - x[0] || y[1] - x[1] || a.dataset.i - b.dataset.i });
  const foco = document.activeElement;
  cartas.forEach((c, k) => {
    c.querySelector(".lugar")?.remove();
    if (k < 3 && (notas.get(c)[0] || notas.get(c)[1])) {
      lugares[c.dataset.i] = k + 1;
      c.insertAdjacentHTML("afterbegin", `<p class="lugar m${k + 1}">${trofeu(k + 1)}<span class="so-leitor">${k + 1}º no seu pódio</span></p>`);
    }
  });
  if (cartas.some((c, k) => $("maquinas").children[k] !== c)) { $("maquinas").prepend(...cartas); if (foco && foco !== document.activeElement) foco.focus({ preventScroll: true }) }
}
ranquear();

/* ---------- filtros e busca ---------- */
const tiposDe = j => [...(j.tipos || []), ...(j.online ? ["Online"] : [])];
const tipos = ["Todos", ...new Set(JOGOS.flatMap(j => j.tipos || [])), ...(JOGOS.some(j => j.online) ? ["Online"] : [])];
let tipo = "Todos";
$("filtros").innerHTML = tipos.map(t => `<button type="button" aria-pressed="${t === tipo}">${limpo(t)}</button>`).join("");
$("buscaCaixa").hidden = JOGOS.length < 6;   /* a busca só aparece com 6 jogos ou mais */
function filtrar() {
  const q = simples($("busca").value.trim());
  let n = 0;
  cartas.forEach(c => {
    const j = JOGOS[c.dataset.i];
    const ok = (tipo === "Todos" || tiposDe(j).includes(tipo)) && simples(`${j.nome} ${j.subnome || ""} ${j.descricao} ${j.nivel || ""} ${modos(j).join(" ")} ${(j.tipos || []).join(" ")}`).includes(q);
    c.hidden = !ok; n += ok;
  });
  const fim = document.querySelector(".desligada");
  if (fim) {
    /* não deixa a máquina desligada sozinha em uma fileira */
    const colunas = +getComputedStyle($("maquinas")).getPropertyValue("--col");
    fim.hidden = tipo !== "Todos" || !!q || (colunas > 1 && n % colunas === 0);
  }
  $("vazio").hidden = n > 0;
  $("sortear").disabled = n === 0;
  [...$("filtros").children].forEach((b, i) => b.setAttribute("aria-pressed", tipos[i] === tipo));
}
$("filtros").onclick = e => { const i = [...$("filtros").children].indexOf(e.target.closest("button")); if (i >= 0) { tipo = tipos[i]; filtrar() } };
$("busca").oninput = filtrar;
addEventListener("resize", filtrar);
filtrar();
$("limpar").onclick = () => { tipo = "Todos"; $("busca").value = ""; filtrar() };

/* ---------- pausar prévias ---------- */
function previas() {
  document.querySelectorAll("img[data-gif]").forEach(im => { const s = parado ? im.dataset.parada : im.dataset.gif; if (im.getAttribute("src") !== s) im.src = s });
  raiz.classList.toggle("parado", parado);
  $("pausa").setAttribute("aria-pressed", parado);
  $("pausa").textContent = parado ? "Tocar prévias" : "Pausar prévias";
}
$("pausa").onclick = () => { parado = !parado; guardar("tito-pausa", parado ? "sim" : "nao"); previas() };
previas();

/* ---------- aviso, "em breve" e setas ---------- */
let relogio;
function avisar(t) { $("aviso").textContent = t; $("aviso").classList.add("on"); clearTimeout(relogio); relogio = setTimeout(() => $("aviso").classList.remove("on"), 3200) }
$("maquinas").addEventListener("click", e => { if (e.target.closest(".breve")) avisar(`${JOGOS[e.target.closest(".maq").dataset.i].nome} abre em breve.`) });
$("maquinas").addEventListener("keydown", e => {
  const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
  const bs = cartas.filter(c => !c.hidden).map(c => c.querySelector(".jogar")), i = bs.indexOf(document.activeElement);
  if (d && i >= 0) { e.preventDefault(); bs[(i + d + bs.length) % bs.length].focus() }
});

/* ---------- sortear ---------- */
$("sortear").onclick = async () => {
  const op = cartas.filter(c => !c.hidden && !trancado(JOGOS[c.dataset.i]));
  if (!op.length) return;
  $("sortear").disabled = true;
  const alvo = Math.floor(Math.random() * op.length);
  if (!quieto.matches && op.length > 1) {
    const passos = Math.min(op.length * 3, 14) + 1, ini = ((alvo - passos + 1) % op.length + op.length) % op.length;
    for (let k = 0; k < passos; k++) {
      op.forEach(c => c.classList.remove("acesa"));
      op[(ini + k) % op.length].classList.add("acesa");
      await new Promise(r => setTimeout(r, 70 + k * 16));
    }
  }
  op.forEach(c => c.classList.remove("acesa"));
  const c = op[alvo];
  c.classList.add("acesa");
  c.scrollIntoView({ behavior: quieto.matches ? "auto" : "smooth", block: "nearest" });
  c.querySelector(".jogar").focus({ preventScroll: true });
  avisar(`Deu ${JOGOS[c.dataset.i].nome}!`);
  setTimeout(() => c.classList.remove("acesa"), 3200);
  $("sortear").disabled = false;
};

/* ---------- detalhes: mouse abre ao lado, toque e teclado abrem pelo botão ---------- */
const espiar = $("espiar"), detalhes = $("detalhes");
let aberta = null, abre, fecha;
function esconder() { clearTimeout(abre); clearTimeout(fecha); espiar.hidden = true; aberta?.classList.remove("aberta"); aberta = null; if (refazer && !detalhes.open) reordenar(refazer) }
function mostrar(c) {
  clearTimeout(fecha);
  if (aberta === c || detalhes.open) return;
  aberta?.classList.remove("aberta"); aberta = c; c.classList.add("aberta");
  espiar.innerHTML = ficha(+c.dataset.i); espiar.hidden = false; pintarCurtidas();
  const r = c.getBoundingClientRect(), w = espiar.offsetWidth, h = espiar.offsetHeight, W = raiz.clientWidth;
  const dir = r.right + 6 + w <= W - 8 ? r.right + 6 : r.left - 6 - w >= 8 ? r.left - 6 - w : Math.min(W - w - 8, Math.max(8, r.right - 40));
  espiar.style.left = `${dir}px`;
  espiar.style.top = `${Math.max(10, Math.min(innerHeight - h - 10, r.top + 20))}px`;
}
if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
  cartas.forEach(c => {
    c.addEventListener("pointerenter", e => { if (e.pointerType !== "mouse") return; clearTimeout(fecha); clearTimeout(abre); abre = setTimeout(() => mostrar(c), aberta ? 160 : 380) });
    c.addEventListener("pointerleave", () => { clearTimeout(abre); fecha = setTimeout(esconder, 260) });
  });
  espiar.addEventListener("pointerenter", () => { clearTimeout(fecha); clearTimeout(abre) });
  espiar.addEventListener("pointerleave", () => { fecha = setTimeout(esconder, 200) });
  addEventListener("scroll", () => { if (aberta || abre) esconder() }, { passive: true });
  addEventListener("keydown", e => { if (e.key === "Escape") esconder() });
}
$("maquinas").addEventListener("click", e => {
  const b = e.target.closest(".mais"); if (!b) return;
  esconder();
  detalhes.innerHTML = ficha(+b.closest(".maq").dataset.i, "detNome");
  pintarCurtidas();
  detalhes.showModal();
});
detalhes.addEventListener("click", e => { if (e.target === detalhes || e.target.closest(".fechar")) detalhes.close() });

/* ---------- curtidas ---------- */
let curtidas = null;
function pintarCurtidas() {
  if (!curtidas) return;
  document.querySelectorAll("[data-curtir]").forEach(b => {
    const k = b.dataset.curtir, meu = Contador.curtiu(k), n = Math.max(curtidas[k] || 0, meu ? 1 : 0), nome = JOGOS.find(j => chaveDe(j) === k)?.nome;
    b.hidden = false;
    b.setAttribute("aria-pressed", meu);
    b.setAttribute("aria-label", `Curtir ${nome}, ${num(n)} ${n === 1 ? "curtida" : "curtidas"}`);
    b.lastElementChild.textContent = n ? num(n) : "Curtir";
  });
}
document.addEventListener("click", async e => {
  const b = e.target.closest("[data-curtir]"); if (!b || b.dataset.indo) return;
  const k = b.dataset.curtir, sim = !Contador.curtiu(k);
  b.dataset.indo = 1;
  try {
    await Contador.curtir(k, sim, JOGOS.find(j => chaveDe(j) === k)?.secreto);
    curtidas[k] = Math.max(0, (curtidas[k] || 0) + (sim ? 1 : -1));
    pintarCurtidas(); reordenar(k);
    if (sim) { b.classList.add("pulou"); setTimeout(() => b.classList.remove("pulou"), 500) }
  } catch (x) { avisar("Não deu para registrar a curtida. Tente de novo.") }
  delete b.dataset.indo;
});

/* curtiu: refaz o pódio sem tirar a máquina de onde a pessoa está olhando */
let refazer = "";
function reordenar(k, quieta) {
  if (aberta || detalhes.open) { refazer = k; return }   /* espera fechar os detalhes */
  refazer = "";
  const c = cartas.find(c => chaveDe(JOGOS[c.dataset.i]) === k), y = c?.getBoundingClientRect().top;
  ranquear();
  if (c && !c.hidden) scrollBy({ top: c.getBoundingClientRect().top - y, behavior: "instant" });
  const l = c && lugares[c.dataset.i];
  if (l && !quieta && Contador.curtiu(k)) avisar(`${JOGOS[c.dataset.i].nome} ficou em ${l}º no seu pódio`);
}
detalhes.addEventListener("close", () => { if (refazer) reordenar(refazer) });

/* ---------- continuar de onde parou ---------- */
function continuar() {
  const j = JOGOS.find(x => chaveDe(x) === ler("tito-ultimo") && endereco(x.link) && !trancado(x));
  $("continuar").hidden = !j; if (!j) return;
  $("contImg").src = j.parada || j.previa; $("contNome").textContent = j.nome;
  $("contLink").href = j.link; $("contLink").setAttribute("aria-label", `Continuar em ${j.nome}`);
}
continuar();
addEventListener("pageshow", e => { if (e.persisted) { ranquear(); continuar(); } });

/* ---------- contadores ---------- */
let jogou = "";
const contar = e => {
  const a = e.target.closest("a.jogar"); if (!a || e.button > 1) return;
  const i = a.closest(".maq")?.dataset.i ?? JOGOS.findIndex(j => endereco(j.link) === a.getAttribute("href"));
  const j = JOGOS[i]; if (!j) return;
  Contador.jogou(chaveDe(j), j.secreto); guardar("tito-ultimo", chaveDe(j));
  jogou = chaveDe(j);
  /* jogo que dorme no Render: a aba nova passa por abrir.html, que espera ele ligar */
  if (j.acorda && !j.secreto && e.type === "click" && e.button === 0) { e.preventDefault(); window.open(`abrir.html?jogo=${encodeURIComponent(chaveDe(j))}`, "_blank", "noopener") }
};
document.addEventListener("click", contar);
document.addEventListener("auxclick", contar);
/* o jogo abre em outra aba e o portal continua aqui: na volta, atualiza o pódio e o "Continuar" */
document.addEventListener("visibilitychange", () => { if (document.hidden || !jogou) return; const k = jogou; jogou = ""; continuar(); reordenar(k, true) });
Contador.ouvir(d => {
  if (d.jogadas) jogadas = d.jogadas;
  if (d.curtidas) { curtidas = d.curtidas; pintarCurtidas() }
  if (Number.isFinite(d.online)) $("online").textContent = `${num(d.online)} online agora`;
  if (Number.isFinite(d.testaram)) $("testaram").textContent = d.testaram === 0 ? "Seja a primeira pessoa a testar" : `${num(d.testaram)} ${d.testaram === 1 ? "pessoa já testou" : "pessoas já testaram"} os jogos`;
  $("placar").hidden = !$("online").textContent && !$("testaram").textContent;
});

/* ---------- Pix do acesso antecipado (desligado enquanto PIX.chave estiver vazia) ---------- */
const semAcento = t => simples(t).toUpperCase();
function copiaECola({ chave, nome, cidade, valor, codigo }) {
  const c = (id, v) => id + String(v.length).padStart(2, "0") + v;
  const s = c("00", "01") + c("26", c("00", "br.gov.bcb.pix") + c("01", chave) + (codigo ? c("02", `Tito Games ${codigo}`) : "")) + c("52", "0000") + c("53", "986") + (valor > 0 ? c("54", (+valor).toFixed(2)) : "") + c("58", "BR")
    + c("59", semAcento(nome).slice(0, 25)) + c("60", semAcento(cidade).slice(0, 15)) + c("62", c("05", codigo || "***")) + "6304";
  let crc = 0xFFFF;
  for (const ch of s) { crc ^= ch.charCodeAt(0) << 8; for (let k = 0; k < 8; k++) crc = (crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1) & 0xFFFF }
  return s + crc.toString(16).toUpperCase().padStart(4, "0");
}
async function copiar(t, dito) {
  try { await navigator.clipboard.writeText(t); avisar(dito) }
  catch (e) { avisar("Não deu para copiar. Selecione a chave e copie na mão.") }
}
/* ---------- pedir e usar o acesso antecipado ----------
   O aparelho sorteia um código, que vai dentro do Pix. Quem recebe libera o código
   em liberar.html, e esta página percebe sozinha. */
const comEspaco = c => `${c.slice(0, 4)}-${c.slice(4)}`;
const cedo = JOGOS.filter(antecipado);
if (cedo.length) {
  const d = $("acesso"), reais = ACESSO.valor > 0 ? (+ACESSO.valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) : "";
  let meu = ler("tito-codigo"), olhar;
  if (!eCodigo(meu)) { meu = [...crypto.getRandomValues(new Uint8Array(8))].map(b => ALFABETO[b % ALFABETO.length]).join(""); guardar("tito-codigo", meu) }
  const cola = copiaECola({ ...PIX, valor: ACESSO.valor, codigo: meu }), q = qrcode(0, "M"); q.addData(cola); q.make();
  document.querySelectorAll("#acesso .nomePix").forEach(e => e.textContent = PIX.nome);
  $("acQr").innerHTML = q.createSvgTag({ cellSize: 4, margin: 8, scalable: true });
  $("acCodigo").textContent = comEspaco(meu);
  $("acValor").textContent = reais ? `Faça um Pix de ${reais}` : "Faça um Pix de qualquer valor";
  $("acJogos").textContent = cedo.map(j => j.nome).join(", ").replace(/, ([^,]*)$/, " e $1");
  $("acCola").onclick = () => copiar(cola, "Pix copia e cola copiado. Seu código já vai junto.");
  const conferir = async (c, falar) => {
    if (liberado) return;
    if (!eCodigo(c)) { if (falar) $("acAviso").textContent = "O código tem 8 letras e números. Confira e tente de novo."; return }
    if (falar) $("acAviso").textContent = "Conferindo...";
    try {
      if (await Contador.acesso(c)) { guardar("tito-acesso", c); guardar("tito-pedi", ""); location.reload(); return }
      if (falar) $("acAviso").textContent = c === meu ? "Ainda não foi liberado. Assim que o Pix for conferido, esta página abre o jogo sozinha." : "Este código ainda não foi liberado. Confira se digitou certo.";
    } catch (e) { if (falar) $("acAviso").textContent = "Não deu para conferir agora. Veja a internet e tente de novo." }
  };
  const vigiar = () => { clearInterval(olhar); olhar = setInterval(() => { if (!document.hidden) conferir(meu) }, 30000) };
  const abrirAcesso = () => { esconder(); if (detalhes.open) detalhes.close(); $("acAviso").textContent = ""; d.showModal() };
  document.addEventListener("click", e => { if (e.target.closest(".antes")) abrirAcesso() });
  $("acPaguei").onclick = () => { guardar("tito-pedi", "sim"); vigiar(); conferir(meu, true) };
  $("acForm").onsubmit = e => { e.preventDefault(); conferir($("acOutro").value.toUpperCase().replace(/[^A-Z0-9]/g, ""), true) };
  d.addEventListener("click", e => { if (e.target === d || e.target.closest(".fechar")) d.close() });
  if (!liberado && ler("tito-pedi") === "sim") { conferir(meu); vigiar() }
  /* um acesso cancelado para de valer; sem internet, continua valendo */
  if (liberado) Contador.acesso(ler("tito-acesso")).then(ok => { if (!ok) { guardar("tito-acesso", ""); location.reload() } }).catch(() => {});
}

/* ---------- jogos secretos (js/segredos.js) ---------- */
{
  const d = $("cofre"), diz = t => $("sgAviso").textContent = t, tem = JOGOS.some(j => j.secreto);
  $("segredo").hidden = !Segredos.pode;
  $("segredo").onclick = () => { esconder(); diz(""); $("sgForm").hidden = tem; $("sgAberto").hidden = !tem; d.showModal(); (tem ? $("sgEsconde") : $("sgCod")).focus() };
  $("sgForm").onsubmit = async e => {
    e.preventDefault(); if ($("sgBt").disabled) return;
    $("sgBt").disabled = true; diz("Conferindo...");
    try {
      if (await Segredos.tentar($("sgCod").value.toUpperCase().replace(/[^A-Z0-9]/g, ""))) { try { sessionStorage.setItem("tito-revelou", "sim") } catch (x) {} location.reload(); return }
      diz("Código errado. Confira e tente de novo."); $("sgCod").select();
    } catch (x) { diz("Não deu para conferir agora. Veja a internet e tente de novo.") }
    $("sgBt").disabled = false;
  };
  $("sgEsconde").onclick = () => { Segredos.esquecer(); location.reload() };
  d.addEventListener("click", e => { if (e.target === d || e.target.closest(".fechar")) d.close() });
  let revelou = null; try { revelou = sessionStorage.getItem("tito-revelou"); sessionStorage.removeItem("tito-revelou") } catch (x) {}
  if (revelou) {
    const c = cartas.find(c => JOGOS[c.dataset.i].secreto);
    if (c) { c.scrollIntoView({ block: "center", behavior: "instant" }); c.querySelector(".jogar").focus({ preventScroll: true }); avisar("Código certo! Os jogos secretos apareceram.") }
    else avisar("Código certo, mas os jogos não carregaram. Atualize a página.");
  }
}

/* ---------- instalar como aplicativo ---------- */
let convite = null;
const instalado = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const iPhone = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const toque = matchMedia("(pointer: coarse)").matches;
function oferecer() {
  if (instalado) return;
  $("instRodape").hidden = !convite;
  $("instalar").hidden = !toque || !ler("tito-ultimo") || ler("tito-instalar") === "nao" || !(convite || iPhone);
  if (iPhone && !convite) { $("instBt").hidden = true; $("instTxt").textContent = "Toque em Compartilhar e depois em Adicionar à Tela de Início." }
}
async function instalarApp() {
  if (!convite) return;
  convite.prompt();
  const { outcome } = await convite.userChoice;
  convite = null; $("instRodape").hidden = true; $("instalar").hidden = true;
  if (outcome === "accepted") avisar("Pronto! Procure o Tito na tela inicial.");
}
addEventListener("beforeinstallprompt", e => { e.preventDefault(); convite = e; oferecer() });
addEventListener("appinstalled", () => { $("instalar").hidden = $("instRodape").hidden = true });
$("instBt").onclick = $("instRodape").onclick = instalarApp;
$("instNao").onclick = () => { guardar("tito-instalar", "nao"); $("instalar").hidden = true };
oferecer();
if ("serviceWorker" in navigator && location.protocol === "https:") try { navigator.serviceWorker.register("sw.js").catch(() => {}) } catch (e) {}

/* ---------- rodapé ---------- */
$("redes").innerHTML = Object.entries(REDES).filter(([, l]) => endereco(l)).map(([n, l]) => `<a href="${limpo(l)}">${limpo(n)}</a>`).join("");
}
