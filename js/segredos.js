/* Jogos secretos. Eles ficam embaralhados na pasta segredos/ e só abrem com o código.
   Quem acerta guarda a chave no próprio navegador, para não digitar de novo.
   Este arquivo roda antes do portal.js e põe os jogos abertos na lista JOGOS. */
const Segredos = (() => {
  const GUARDA = "tito-segredos", S = window.crypto && crypto.subtle, RSA = { name: "RSA-OAEP", hash: "SHA-256" };
  const de64 = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
  const ler = () => { try { return localStorage.getItem(GUARDA) } catch (e) { return null } };
  const baixar = async f => { const r = await fetch("segredos/" + f, { signal: AbortSignal.timeout(12000) }); if (!r.ok) throw Error("rede"); return r };
  const cofre = async () => (await baixar("cofre.json")).json();
  async function abrirJogo(chave, g) {
    const k = await S.importKey("raw", await S.decrypt(RSA, chave, de64(g.chave)), "AES-GCM", false, ["decrypt"]);
    const b = await S.decrypt({ name: "AES-GCM", iv: de64(g.iv) }, k, await (await baixar(g.arquivo)).arrayBuffer());
    const n = new DataView(b).getUint32(0), j = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n)));
    let p = 4 + n; const [a, c] = j.tamanhos.map((t, i) => URL.createObjectURL(new Blob([new Uint8Array(b, (p += t) - t, t)], { type: i ? "image/png" : "image/gif" })));
    return { ...j, previa: a, parada: c || a, secreto: true };
  }
  return {
    pode: !!S,
    aberto: () => !!ler(),
    /* devolve true se o código estiver certo; dá erro se faltar internet */
    async tentar(codigo) {
      const c = await cofre();
      const k = await S.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: de64(c.sal), iterations: c.voltas }, await S.importKey("raw", new TextEncoder().encode(codigo), "PBKDF2", false, ["deriveKey"]), { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
      let chave; try { chave = await S.decrypt({ name: "AES-GCM", iv: de64(c.iv) }, k, de64(c.chave)) } catch (e) { return false }
      localStorage.setItem(GUARDA, btoa(String.fromCharCode(...new Uint8Array(chave)))); return true;
    },
    esquecer() { try { localStorage.removeItem(GUARDA) } catch (e) {} },
    async carregar() {
      const g = ler(); if (!g || !S) return;
      let c; try { c = await cofre() } catch (e) { return }   /* sem internet: tenta na próxima vez */
      let chave; try { chave = await S.importKey("pkcs8", de64(g), RSA, false, ["decrypt"]) } catch (e) { return this.esquecer() }
      const l = await Promise.all(c.jogos.map(j => abrirJogo(chave, j).catch(e => e)));
      /* o código foi trocado: a chave deste aparelho não serve mais */
      if (l.length && l.every(j => j instanceof DOMException && j.name === "OperationError")) return this.esquecer();
      JOGOS.unshift(...l.filter(j => j && j.nome));
    }
  };
})();
Segredos.carregar().catch(() => {}).finally(() => { const s = document.createElement("script"); s.src = "js/portal.js"; document.body.append(s) });
