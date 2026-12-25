{
/* Jogos com servidor. Jogo novo precisa ter as rotas /status e /robots.txt. */
const SERVIDORES = [
  { nome: "Ludo Faísca", base: "https://ludo-faisca.onrender.com", cor: "#ff6433", tinta: "#2b0a02" },
  { nome: "Stop", base: "https://stop-enos.onrender.com", cor: "#e3122a", tinta: "#fff" },
  { nome: "Acerte o Desenho", base: "https://traco-torto.onrender.com", cor: "#f2b134", tinta: "#1d1d2c" }
];
const HORAS_MES = 750;

const $ = id => document.getElementById(id);
const limpo = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const num = n => Number(n).toLocaleString("pt-BR", { maximumFractionDigits: 1 });
const plural = (n, um, varios) => `${num(n)} ${n === 1 ? um : varios}`;
const dormir = ms => new Promise(r => setTimeout(r, ms));
const buscar = (url, ms) => fetch(url, { cache: "no-store", credentials: "omit", signal: AbortSignal.timeout(ms) });
const situacao = SERVIDORES.map(() => ({ tipo: "conferindo" }));

/* Pergunta primeiro ao /robots.txt: com o jogo dormindo, quem responde é o
   Render, sem acordar o servidor. Só o jogo ligado manda a marca "# jogo ligado". */
async function conferir(i) {
  const { base } = SERVIDORES[i];
  try {
    const r = await buscar(`${base}/robots.txt`, 10000);
    if (!r.ok || !(await r.text()).startsWith("# jogo ligado")) throw 0;
    const s = await buscar(`${base}/status`, 10000);
    if (!s.ok) throw 0;
    situacao[i] = { tipo: "ligado", dados: await s.json() };
  } catch (e) { situacao[i] = { tipo: "dormindo" } }
}
async function acordar(i) {
  situacao[i] = { tipo: "acordando" }; desenhar();
  for (const fim = Date.now() + 150000; Date.now() < fim;) {
    try {
      const s = await buscar(`${SERVIDORES[i].base}/status`, 90000);
      if (s.ok) { situacao[i] = { tipo: "ligado", dados: await s.json() }; desenhar(); agendar(); return }
    } catch (e) {}
    await dormir(5000);
  }
  situacao[i] = { tipo: "falhou" }; desenhar();
}

const medida = (nome, valor, limite, resto, unidade = "") => {
  const p = limite ? valor / limite : 0;
  return `<div class="medida"><span>${nome}</span><strong>${num(valor)}${unidade}${limite ? ` de ${num(limite)}${unidade}` : ""}</strong>
    ${limite ? `<div class="trilho"><i class="${p >= .8 ? "alto" : ""}" style="width:${Math.min(100, p * 100)}%"></i></div>` : ""}${resto ? `<small>${resto}</small>` : ""}</div>`;
};
const tempo = s => s < 3600 ? `${Math.max(1, Math.round(s / 60))} min` : `${Math.floor(s / 3600)} h ${Math.round(s % 3600 / 60)} min`;

function quadro(j, i) {
  const s = situacao[i];
  let corpo;
  if (s.tipo === "ligado") {
    const { salas, pessoas, maquina: m, controles } = s.dados;
    const uso = Math.max(m.cpu, m.memoriaMB / m.memoriaLimiteMB, salas.limite ? salas.abertas / salas.limite : 0);
    const [classe, frase] = uso >= .95 ? ["cheio", "No limite"] : uso >= .7 ? ["atencao", "Enchendo"] : ["livre", "Ligado, com folga"];
    const pesado = Math.max(m.cpu, m.memoriaMB / m.memoriaLimiteMB) >= .8;
    const maisSalas = salas.limite ? Math.max(0, salas.limite - salas.abertas) : null, maisGente = pessoas.limite ? Math.max(0, pessoas.limite - pessoas.agora) : null;
    corpo = `<p class="estado ${classe}">${frase}</p>
      ${medida("Pessoas", pessoas.agora, pessoas.limite, maisGente === null ? "" : `${maisGente === 1 ? "Cabe" : "Cabem"} mais ${plural(maisGente, "pessoa", "pessoas")}`)}
      ${medida("Salas", salas.abertas, salas.limite, maisSalas === null ? "" : `${maisSalas === 1 ? "Cabe" : "Cabem"} mais ${plural(maisSalas, "sala", "salas")}, até ${num(pessoas.porSala)} pessoas em cada`)}
      ${medida("Processador", Math.round(m.cpu * 100), 100, pesado ? "Servidor quase no limite: pode travar antes de encher as salas" : "", "%")}
      ${medida("Memória", m.memoriaMB, m.memoriaLimiteMB, "", " MB")}
      ${controles && controles.jogos ? `<p>${plural(controles.jogos, "jogo local usa", "jogos locais usam")} ${plural(controles.celulares, "celular", "celulares")} como controle.</p>` : ""}
      <p>Ligado há ${tempo(m.ligadoHaSegundos)}</p>`;
  } else if (s.tipo === "dormindo") {
    corpo = `<p class="estado">Dormindo ou fora do ar</p><p>Dormindo, ninguém está jogando e nenhuma hora é gasta.</p>
      <p>Para ver a capacidade é preciso acordar o jogo, o que gasta pelo menos 15 minutos das horas.</p><button type="button" data-i="${i}">Acordar e ver</button>`;
  } else if (s.tipo === "falhou") {
    corpo = `<p class="estado cheio">Não respondeu</p><p>Veja no Render se o jogo está suspenso ou com erro. Se as horas do mês acabaram, ele volta no dia 1º.</p><button type="button" data-i="${i}">Tentar de novo</button>`;
  } else corpo = `<p class="estado">${s.tipo === "acordando" ? "Acordando, leva cerca de 1 minuto" : "Conferindo"}</p>`;
  return `<article class="quadro" style="--c:${j.cor};--t:${j.tinta}"><h3>${limpo(j.nome)}</h3><div>${corpo}</div></article>`;
}

function desenhar() {
  const on = situacao.filter(s => s.tipo === "ligado");
  $("tPessoas").textContent = num(on.reduce((n, s) => n + s.dados.pessoas.agora, 0));
  $("tSalas").textContent = num(on.reduce((n, s) => n + s.dados.salas.abertas, 0));
  $("tLigados").textContent = num(on.length);
  $("quadros").innerHTML = SERVIDORES.map(quadro).join("");
}

/* Só se atualiza sozinho enquanto há gente jogando. Sem ninguém, perguntar
   de novo manteria o jogo acordado e gastaria horas à toa. */
let relogio, ocupado = false;
const temGente = () => situacao.some(s => s.tipo === "ligado" && s.dados.pessoas.agora > 0);
function agendar() {
  clearTimeout(relogio);
  const vivo = temGente() && !document.hidden;
  $("quando").textContent = `Conferido às ${new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}. ${vivo ? "Atualiza sozinho enquanto houver gente jogando." : "Toque em Atualizar para conferir de novo."}`;
  if (vivo) relogio = setTimeout(() => atualizar(true), 20000);
}
async function atualizar(automatico) {
  if (ocupado) return;
  ocupado = true; $("atualizar").disabled = true;
  await Promise.all(situacao.map((s, i) => {
    if (s.tipo === "acordando") return;
    if (automatico && !(s.tipo === "ligado" && s.dados.pessoas.agora > 0)) return;   /* não segura acordado quem está vazio */
    return conferir(i);
  }));
  ocupado = false; $("atualizar").disabled = false;
  desenhar(); agendar();
}
$("atualizar").onclick = () => atualizar(false);
$("quadros").onclick = e => { const b = e.target.closest("button[data-i]"); if (b) acordar(+b.dataset.i) };
document.addEventListener("visibilitychange", () => { if (document.hidden) clearTimeout(relogio); else if (temGente()) atualizar(true) });

/* ---------- horas do mês ---------- */
const mes = () => { const d = new Date(); return `${d.getUTCFullYear()}-${d.getUTCMonth() + 1}` };
const ler = () => { try { const h = JSON.parse(localStorage.getItem("tito-horas")); return h && h.mes === mes() && Number.isFinite(h.usadas) ? h : null } catch (e) { return null } };
function horas() {
  const h = ler();
  if (!h) { $("resumo").innerHTML = `<b>${HORAS_MES} horas por mês</b><p>É o total para todos os jogos juntos. Preencha as horas usadas para ver quanto ainda resta e se vai dar até o fim do mês.</p>`; return }
  $("usadas").value = h.usadas;
  const resta = Math.max(0, HORAS_MES - h.usadas), d = new Date(h.em);
  const passados = (d - Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1)) / 864e5;
  const faltam = Math.max(.04, (Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1) - d) / 864e5);
  const ritmo = passados >= .5 ? h.usadas / passados : 0, dura = ritmo ? resta / ritmo : Infinity;
  const previsao = !resta ? "Acabaram. O Render suspende os jogos grátis até o dia 1º."
    : !ritmo ? "O mês acabou de começar. Atualize esse número amanhã para ver a previsão."
    : dura >= faltam ? "No ritmo atual, dá até o fim do mês."
    : `No ritmo atual, acaba por volta do dia ${new Date(d.getTime() + dura * 864e5).toLocaleDateString("pt-BR", { day: "numeric", month: "long" })}.`;
  $("resumo").innerHTML = `<b>Restam ${num(resta)} horas</b><div class="trilho"><i class="${h.usadas >= HORAS_MES * .8 ? "alto" : ""}" style="width:${Math.min(100, h.usadas / HORAS_MES * 100)}%"></i></div>
    <p>${previsao}</p>${resta ? `<p>Você pode gastar até ${num(Math.min(24 * SERVIDORES.length, resta / faltam))} horas por dia, somando os ${SERVIDORES.length} jogos.</p>` : ""}<p>Número informado em ${d.toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}.</p>`;
}
$("fHoras").onsubmit = e => {
  e.preventDefault();
  const v = $("usadas").valueAsNumber;
  if (!Number.isFinite(v)) return;
  try { localStorage.setItem("tito-horas", JSON.stringify({ mes: mes(), usadas: Math.min(HORAS_MES, Math.max(0, v)), em: Date.now() })) } catch (x) {}
  horas();
};
horas(); desenhar(); atualizar(false);
}
