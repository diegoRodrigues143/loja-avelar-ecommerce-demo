// uso: node testes/fotos.mjs pasta largura rota [rota...]  (fotografa a página inteira, rolando para disparar as animações)
import { chromium } from "playwright-core";
const [pasta, larg, ...rotas] = process.argv.slice(2);
const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage({ viewport: { width: +larg, height: +larg < 700 ? 844 : 900 } });
p.on("console", (m) => ["error", "warning"].includes(m.type()) && console.log("CONSOLE", p.url(), m.text().slice(0, 300)));
p.on("pageerror", (e) => console.log("ERRO", p.url(), e.message.slice(0, 300)));
for (const r of rotas) {
  await p.goto(`http://localhost:${process.env.PORTA ?? 3000}${r}`, { waitUntil: "load" });
  await p.waitForTimeout(1500);
  const h = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 500) { await p.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), y); await p.waitForTimeout(220); }
  await p.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await p.waitForTimeout(1200);
  console.log(r, "altura", h, "sobra lateral", await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth));
  await p.screenshot({ path: `${pasta}/${r.replace(/\W+/g, "_") || "_"}-${larg}.png`, fullPage: true });
}
await b.close();
