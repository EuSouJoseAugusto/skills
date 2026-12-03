// Recaptura um site em profundidade, esperando o intro acabar: hero + N pontos da rolagem (desktop 1440 ou celular 390).
// Antes de capturar: espera o preloader sumir, a página estabilizar e rola a página inteira uma vez (--sem-rolar desliga).
// Uso: node recapturar.mjs --slug bennett-and-clive [--fonte awwwards] [--espera 15000] [--pontos 5] [--largura 390] [--folha] [--sem-rolar]
//      node recapturar.mjs --url https://exemplo.com --nome ref-nova [--fonte awwwards]
import fs from 'node:fs';
import path from 'node:path';
import { args, abrirNavegador, pastaFonte, slugDe, dormir, esperarEstabilizar, esperarPreloader, rolarTudo } from './_comum.mjs';

const a = args(); const fonte = a.fonte || 'awwwards';
let url = a.url, slug = a.slug || a.nome || (url && slugDe(url));
if (!slug) { console.error('Uso: node recapturar.mjs --slug <slug> | --url <url> --nome <slug> [--espera 12000] [--pontos 5] [--largura 390]'); process.exit(1); }
const pasta = path.join(pastaFonte(fonte), slug); fs.mkdirSync(pasta, { recursive: true });
if (!url) { try { url = JSON.parse(fs.readFileSync(path.join(pasta, 'dados.json'), 'utf8')).urlFinal; } catch { console.error('dados.json não encontrado; passe --url'); process.exit(1); } }
const largura = +a.largura || 1440, mobile = largura < 600, pontos = +a.pontos || 5, prefixo = mobile ? 'recaptura-m' : 'recaptura-d';
const nav = await abrirNavegador();
const ctx = await nav.newContext({ viewport: { width: largura, height: mobile ? 844 : 900 }, isMobile: mobile, hasTouch: mobile });
const page = await ctx.newPage();
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
// 1) o preloader some, 2) a página para de mudar, 3) rola tudo (revelações e imagens preguiçosas) e volta ao topo, 4) estabiliza de novo
const tPre = await esperarPreloader(page, +a.espera || 15000);
const t = tPre + await esperarEstabilizar(page, 8000);
if (!a['sem-rolar']) { await rolarTudo(page); await esperarEstabilizar(page, 4000); }
const altura = await page.evaluate(() => innerHeight);
const arquivos = [];
for (let i = 0; i < pontos; i++) {
  if (i > 0) { await page.mouse.wheel(0, altura * 0.9); await dormir(1300); }
  const arq = path.join(pasta, `${prefixo}-${i + 1}.jpg`); arquivos.push(arq);
  await page.screenshot({ path: arq, type: 'jpeg', quality: 82 });
}
// --folha: junta as capturas numa imagem só (uma leitura no lugar de N), lado de até 1024 px por linha
if (a.folha) {
  const col = mobile ? Math.min(pontos, 5) : Math.min(pontos, 3), w = Math.floor(1024 / col);
  const imgs = arquivos.map(f => `<img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}" style="width:${w}px;display:block">`).join('');
  const folha = await ctx.newPage(); await folha.setViewportSize({ width: w * col, height: 10 }); // altura mínima: fullPage mede o conteúdo
  await folha.setContent(`<body style="margin:0;background:#000;display:grid;grid-template-columns:repeat(${col},${w}px)">${imgs}</body>`);
  await folha.waitForTimeout(300);
  await folha.screenshot({ path: path.join(pasta, `${prefixo}-folha.jpg`), type: 'jpeg', quality: 78, fullPage: true });
}
await nav.close();
console.log(`${pontos} capturas em ${pasta}${a.folha ? ` + ${prefixo}-folha.jpg` : ''} (preloader ${Math.round(tPre / 1000)} s, total ${Math.round(t / 1000)} s${a['sem-rolar'] ? '' : ', página rolada antes'})`);
