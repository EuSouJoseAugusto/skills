// Página visual das escolhas do bloco 3: os 3 estilos sugeridos com as fotos da base e a paleta de origem em quadradinhos,
// e as paletas propostas em quadradinhos com hex e uma prévia. A caixa de perguntas do agente só mostra texto: abra esta página
// no navegador ANTES de perguntar, e pergunte "Estilo A, B ou C? Paleta 1, 2, 3...?".
// Uso: node escolhas.mjs --marca "Brasa" --estilos "brutalism,dark-mode,minimalism" [--motivos "m1|m2|m3"]
//        [--tema "hamburgueria"] [--tom escuro|claro|ambos] [--paletas paletas.json] [--saida ./design/escolhas] [--servir 3170]
// --estilos: ids de references/base-estilos/ (o 1º é o recomendado; tire do escolher-estilo.mjs). --paletas: JSON [{ "nome": "...", "cores": { "fundo": "#...", ... } }]
// Sem --paletas, gera 3 por tom com gerar-paleta.mjs (variantes 0, 1, 2 do tema).
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url)), BASE = path.join(AQUI, '..', 'references', 'base-estilos');
const args = {}; const av = process.argv.slice(2);
for (let i = 0; i < av.length; i++) if (av[i].startsWith('--')) { const p = av[i + 1]; args[av[i].slice(2)] = p && !p.startsWith('--') ? av[++i] : true; }
if (!args.estilos) { console.error('Uso: node escolhas.mjs --marca "Nome" --estilos "a,b,c" [--motivos "m1|m2|m3"] [--tema "..."] [--tom escuro|claro|ambos] [--paletas arq.json] [--saida ./design/escolhas] [--servir 3170]'); process.exit(1); }
const saida = path.resolve(args.saida || './design/escolhas'); fs.mkdirSync(path.join(saida, 'img'), { recursive: true });
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const ids = String(args.estilos).split(',').map(s => s.trim()).filter(Boolean).slice(0, 3);
const motivos = String(args.motivos || '').split('|');

// paleta de origem de cada estilo: tabela da seção "Paleta" do guia
const paletaDoEstilo = id => {
  const md = fs.readFileSync(path.join(BASE, `${id}.md`), 'utf8');
  const sec = md.split(/\n## /).find(s => /^\S*\s*\d*\.?\s*Paleta/i.test(s) || /^[^\n]*Paleta/i.test(s.split('\n')[0])) || '';
  return sec.split('\n').filter(l => l.startsWith('|')).map(l => { const c = l.split('|').map(x => x.trim()); const hex = l.match(/#[0-9A-Fa-f]{6}\b/); return hex && { nome: c[1].replace(/\*|\(.*?\)/g, '').trim(), hex: hex[0].toUpperCase() }; }).filter(Boolean).slice(0, 7);
};
// look de IA na paleta de origem (anti-cliches.md §1): a página avisa para usar o estilo com paleta e fontes próprias
const hsl = hex => { const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn; if (!d) return { h: 0, s: 0, l }; let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return { h: (h * 60 + 360) % 360, s: d / (1 - Math.abs(2 * l - 1)), l }; };
const clicheDe = pal => { const c = pal.map(x => ({ ...x, k: hsl(x.hex) })), fundo = c.find(x => /fundo|base|paper|black|ivory|cream|creme|bg|página|background/i.test(x.nome)) || c[0], o = [];
  if (fundo && fundo.k.l < 0.15 && c.some(x => x.k.h >= 35 && x.k.h <= 55 && x.k.s > 0.35 && x.k.l > 0.3)) o.push('preto + dourado');
  if (c.some(x => x.k.h >= 245 && x.k.h <= 300 && x.k.s > 0.35 && x.k.l > 0.3 && x.k.l < 0.85)) o.push('acento roxo');
  if (fundo && fundo.k.l > 0.88 && fundo.k.h >= 25 && fundo.k.h <= 60 && fundo.k.s > 0.15) o.push('fundo creme');
  return o; };
const tituloDoEstilo = id => (fs.readFileSync(path.join(BASE, `${id}.md`), 'utf8').match(/^# (.+)$/m)?.[1] || id).replace(/\s*\(.*\)$/, '');

const estilos = ids.map((id, i) => {
  if (!fs.existsSync(path.join(BASE, `${id}.md`))) { console.error(`estilo desconhecido: ${id} (veja references/base-estilos/)`); process.exit(1); }
  const fotos = fs.existsSync(path.join(BASE, 'img', id)) ? fs.readdirSync(path.join(BASE, 'img', id)).filter(f => /\.(webp|jpe?g|png)$/i.test(f)).sort() : [];
  fotos.forEach(f => fs.copyFileSync(path.join(BASE, 'img', id, f), path.join(saida, 'img', `${id}-${f}`)));
  return { letra: 'ABC'[i], id, nome: tituloDoEstilo(id), motivo: motivos[i] || '', fotos: fotos.map(f => `img/${id}-${f}`), paleta: paletaDoEstilo(id), cliche: clicheDe(paletaDoEstilo(id)) };
});

let paletas = [];
if (args.paletas) paletas = JSON.parse(fs.readFileSync(args.paletas, 'utf8'));
else if (args.tema) {
  const tons = args.tom === 'ambos' ? ['escuro', 'claro'] : [args.tom || 'escuro'];
  for (const tom of tons) for (const v of [0, 1, 2]) {
    try { const j = JSON.parse(execFileSync(process.execPath, [path.join(AQUI, 'gerar-paleta.mjs'), '--tema', args.tema, '--tom', tom, '--variante', String(v), '--json'], { encoding: 'utf8' })); paletas.push({ nome: `${tom} · acento ${j.matizAcento}°`, cores: j.cores, contraste: j.contraste.every(c => c.ok) }); } catch { /* variante inexistente */ }
  }
}
paletas = paletas.filter((p, i, a) => a.findIndex(o => o.cores.acento === p.cores.acento && o.cores.fundo === p.cores.fundo) === i); // variantes repetidas
// quadradinhos para a CAIXA DE PERGUNTA (só texto): cada cor vira o emoji de quadrado mais próximo, seguido do hex exato
const rgbDe = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export const quadradinho = hex => { const [r, g, b] = rgbDe(hex).map(v => v / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn, s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
  if (l < .14) return '⬛'; if (l > .9) return '⬜'; if (s < .18) return l > .5 ? '⬜' : '⬛'; // cinza não tem emoji: claro ou escuro
  let h = d ? (mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60 : 0; h = (h + 360) % 360;
  if (h < 15 || h >= 330) return '🟥'; if (h < 45) return l < .4 ? '🟫' : '🟧'; if (h < 70) return l < .4 ? '🟫' : '🟨'; if (h < 165) return '🟩'; if (h < 250) return '🟦'; return '🟪'; };
const ORDEM = ['fundo', 'superficie', 'texto', 'textoMudo', 'acento', 'acentoSuave'];
const quad = (hex, nome) => `<figure class="q"><span style="background:${esc(hex)}"></span><figcaption>${esc(nome)}<code>${esc(hex)}</code></figcaption></figure>`;

const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Escolhas · ${esc(args.marca || 'site')}</title>
<style>
:root{--f:#f4f3ef;--t:#151513;--m:#5d5b55;--l:#d9d6ce}*{box-sizing:border-box}body{margin:0;background:var(--f);color:var(--t);font:16px/1.5 Georgia,serif}
main{max-width:1200px;margin:auto;padding:40px 24px 80px}h1{font-size:40px;margin:0 0 4px}h2{font-size:26px;margin:48px 0 16px;border-top:1px solid var(--l);padding-top:24px}
.nota{color:var(--m);font:15px/1.5 system-ui,sans-serif;margin:0}.est{display:grid;gap:28px}.card{background:#fff;border:1px solid var(--l);padding:20px}
.card h3{margin:0;font-size:24px}.card h3 b{display:inline-grid;place-items:center;width:36px;height:36px;margin-right:10px;background:var(--t);color:#fff;font:700 18px system-ui}
.rec{font:600 13px system-ui;background:#e9f3df;color:#1f4d12;padding:2px 8px;margin-left:8px;vertical-align:middle}
.fotos{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0}.fotos img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block;background:#eee}
.sem{font:14px system-ui;color:var(--m)}.qs{display:flex;flex-wrap:wrap;gap:10px}.q{margin:0;width:96px;font:12px/1.3 system-ui}.q span{display:block;width:40px;height:40px;border:1px solid rgb(0 0 0/.15);margin-bottom:4px}
.q code{display:block;color:var(--m)}.pals{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:20px}
.pal{background:#fff;border:1px solid var(--l);padding:16px}.pal h3{margin:0 0 10px;font-size:20px}.pal h3 b{font:700 16px system-ui;margin-right:8px}
.prev{margin-top:12px;padding:18px;display:grid;gap:8px}.prev strong{font-size:22px}.prev a{justify-self:start;padding:8px 14px;text-decoration:none;font:600 14px system-ui}
</style></head><body><main>
<h1>Escolhas · ${esc(args.marca || 'site')}</h1>
<p class="nota">Responda no chat: <strong>estilo A, B ou C</strong> e <strong>paleta 1, 2, 3…</strong> (ou "Outro" e descreva). O estilo é o ponto de partida; a identidade final troca acento, fontes e forma (references/identidade.md).</p>
<h2>Estilo visual</h2><div class="est">
${estilos.map((e, i) => `<article class="card"><h3><b>${e.letra}</b>${esc(e.nome)}${i === 0 ? '<span class="rec">Recomendado</span>' : ''}</h3>
${e.motivo ? `<p class="nota">${esc(e.motivo)}</p>` : ''}
${e.fotos.length ? `<div class="fotos">${e.fotos.map(f => `<img src="${esc(f)}" alt="Exemplo de ${esc(e.nome)}" loading="lazy">`).join('')}</div>` : '<p class="sem">Sem fotos na base para este estilo.</p>'}
<p class="nota">Paleta de origem do estilo${e.cliche.length ? ` <strong>(⚠ look de IA: ${esc(e.cliche.join(', '))}; o site usa o estilo com a paleta escolhida abaixo)</strong>` : ''}:</p><div class="qs">${e.paleta.map(c => quad(c.hex, c.nome)).join('')}</div></article>`).join('\n')}
</div>
${paletas.length ? `<h2>Paleta</h2><div class="pals">
${paletas.map((p, i) => { const c = p.cores; return `<article class="pal"><h3><b>${i + 1}</b>${esc(p.nome || 'Paleta ' + (i + 1))}${p.contraste === false ? ' <span class="sem">(contraste a ajustar)</span>' : ''}</h3>
<div class="qs">${ORDEM.filter(k => c[k]).map(k => quad(c[k], k)).join('')}</div>
<div class="prev" style="background:${esc(c.fundo)};color:${esc(c.texto)}"><strong>Título de exemplo</strong><span style="color:${esc(c.textoMudo || c.texto)}">Texto de apoio com a cor suave.</span><a href="#" style="background:${esc(c.acento)};color:${esc(c.tintaNoAcento || c.fundo)}">Ação principal</a></div></article>`; }).join('\n')}
</div>` : ''}
</main></body></html>`;
fs.writeFileSync(path.join(saida, 'index.html'), html);
// linhas prontas para colar nas opções da pergunta de paleta (label curto + descrição com os quadradinhos)
const linhas = paletas.map((p, i) => { const c = p.cores; return `${i + 1} · ${p.nome || ''}
   ${['fundo', 'texto', 'acento'].filter(k => c[k]).map(k => `${quadradinho(c[k])} ${k} ${c[k]}`).join('  ')}`; });
estilos.forEach(e => linhas.push(`${e.letra} · ${e.nome}
   ${e.paleta.slice(0, 5).map(x => quadradinho(x.hex) + ' ' + x.hex).join('  ')}`));
fs.writeFileSync(path.join(saida, 'quadradinhos.txt'), linhas.join('\n'));
console.log('Para a caixa de pergunta (quadradinhos + hex):\n' + linhas.join('\n'));
console.log(`Página de escolhas: ${path.join(saida, 'index.html')} (${estilos.length} estilos, ${paletas.length} paletas)`);
estilos.filter(e => !e.fotos.length).forEach(e => console.log(`Aviso: "${e.id}" sem fotos em references/base-estilos/img/${e.id}/`));

if (args.servir) {
  const porta = +args.servir || 3170, TIPOS = { '.html': 'text/html; charset=utf-8', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png' };
  http.createServer((q, r) => { const f = path.join(saida, decodeURIComponent(q.url.split('?')[0]).replace(/^\/$/, '/index.html')); if (!f.startsWith(saida) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TIPOS[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); })
    .listen(porta, () => console.log(`Abra no navegador: http://localhost:${porta}/  (Ctrl+C encerra)`));
}
