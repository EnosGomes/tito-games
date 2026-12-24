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

const destaques = {
  controle: '<rect x="7" y="1" width="10" height="22" rx="4"/><circle cx="12" cy="7.5" r="2.4"/><path d="M10.5 14h3M10.5 18h3"/>',
  pessoas: '<circle cx="8.5" cy="7.5" r="4"/><path d="M1.5 21c0-10 14-10 14 0M15.5 3.8a4 4 0 0 1 0 7.4M18.5 14.5c2.5 1 4 3.2 4 6.5"/>'
};

const maquina = (j, i) => {
  const url = endereco(j.link);
  return `<article class="maq" data-i="${i}" style="--c:${limpo(j.cor || "#8b3dff")};--t:${limpo(j.tinta || "#fff")}">
    <h2 class="letreiro ${limpo(j.letra || "larga")}">${limpo(j.nome)}${j.subnome ? ` <small>${limpo(j.subnome)}</small>` : ""}</h2>
    <div class="tela"><img src="${limpo(j.previa)}" data-gif="${limpo(j.previa)}" data-parada="${limpo(j.parada || j.previa)}" alt="Prévia do jogo ${limpo(j.nome)}" width="480" height="360"></div>
    <div class="painel">${painel}</div>
    <div class="corpo">
      <p>${limpo(j.descricao)}</p>
      ${j.destaque ? `<p class="destaque"><svg viewBox="0 0 24 24" aria-hidden="true">${destaques[j.iconeDestaque] || destaques.controle}</svg>${limpo(j.destaque)}</p>` : ""}
      <ul><li>${limpo(j.jogadores)}</li><li>${limpo(j.controle)}</li></ul>
      ${compat(j.roda)}
      ${url ? `<a class="jogar" href="${limpo(url)}" aria-label="Jogar ${limpo(j.nome)}">Jogar</a>`
            : `<button class="jogar breve" type="button" aria-label="${limpo(j.nome)}, em breve">Em breve</button>`}
    </div></article>`;
};
const proxima = `<article class="maq desligada" style="--c:#8b3dff;--t:#fff">
    <h2 class="letreiro larga">Próximo jogo</h2>
    <div class="tela"><svg viewBox="0 0 480 360" aria-hidden="true"><rect width="480" height="360" fill="#1d0d3a"/>
      <g fill="none" stroke="#3b1f73" stroke-width="4"><path d="M0 60h480M0 120h480M0 180h480M0 240h480M0 300h480M60 0v360M120 0v360M180 0v360M240 0v360M300 0v360M360 0v360M420 0v360"/></g>
      <g class="rosto" transform="translate(110 42) scale(5.4)"><g class="curva" fill="none" stroke="#8b3dff" stroke-width="3.4" stroke-linecap="round"><path d="M23 11c-3-6 3-11 7-7 2.5 3-2 6-4 3"/></g><g fill="#8b3dff"><circle cx="6.5" cy="28" r="5"/><circle cx="41.5" cy="28" r="5"/><circle cx="24" cy="27.5" r="18"/></g><g class="olhos"><circle cx="16.5" cy="25" r="5.5" fill="#fff"/><circle cx="31.5" cy="25" r="5.5" fill="#fff"/><circle cx="17.5" cy="25.5" r="3" fill="#150728"/><circle cx="30.5" cy="25.5" r="3" fill="#150728"/></g><path d="M15 33.5c3-2.6 6-1 9-1s6-1.6 9 1c2.5 2.2 1 6-2 6H17c-3 0-4.5-3.8-2-6z" fill="#ffd23f"/><circle cx="24" cy="41.5" r="4.3" fill="none" stroke="#fff" stroke-width="2.6"/><circle cx="24" cy="36.5" r="3" fill="#e3122a"/></g></svg></div>
    <div class="painel">${painel}</div>
    <div class="corpo"><p>Esta máquina ainda está em montagem. O próximo jogo entra aqui.</p></div></article>`;

$("maquinas").innerHTML = JOGOS.map(maquina).join("") + (MOSTRAR_PROXIMO ? proxima : "");
const cartas = [...document.querySelectorAll(".maq[data-i]")];

/* ---------- filtros e busca ---------- */
const tipos = ["Todos", ...new Set(JOGOS.flatMap(j => j.tipos || []))];
let tipo = "Todos";
$("filtros").innerHTML = tipos.map(t => `<button type="button" aria-pressed="${t === tipo}">${limpo(t)}</button>`).join("");
$("buscaCaixa").hidden = JOGOS.length < 6;   /* a busca só aparece com 6 jogos ou mais */
function filtrar() {
  const q = simples($("busca").value.trim());
  let n = 0;
  cartas.forEach(c => {
    const j = JOGOS[c.dataset.i];
    const ok = (tipo === "Todos" || (j.tipos || []).includes(tipo)) && simples(`${j.nome} ${j.subnome || ""} ${j.descricao} ${(j.tipos || []).join(" ")}`).includes(q);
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
let parado = ler("tito-pausa") === "sim" || (ler("tito-pausa") === null && quieto.matches);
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
  const op = cartas.filter(c => !c.hidden);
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

/* ---------- seção em grupo e rodapé ---------- */
const nomes = JOGOS.filter(j => j.celulares).map(j => j.nome);
$("onde").textContent = nomes.length ? `Funciona assim em ${new Intl.ListFormat("pt-BR").format(nomes)}.` : "";
$("juntos").hidden = !nomes.length;
document.querySelector('nav a[href="#juntos"]').hidden = !nomes.length;
$("redes").innerHTML = Object.entries(REDES).filter(([, l]) => endereco(l)).map(([n, l]) => `<a href="${limpo(l)}">${limpo(n)}</a>`).join("");
/* desenho decorativo no formato de um QR Code; não leva a lugar nenhum */
let qr = "", s = 7;
for (let y = 0; y < 17; y++) for (let x = 0; x < 17; x++) {
  s = (s * 73 + 41) % 1009;
  const canto = (x < 6 || x > 10) && (y < 6 || y > 10) && !(x > 10 && y > 10);
  const cx = x > 10 ? x - 12 : x, cy = y > 10 ? y - 12 : y;
  const liga = canto ? cx >= 0 && cy >= 0 && cx < 5 && cy < 5 && (cx % 4 === 0 || cy % 4 === 0 || (cx === 2 && cy === 2)) : s % 2;
  if (liga) qr += `<rect x="${124 + x * 7.6}" y="${73 + y * 7.6}" width="7.7" height="7.7"/>`;
}
$("qr").innerHTML = qr;
}
