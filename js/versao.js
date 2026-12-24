/* Versão de cada jogo, contada sozinha: cada commit na master do jogo soma 1.
   O portal usa Versao.de("travinha"); dentro dos jogos basta colocar
   <versao-tito jogo="travinha"></versao-tito> e carregar este arquivo. */
window.Versao = window.Versao || (() => {
  const DONO = "EnosGomes";
  /* versões que já existiam antes de o jogo ir para o GitHub:
     o Ludo chegou lá na v12 e o Esconde-Esconde na v3 */
  const ANTES = { ludofaisca: 11, esconde: 2 };
  const VALE = 10 * 60e3, pedidos = {};
  const ler = r => { try { return JSON.parse(localStorage.getItem("tito-versao-" + r)) } catch (e) { return null } };
  const guardar = (r, v) => { try { localStorage.setItem("tito-versao-" + r, JSON.stringify(v)) } catch (e) {} };
  async function pedir(url) {
    const c = new AbortController(), t = setTimeout(() => c.abort(), 8000);
    try {
      const r = await fetch(url, { signal: c.signal, credentials: "omit", referrerPolicy: "no-referrer" });
      if (!r.ok) throw Error(r.status);
      return [await r.json(), r.headers];
    } finally { clearTimeout(t) }
  }
  async function buscar(repo) {
    const velho = ler(repo);
    if (velho && Date.now() - velho.visto < VALE && Date.now() >= velho.visto) return velho;
    let v = null;
    try {
      /* um commit por página: o número da última página é o total */
      const [l, h] = await pedir(`https://api.github.com/repos/${DONO}/${repo}/commits?per_page=1`);
      const m = /[?&]page=(\d+)>; rel="last"/.exec(h.get("link") || "");
      v = { n: m ? +m[1] : l.length, quando: l[0].commit.committer.date };
    } catch (e) {
      /* o GitHub limita consultas por internet; aqui vem só o número */
      try {
        const [s] = await pedir(`https://img.shields.io/github/commit-activity/t/${DONO}/${repo}.json`);
        const n = /^\d+$/.test(s.value) ? +s.value : 0;
        if (n) v = { n, quando: velho && velho.n >= n ? velho.quando : "" };
      } catch (e) {}
    }
    if (!v || !(v.n > 0)) return velho;
    if (velho && velho.n > v.n && !v.quando) v = { n: velho.n, quando: velho.quando };
    v.visto = Date.now(); guardar(repo, v);
    return v;
  }
  const de = repo => (pedidos[repo] = pedidos[repo] || buscar(repo).then(v => v && { numero: v.n + (ANTES[repo] || 0), quando: v.quando }));
  function dia(quando) {
    const d = new Date(quando); if (!quando || isNaN(d)) return "";
    const zero = x => new Date(x.getFullYear(), x.getMonth(), x.getDate());
    const n = Math.round((zero(new Date()) - zero(d)) / 864e5);
    return n <= 0 ? "hoje" : n === 1 ? "ontem" : n < 7 ? `há ${n} dias` : "em " + d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
  }
  const texto = v => { const q = dia(v.quando); return `Versão ${v.numero}${q ? `, atualizada ${q}` : ""}` };
  if (window.customElements && !customElements.get("versao-tito")) customElements.define("versao-tito", class extends HTMLElement {
    connectedCallback() { de(this.getAttribute("jogo")).then(v => { if (v) this.textContent = texto(v) }) }
  });
  return { de, texto };
})();
