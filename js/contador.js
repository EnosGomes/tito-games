/* Conta quem está online, quem já testou e quantas vezes cada jogo foi aberto.
   Os números ficam no Realtime Database do Firebase. De cada aparelho só se guarda
   um código sorteado, sem nome nem endereço, apagado quando a pessoa sai do site. */
const Contador = (() => {
  const base = /^https:\/\/[a-z0-9.-]+\.(firebaseio\.com|firebasedatabase\.app)\/?$/i.test(CONTADOR) ? CONTADOR.replace(/\/$/, "") : "";
  const BATIDA = 45000, SUMIU = 110000, REPETE = 30 * 60000;
  const mem = { ler: k => { try { return localStorage.getItem(k) } catch (e) { return null } }, por: (k, v) => { try { localStorage.setItem(k, v) } catch (e) {} } };
  /* o código fica no aparelho: atualizar a página, abrir outra aba ou entrar pelo
     atalho da tela inicial continua sendo a mesma pessoa */
  let eu = mem.ler("tito-eu") || "";
  if (!/^[a-z0-9]{12}$/.test(eu)) { eu = [...crypto.getRandomValues(new Uint8Array(12))].map(b => (b % 36).toString(36)).join(""); mem.por("tito-eu", eu) }
  const url = (c, q = "") => `${base}/${c}.json${q}`;
  const ler = async (c, q) => { const r = await fetch(url(c, q), { cache: "no-store", signal: AbortSignal.timeout(12000) }); if (!r.ok) throw r.status; return r.json() };
  /* POST com o método na URL: não precisa de permissão extra e termina mesmo se a pessoa já saiu da página */
  const enviar = (c, metodo, corpo) => fetch(url(c, `?x-http-method-override=${metodo}`), { method: "POST", keepalive: true, body: corpo === undefined ? undefined : JSON.stringify(corpo) });
  const MAIS_UM = { ".sv": { increment: 1 } };
  let avisar = () => {}, relogio, ultima = 0;

  async function bater() {
    clearTimeout(relogio);
    if (document.hidden) return;
    try {
      const r = await enviar(`online/${eu}`, "PUT", { ".sv": "timestamp" });
      if (!r.ok) throw r.status;
      let agora = await r.json();
      if (typeof agora !== "number") agora = await ler(`online/${eu}`);   /* hora do servidor, porque o relógio da pessoa pode estar errado */
      const vivos = await ler("online", `?orderBy=${encodeURIComponent('"$value"')}&startAt=${agora - SUMIU}`);
      avisar({ online: Math.max(1, Object.keys(vivos || {}).length) });
    } catch (e) {}
    relogio = setTimeout(bater, BATIDA);
  }
  async function totais() {
    ler("jogadas").then(j => avisar({ jogadas: j || {} })).catch(() => {});
    ler("testaram").then(t => avisar({ testaram: t || 0 })).catch(() => {});
    /* se as regras novas ainda não foram publicadas no Firebase, as curtidas ficam escondidas */
    ler("curtidas").then(c => avisar({ curtidas: c || {} })).catch(() => {});
  }
  return {
    ligado: !!base,
    ouvir(f) {
      if (!base) return;
      avisar = f; bater(); totais();
      /* a saída da página anterior pode chegar depois desta entrada e apagar o código: confirma de novo */
      setTimeout(bater, 5000);
      document.addEventListener("visibilitychange", () => { if (document.hidden) clearTimeout(relogio); else bater() });
      addEventListener("pagehide", () => { clearTimeout(relogio); enviar(`online/${eu}`, "DELETE").catch(() => {}) });
      addEventListener("pageshow", e => { if (e.persisted) { bater(); totais() } });
    },
    /* acesso antecipado: só dá para conferir um código por vez, nunca ver a lista */
    async acesso(codigo) {
      const r = await fetch(url(`acessos/${codigo}`), { cache: "no-store", signal: AbortSignal.timeout(12000) });
      if (r.ok) return true;   /* o Firebase só deixa ler um código que está na lista de liberados */
      if (r.status === 401 || r.status === 403) return false;
      throw r.status;
    },
    curtiu: jogo => mem.ler(`tito-curti-${jogo}`) === "sim",
    async curtir(jogo, sim, secreto) {
      if (secreto) return mem.por(`tito-curti-${jogo}`, sim ? "sim" : "nao");   /* os contadores são públicos: jogo secreto fica só no aparelho */
      const r = await enviar(`curtidas/${jogo}`, "PUT", { ".sv": { increment: sim ? 1 : -1 } });
      if (!r.ok) throw r.status;
      mem.por(`tito-curti-${jogo}`, sim ? "sim" : "nao");
    },
    /* a mesma pessoa abrindo o mesmo jogo conta uma vez a cada meia hora */
    /* quantas vezes esta pessoa abriu o jogo. Fica só no navegador dela.
       Quem já jogava antes desta conta existir começa com 1 */
    vezes: jogo => +mem.ler(`tito-vezes-${jogo}`) || (mem.ler(`tito-jogou-${jogo}`) ? 1 : 0),
    jogou(jogo, secreto) {
      if (Date.now() - ultima > 3000) { ultima = Date.now(); mem.por(`tito-vezes-${jogo}`, this.vezes(jogo) + 1) }   /* clique duplo conta uma vez */
      if (!base) return;
      const k = `tito-jogou-${jogo}`, agora = Date.now();
      if (agora - (+mem.ler(k) || 0) > REPETE) { mem.por(k, agora); if (!secreto) enviar(`jogadas/${jogo}`, "PUT", MAIS_UM).catch(() => {}) }
      if (!mem.ler("tito-testou")) { mem.por("tito-testou", "sim"); enviar("testaram", "PUT", MAIS_UM).catch(() => {}) }
    }
  };
})();
