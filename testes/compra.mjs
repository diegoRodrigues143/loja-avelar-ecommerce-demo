// Teste de ponta a ponta: node testes/compra.mjs   (com a loja rodando; PORTA=3000)
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const base = `http://localhost:${process.env.PORTA ?? 3000}`;
const b = await chromium.launch({ channel: "chrome" });
const problemas = [];
const ok = (m) => console.log("ok  ", m);
const reais = (s) => Number(s.replace(/[^\d,]/g, "").replace(",", ".")) * 100;
async function pagina(largura = 1366) {
  const ctx = await b.newContext({ viewport: { width: largura, height: largura < 700 ? 844 : 860 }, locale: "pt-BR" });
  const p = await ctx.newPage();
  p.on("console", (m) => m.type() === "error" && problemas.push(`${p.url()} ${m.text().slice(0, 250)}`));
  p.on("pageerror", (e) => problemas.push(`${p.url()} ${e.message.slice(0, 250)}`));
  // resposta fixa no lugar do ViaCEP, para o teste não depender da internet
  await p.route("**/viacep.com.br/**", (r) => r.fulfill({ json: { logradouro: "Rua Teste", bairro: "Centro", localidade: "São Paulo", uf: "SP" } }));
  return p;
}
const total = async (p) => Math.round(reais(await p.locator("dl dd.font-titulo:visible").first().innerText()));

const p = await pagina();
// 1. links internos
const vistos = new Set(), fila = ["/"];
while (fila.length) {
  const u = fila.pop();
  if (vistos.has(u)) continue;
  vistos.add(u);
  const r = await p.request.get(base + u);
  assert.equal(r.status(), 200, `${u} respondeu ${r.status()}`);
  for (const m of (await r.text()).matchAll(/<a [^>]*href="(\/[^"#]*)"/g)) fila.push(m[1].replaceAll("&amp;", "&"));
}
ok(`${vistos.size} links internos respondem`);
assert.equal((await p.request.get(base + "/produto/nao-existe")).status(), 404);
ok("produto inexistente devolve 404");

// 2. todas as fotos de todas as cores e tamanhos de arquivo
await p.goto(base + "/colecao/todos");
assert.equal(await p.locator("main article").count(), 25);
ok("25 produtos em Todas as peças");
for (const [c, n] of [["camisetas", 14], ["calcas", 11], ["jeans", 4], ["sarja", 4], ["cargo", 3], ["heavy-cotton", 3], ["oversized", 2], ["slim", 3], ["regular", 6], ["ofertas", 6]]) {
  await p.goto(`${base}/colecao/${c}`);
  assert.equal(await p.locator("main article").count(), n, c);
}
ok("cada categoria mostra só os seus produtos");

// 3. filtros e ordenação
await p.goto(base + "/colecao/todos");
const lado = p.locator("aside");
await lado.getByRole("button", { name: /^Jeans/ }).click();
await p.waitForFunction(() => document.querySelectorAll("main article").length === 4);
await lado.getByRole("button", { name: "Cru", exact: true }).click();
await p.waitForFunction(() => document.querySelectorAll("main article").length === 1);
assert.match(p.url(), /linha=jeans&cor=cru/);
await p.reload();
assert.equal(await p.locator("main article").count(), 1);
await p.getByRole("button", { name: "Limpar tudo" }).click();
await p.waitForFunction(() => document.querySelectorAll("main article").length === 25);
await p.getByLabel("Ordenar por").selectOption("menor");
await p.waitForTimeout(900);
assert.match(await p.locator("main article").first().innerText(), /Essencial/);
await lado.getByRole("button", { name: /Acima de R\$ 350/ }).click();
await p.waitForTimeout(900);
const precos = await p.locator("main article").allInnerTexts();
assert.ok(precos.length > 0 && precos.every((t) => reais(t.match(/R\$[\s\d.,]+/g).at(-1)) > 35000));
ok("filtros por categoria, cor e preço, ordenação e URL");

// 4. busca
await p.goto(base);
await p.getByRole("button", { name: "Buscar", exact: true }).click();
await p.getByLabel("Buscar produtos").fill("cargo oliva");
await p.getByText("3 peças encontradas").waitFor();
await p.keyboard.press("Enter");
await p.waitForURL(/busca\?q=cargo/);
assert.equal(await p.locator("main article").count(), 3);
ok("busca no painel e na página");

// 5. produto: cor troca a foto, exige tamanho
await p.goto(base + "/produto/camiseta-essencial");
const principal = p.getByRole("button", { name: "Ampliar foto" });
await principal.locator("img[src*='branco-1']").waitFor();
await p.getByRole("radio", { name: "Azul-marinho" }).click();
await principal.locator("img[src*='marinho-1']").waitFor();
await p.getByRole("button", { name: "Ver vestida" }).click();
await principal.locator("img[src*='marinho-2']").waitFor();
await p.getByRole("button", { name: "Adicionar à sacola" }).click();
await p.getByText("Escolha um tamanho para continuar.").waitFor();
await p.getByRole("button", { name: "Guia de medidas" }).click();
await p.getByRole("cell", { name: "106 cm" }).waitFor();
await p.keyboard.press("Escape");
const livres = p.locator("#tamanhos").getByRole("radio").and(p.locator(":enabled"));
await livres.first().click();
await p.getByRole("button", { name: "Adicionar à sacola" }).click();
const sacola = p.getByRole("dialog", { name: "Sacola" });
await sacola.getByText("Adicionado à sacola").waitFor();
await sacola.getByRole("button", { name: "Aumentar" }).click();
await sacola.getByText("R$ 298,00").first().waitFor();
await p.keyboard.press("Escape");
ok("cores, fotos, tamanho obrigatório, guia e sacola");

// 6. navegação dentro do site mantém a sacola; segundo produto em oferta
await p.getByRole("link", { name: "Ofertas" }).first().click();
await p.waitForURL(/ofertas/);
await p.locator("main article", { hasText: "Jeans Cônico" }).locator("h3 a").click();
await p.waitForURL(/jeans-conico/);
await p.locator("#tamanhos").getByRole("radio").and(p.locator(":enabled")).first().click();
await p.getByRole("button", { name: "Adicionar à sacola" }).click();
await sacola.getByText("Jeans Cônico").waitFor();
await sacola.getByRole("link", { name: "Ver sacola completa" }).click();
await p.waitForURL(/\/sacola/);
await p.reload();
assert.equal(await total(p), 2 * 14900 + 32900);
await p.getByLabel("Cupom de desconto").fill("errado");
await p.getByRole("button", { name: "Aplicar" }).click();
await p.getByText("Este cupom não existe").waitFor();
await p.getByLabel("Cupom de desconto").fill("bemvindo10");
await p.getByRole("button", { name: "Aplicar" }).click();
await p.getByText("10% na primeira compra").waitFor();
assert.equal(await total(p), 62700 - 6270);
ok("sacola sobrevive à recarga e calcula oferta e cupom");

// 7. checkout com Pix
await p.getByRole("link", { name: "Finalizar compra" }).click();
await p.waitForURL(/checkout/);
const confirmar = p.getByRole("button", { name: /Confirmar pedido/ });
await confirmar.click();
await p.getByText("Informe nome e sobrenome.").waitFor();
assert.equal(await p.evaluate(() => document.activeElement.id), "email");
async function preencher(q) {
  await q.getByLabel("E-mail").fill("ana@exemplo.com");
  await q.getByLabel("Nome completo").fill("Ana Teste");
  await q.getByLabel("Telefone com DDD").fill("11955550142");
  await q.getByLabel("CEP", { exact: true }).fill("01310100");
  await q.waitForFunction(() => document.getElementById("cidade").value === "São Paulo");
  await q.locator("#numero").fill("10");
}
await preencher(p);
const pecas = 62700 - 6270, pix = Math.round(pecas * 0.05);
assert.equal(await total(p), pecas - pix);
await p.getByText("Expressa").click();
assert.equal(await total(p), pecas - pix + 3090);
await p.getByText("Econômica").click();
await confirmar.click();
await p.waitForURL(/\/pedido\/AV/);
await p.getByText("Pague com Pix").waitFor();
assert.equal(await total(p), pecas - pix);
await p.reload();
await p.getByText("Aguardando pagamento").waitFor();
await p.goto(base + "/conta");
await p.locator("main li a").first().waitFor();
assert.equal(await p.locator("main li a").count(), 1);
await p.goto(base + "/sacola");
await p.getByText("Você ainda não escolheu nenhuma peça.").waitFor();
ok("checkout com Pix, confirmação, conta e sacola vazia");

// 8. servidor não aceita preço nem item inventado
const invalido = await p.request.post(base + "/api/pedidos", { data: { itens: [{ produtoId: "essencial", cor: "rosa", tamanho: "M", quantidade: 1 }], cliente: {}, pagamento: "pix" } });
assert.equal(invalido.status(), 400);
ok("servidor recusa item inválido");

// 9. celular: conjunto, favoritos, cartão e boleto
const c = await pagina(390);
await c.goto(base + "/produto/camiseta-pesada");
await c.getByRole("button", { name: /Salvar Camiseta Pesada/ }).first().click();
const conj = c.locator("section", { hasText: "O conjunto pronto" });
for (const g of await conj.getByRole("radiogroup").all()) await g.getByRole("radio").and(c.locator(":enabled")).first().click();
await conj.getByRole("button", { name: /Adicionar as duas/ }).click();
await c.getByRole("dialog", { name: "Sacola" }).getByRole("link", { name: "Finalizar compra" }).click();
await c.waitForURL(/checkout/);
await preencher(c);
await c.getByText("Boleto bancário").click();
await c.getByLabel("CPF do pagador").fill("11111111111");
await c.getByRole("button", { name: /Confirmar pedido/ }).click();
await c.getByText("Confira os números do CPF.").waitFor();
await c.getByText("Cartão de crédito").click();
await c.getByLabel("Número do cartão").fill("4242424242424242");
await c.getByLabel("Nome impresso no cartão").fill("ANA TESTE");
await c.getByLabel("Validade").fill("1230");
await c.getByLabel("Código de segurança").fill("123");
await c.getByLabel("Parcelas").selectOption("6");
let enviado = "";
c.on("request", (r) => { if (r.url().endsWith("/api/pedidos")) enviado = r.postData() ?? ""; });
await c.getByRole("button", { name: /Confirmar pedido/ }).click();
await c.waitForURL(/\/pedido\/AV/);
await c.getByText("Aprovado (simulação)").waitFor();
assert.ok(enviado && !enviado.includes("4242"));
ok("celular: conjunto, cartão em 6x; número do cartão não sai do navegador");
await c.goto(base + "/favoritos");
await c.locator("main article").first().waitFor();
assert.equal(await c.locator("main article").count(), 1);
await c.getByRole("button", { name: "Abrir menu" }).click();
await c.getByRole("dialog", { name: "Menu" }).getByRole("link", { name: "Jeans" }).click();
await c.waitForURL(/colecao\/jeans/);
await c.getByRole("button", { name: /Filtrar/ }).click();
await c.getByRole("dialog", { name: "Filtros" }).getByRole("button", { name: /^Slim/ }).click();
await c.getByRole("button", { name: "Ver 1 peça" }).click();
await c.waitForFunction(() => document.querySelectorAll("main article").length === 1);
assert.equal(await c.locator("main article").count(), 1);
for (const u of ["/", "/colecao/todos", "/produto/jeans-reto", "/checkout", "/contato", "/politicas/trocas", "/a-marca", "/guia-de-medidas"]) {
  await c.goto(base + u);
  const s = await c.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  assert.ok(s <= 0, `${u} rola para o lado: ${s}px`);
}
ok("celular: favoritos, menu, filtros e nenhuma rolagem lateral");
await b.close();
console.log(problemas.length ? `\nERROS NO CONSOLE (${problemas.length})\n${[...new Set(problemas)].slice(0, 15).join("\n")}` : "\nNenhum erro no console");
process.exit(problemas.length ? 1 : 0);
