/* Guarda e troca os jogos secretos. Precisa do Node 20 ou mais novo.

   node ferramentas/segredo.mjs criar                  sorteia o código e cria o cofre
   node ferramentas/segredo.mjs guardar CHAVE-DO-JOGO  tira o jogo de js/jogos.js e guarda no cofre
   node ferramentas/segredo.mjs abrir                  devolve tudo para segredos-abertos/ (pede o código)
   node ferramentas/segredo.mjs trocar                 sorteia um código novo (pede o antigo)

   O código nunca é gravado no projeto. Para "guardar" ele nem é necessário: o cofre
   tem uma chave que só fecha. A que abre está trancada pelo código. */
import { readFileSync as le, writeFileSync as grava, existsSync, mkdirSync, rmSync, readdirSync } from "node:fs";
import { createInterface } from "node:readline/promises";
const S = crypto.subtle, COFRE = "segredos/cofre.json", ABC = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", VOLTAS = 600000;
const b64 = b => Buffer.from(b).toString("base64"), de64 = t => Buffer.from(t, "base64"), sorte = n => crypto.getRandomValues(new Uint8Array(n));
const RSA = { name: "RSA-OAEP", hash: "SHA-256" };
const daSenha = async (codigo, sal, uso) => S.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: sal, iterations: VOLTAS }, await S.importKey("raw", new TextEncoder().encode(codigo), "PBKDF2", false, ["deriveKey"]), { name: "AES-GCM", length: 256 }, false, [uso]);
const novoCodigo = () => { let c = ""; while (c.length < 8) { const b = sorte(1)[0]; if (b < 248) c += ABC[b % 31] } return c };
const cofre = () => JSON.parse(le(COFRE, "utf8")), salva = c => grava(COFRE, JSON.stringify(c, null, 1) + "\n");
async function tranca(pkcs8, codigo) { const sal = sorte(16), iv = sorte(12); return { voltas: VOLTAS, sal: b64(sal), iv: b64(iv), chave: b64(await S.encrypt({ name: "AES-GCM", iv }, await daSenha(codigo, sal, "encrypt"), pkcs8)) } }
async function destranca(c) {
  const io = createInterface({ input: process.stdin, output: process.stdout }), codigo = (await io.question("Código secreto: ")).toUpperCase().replace(/[^A-Z0-9]/g, ""); io.close();
  try { return Buffer.from(await S.decrypt({ name: "AES-GCM", iv: de64(c.iv) }, await daSenha(codigo, de64(c.sal), "decrypt"), de64(c.chave))) } catch { console.error("Código errado."); process.exit(1) }
}
const mostra = c => console.log(`Código secreto: ${c.slice(0, 4)}-${c.slice(4)}  (anote, ele não fica gravado em lugar nenhum)`);
const [acao, alvo] = process.argv.slice(2);

if (acao === "criar") {
  if (existsSync(COFRE)) { console.error("O cofre já existe. Use trocar."); process.exit(1) }
  const p = await S.generateKey({ ...RSA, modulusLength: 3072, publicExponent: new Uint8Array([1, 0, 1]) }, true, ["encrypt", "decrypt"]), codigo = novoCodigo();
  mkdirSync("segredos", { recursive: true }); salva({ ...await tranca(await S.exportKey("pkcs8", p.privateKey), codigo), publica: b64(await S.exportKey("spki", p.publicKey)), jogos: [] }); mostra(codigo);
} else if (acao === "guardar") {
  const fonte = le("js/jogos.js", "utf8"), jogos = new Function(fonte + ";return JOGOS")(), chaveDe = j => j.chave || j.nome.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const j = jogos.find(j => chaveDe(j) === alvo); if (!j) { console.error("Não achei esse jogo em js/jogos.js."); process.exit(1) }
  /* cada jogo é um bloco "  {" ... "  }" */
  const bloco = [...fonte.matchAll(/^  \{\n[\s\S]*?^  \}(,?)\n/gm)].find(m => m[0].includes(`nome: ${JSON.stringify(j.nome)},`));
  if (!bloco) { console.error("Não achei o bloco do jogo."); process.exit(1) }
  const imagens = [j.previa, j.parada].filter(Boolean), bytes = imagens.map(f => le(f)), ficha = Buffer.from(JSON.stringify({ ...j, previa: undefined, parada: undefined, tamanhos: bytes.map(b => b.length) })), cabeca = Buffer.alloc(4); cabeca.writeUInt32BE(ficha.length);
  const bruta = sorte(32), iv = sorte(12), c = cofre(), arquivo = Buffer.from(sorte(8)).toString("hex") + ".bin";
  grava(`segredos/${arquivo}`, Buffer.from(await S.encrypt({ name: "AES-GCM", iv }, await S.importKey("raw", bruta, "AES-GCM", false, ["encrypt"]), Buffer.concat([cabeca, ficha, ...bytes]))));
  c.jogos.push({ arquivo, iv: b64(iv), chave: b64(await S.encrypt(RSA, await S.importKey("spki", de64(c.publica), RSA, false, ["encrypt"]), bruta)) }); salva(c);
  let nova = fonte.slice(0, bloco.index) + fonte.slice(bloco.index + bloco[0].length); if (!bloco[1]) nova = nova.replace(/,\n\];/, "\n];");
  grava("js/jogos.js", nova); for (const f of imagens) rmSync(f); console.log("Guardado em segredos/" + arquivo);
} else if (acao === "abrir") {
  const c = cofre(), k = await S.importKey("pkcs8", await destranca(c), RSA, false, ["decrypt"]); mkdirSync("segredos-abertos", { recursive: true });
  for (const g of c.jogos) { const b = Buffer.from(await S.decrypt({ name: "AES-GCM", iv: de64(g.iv) }, await S.importKey("raw", await S.decrypt(RSA, k, de64(g.chave)), "AES-GCM", false, ["decrypt"]), le("segredos/" + g.arquivo))), n = b.readUInt32BE(0), j = JSON.parse(b.subarray(4, 4 + n)); let p = 4 + n; j.tamanhos.forEach((t, i) => { grava(`segredos-abertos/${g.arquivo}.${i ? "png" : "gif"}`, b.subarray(p, p += t)) }); grava(`segredos-abertos/${g.arquivo}.json`, JSON.stringify(j, null, 2)); console.log(j.nome, "em segredos-abertos/" + g.arquivo) }
} else if (acao === "trocar") {
  /* a chave também muda, para sair dos aparelhos que já tinham aberto */
  const c = cofre(), velha = await S.importKey("pkcs8", await destranca(c), RSA, false, ["decrypt"]), p = await S.generateKey({ ...RSA, modulusLength: 3072, publicExponent: new Uint8Array([1, 0, 1]) }, true, ["encrypt", "decrypt"]), codigo = novoCodigo(), jogos = [];
  for (const g of c.jogos) {
    const claro = await S.decrypt({ name: "AES-GCM", iv: de64(g.iv) }, await S.importKey("raw", await S.decrypt(RSA, velha, de64(g.chave)), "AES-GCM", false, ["decrypt"]), le("segredos/" + g.arquivo)), bruta = sorte(32), iv = sorte(12);
    grava("segredos/" + g.arquivo, Buffer.from(await S.encrypt({ name: "AES-GCM", iv }, await S.importKey("raw", bruta, "AES-GCM", false, ["encrypt"]), claro))); jogos.push({ arquivo: g.arquivo, iv: b64(iv), chave: b64(await S.encrypt(RSA, p.publicKey, bruta)) });
  }
  salva({ ...await tranca(await S.exportKey("pkcs8", p.privateKey), codigo), publica: b64(await S.exportKey("spki", p.publicKey)), jogos }); mostra(codigo);
} else console.log("Use: criar, guardar CHAVE, abrir ou trocar.");
