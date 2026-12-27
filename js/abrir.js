/* Aba nova de um jogo que dorme no plano gratuito do Render. Um arquivo do próprio
   jogo só abre com o servidor ligado, então ele avisa a hora de entrar. */
{
const $ = id => document.getElementById(id);
const chaveDe = j => j.chave || j.nome.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
/* só abre jogo que está em jogos.js, nunca um endereço vindo de fora */
const j = JOGOS.find(j => chaveDe(j) === new URLSearchParams(location.search).get("jogo"));
const respondeu = (j, ms) => /\/saude$/.test(j.acorda) ? fetch(j.acorda, { cache: "no-store", signal: AbortSignal.timeout(ms) }).then(r => r.ok, () => false) : new Promise(ok => {
  const im = new Image(), t = setTimeout(() => fim(false), ms);
  const fim = v => { clearTimeout(t); im.onload = im.onerror = null; if (!v) im.src = ""; ok(v) };
  im.onload = () => fim(true); im.onerror = () => fim(false);
  im.src = `${j.acorda}${j.acorda.includes("?") ? "&" : "?"}t=${Date.now()}`;
});
async function ligar() {
  const inicio = Date.now();
  document.title = `Ligando ${j.nome}`; $("ligTit").textContent = `Ligando ${j.nome}`; $("ligJa").href = j.link;
  const dica = (j.como || [])[Math.floor(Math.random() * (j.como || []).length)];
  if (dica) $("ligDica").textContent = `Dica: ${dica[0].toLowerCase()}${dica.slice(1)}.`;
  setTimeout(() => $("ligando").classList.remove("espera"), 900);   /* jogo já acordado entra direto, sem mostrar a espera */
  while (Date.now() - inicio < 90000) {
    if (await respondeu(j, 20000)) break;
    await new Promise(r => setTimeout(r, 2500));
  }
  location.replace(j.link);   /* passou de 1 minuto e meio: abre do mesmo jeito */
}
if (!j) location.replace("./"); else if (!j.acorda) location.replace(j.link); else ligar();
}
