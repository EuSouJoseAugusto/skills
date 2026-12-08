// Paletas: extrair de uma imagem e checar se uma paleta segue as regras da skill.
// Requer Node 18+ e ffmpeg no PATH. Sem dependências.
//
//   node paleta.mjs extrair <imagem> [k=6]     -> cores dominantes com % de área, HSL e papel sugerido
//   node paleta.mjs checar "#000000,#BE36EF,#1C0054,#9D16F9"
//                                               -> HSL, contraste entre pares, papéis e alertas
//
// Regras checadas (references/paletas.md): âncora escura tingida, escada de luminosidade,
// 1 família de matiz dominante, no máximo 1 acento fora da família, contraste texto/fundo.

import { execFileSync } from 'node:child_process';

const toHex = (r, g, b) => '#' + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const hsl = (h) => {
  const [r, g, b] = rgb(h).map((v) => v / 255);
  const M = Math.max(r, g, b), m = Math.min(r, g, b), l = (M + m) / 2, d = M - m;
  let H = 0, S = 0;
  if (d) {
    S = d / (1 - Math.abs(2 * l - 1));
    H = M === r ? ((g - b) / d) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4;
    H = Math.round(H * 60 + 360) % 360;
  }
  return { h: H, s: Math.round(S * 100), l: Math.round(l * 100) };
};
const lum = (h) => {
  const c = rgb(h).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const hueDist = (a, b) => { const d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; };

function extract(file, k = 6) {
  const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', file, '-vf', 'scale=96:-1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], { maxBuffer: 1 << 26 });
  const px = [];
  for (let i = 0; i < raw.length; i += 3) px.push([raw[i], raw[i + 1], raw[i + 2]]);
  // k-means com sementes determinísticas espalhadas por luminosidade
  const sorted = [...px].sort((a, b) => a[0] + a[1] + a[2] - (b[0] + b[1] + b[2]));
  let cent = Array.from({ length: k }, (_, i) => sorted[Math.floor(((i + 0.5) / k) * sorted.length)]);
  let assign = new Array(px.length).fill(0);
  for (let it = 0; it < 20; it++) {
    const sum = cent.map(() => [0, 0, 0, 0]);
    px.forEach((p, i) => {
      let best = 0, bd = Infinity;
      cent.forEach((c, j) => { const d = (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2 + (p[2] - c[2]) ** 2; if (d < bd) { bd = d; best = j; } });
      assign[i] = best; const s = sum[best]; s[0] += p[0]; s[1] += p[1]; s[2] += p[2]; s[3]++;
    });
    cent = sum.map((s, j) => (s[3] ? [s[0] / s[3], s[1] / s[3], s[2] / s[3]] : cent[j]));
  }
  const count = cent.map((_, j) => assign.filter((a) => a === j).length);
  return cent.map((c, j) => ({ hex: toHex(...c), pct: Math.round((100 * count[j]) / px.length) }))
    .sort((a, b) => b.pct - a.pct);
}

function report(cols) {
  const rows = cols.map((c) => ({ ...c, ...hsl(c.hex) }));
  const chroma = rows.filter((r) => r.s >= 25 && r.l > 8 && r.l < 92);
  // matiz dominante = a cor cromática com mais área (ou a primeira)
  const dom = chroma.sort((a, b) => (b.pct ?? 0) - (a.pct ?? 0))[0];
  for (const r of rows) {
    if (r.l <= 18) r.papel = 'âncora escura (fundo/sombra/texto)';
    else if (r.l >= 85 && r.s < 25) r.papel = 'neutro claro (fundo/texto)';
    else if (!dom || r.s < 25) r.papel = 'neutro';
    else if (hueDist(r.h, dom.h) <= 40) r.papel = r.l < 40 ? 'dominante escura' : r.l > 65 ? 'dominante clara' : 'dominante viva';
    else r.papel = hueDist(r.h, dom.h) >= 120 ? 'ACENTO complementar' : 'acento análogo';
  }
  console.log('cor      área  H/S/L         papel');
  for (const r of rows) console.log(`${r.hex}  ${r.pct != null ? String(r.pct).padStart(3) + '%' : '  - '}  ${`${r.h}/${r.s}/${r.l}`.padEnd(12)}  ${r.papel}`);

  const alerts = [];
  const darkest = rows.reduce((a, b) => (lum(a.hex) < lum(b.hex) ? a : b));
  const lightest = rows.reduce((a, b) => (lum(a.hex) > lum(b.hex) ? a : b));
  const cr = contrast(darkest.hex, lightest.hex);
  console.log(`\ncontraste mais claro × mais escuro: ${cr.toFixed(1)}:1 (${lightest.hex} sobre ${darkest.hex})`);
  if (cr < 4.5) alerts.push('Contraste máximo < 4.5:1: falta uma cor bem clara ou bem escura para o texto.');
  if (darkest.l > 25) alerts.push('Sem âncora escura (L ≤ 25): a paleta fica "lavada"; adicione um quase-preto tingido do matiz.');
  if (darkest.l <= 3 && darkest.s < 10) alerts.push('Âncora é preto puro: prefira tingir com o matiz dominante (ex.: #18162B em vez de #000000) para soar premium.');
  const ls = rows.map((r) => r.l).sort((a, b) => a - b);
  if (ls.at(-1) - ls[0] < 50) alerts.push('Escada de luminosidade curta (< 50 pontos de L): falta separar escuro, médio e claro.');
  const fams = rows.filter((r) => r.papel.startsWith('ACENTO') || r.papel.startsWith('acento'));
  if (fams.length > 1) alerts.push(`${fams.length} acentos fora da família dominante: use no máximo 1 (2 só se forem vizinhos entre si).`);
  const acc = fams.find((f) => f.pct != null && f.pct > 15);
  if (acc) alerts.push(`Acento ${acc.hex} ocupa ${acc.pct}% da área: acento é para 5–10% (olho, detalhe, CTA), salvo o modo "choque" de propósito.`);
  console.log(alerts.length ? '\nALERTAS:\n- ' + alerts.join('\n- ') : '\nOK: segue as regras de paleta.');
}

// ---------- gerar: aplica as leis a QUALQUER cor de partida ----------
const fromHsl = (h, s, l) => {
  h = ((h % 360) + 360) % 360; s = Math.max(0, Math.min(100, s)) / 100; l = Math.max(0, Math.min(100, l)) / 100;
  const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return toHex(f(0) * 255, f(8) * 255, f(4) * 255);
};
const EMO = { // emoção/nicho -> matiz de partida
  luxo: 275, criatividade: 280, misterio: 265, tecnologia: 220, confianca: 215, saude: 150, dinheiro: 140,
  natureza: 110, energia: 25, fome: 15, urgencia: 5, paixao: 350, jovem: 320, calma: 195, fitness: 205, beleza: 330,
};
const TONS = { neon: [92, 50], vivo: [78, 48], premium: [48, 44], realista: [38, 40] }; // [S dominante, L dominante]
function gerar(base, modo = 'complementar', tom = 'vivo') {
  let H, S, L;
  if (/^#?[0-9a-f]{6}$/i.test(base)) ({ h: H, s: S, l: L } = hsl(base.startsWith('#') ? base : '#' + base));
  else if (EMO[base]) { H = EMO[base]; [S, L] = TONS[tom] || TONS.vivo; }
  else { console.log('base: #hex ou uma de: ' + Object.keys(EMO).join(', ')); return; }
  if (!/^#?[0-9a-f]{6}$/i.test(base)) [S, L] = TONS[tom] || TONS.vivo;
  const sLo = Math.max(25, S * 0.55);
  const pal = [
    [fromHsl(H - 8, Math.min(60, S * 0.6), 9), 'âncora 60% (preto tingido)'],
    [fromHsl(H, S, Math.min(55, Math.max(35, L))), 'dominante 30%'],
  ];
  const clara = (dh) => fromHsl(H + dh, Math.max(30, S - 25), 76);
  if (modo === 'mono') pal.push([fromHsl(H + 8, Math.min(100, S + 5), 58), 'brilho'], [clara(12), 'clara/fundo leve']);
  else if (modo === 'analogo') pal.push([fromHsl(H - 40, S, 36), 'base vizinha fria'], [fromHsl(H + 30, Math.min(100, S + 5), 64), 'luz vizinha quente']);
  else if (modo === 'complementar') pal.push([clara(10), 'clara'], [fromHsl(H + 165, 88, 68), 'ACENTO 10% (mesmo L da clara)']);
  else if (modo === 'humano') pal.push([clara(15), 'luz fria'], [fromHsl(20, 55, 77), 'acento pele/quente']);
  else if (modo === 'choque') pal.push([fromHsl(H, sLo + 30, 26), 'sombra do sujeito'], [fromHsl(H + 165, 98, 50), 'FUNDO choque ~50%']);
  else { console.log('modo: mono | analogo | complementar | humano | choque'); return; }
  console.log(`base H${Math.round(H)} S${Math.round(S)} · modo ${modo} · tom ${tom}\n`);
  report(pal.map(([hex, papel]) => ({ hex, papelSugerido: papel })));
  console.log('\nPapéis:'); pal.forEach(([hex, p]) => console.log(`  ${hex}  ${p}`));
  console.log(`\nCSS:\n  --ancora:${pal[0][0]}; --dominante:${pal[1][0]}; --p3:${pal[2][0]}; --p4:${pal[3][0]};`);
}

const [cmd, arg, k, t] = process.argv.slice(2);
if (cmd === 'extrair' && arg) report(extract(arg, +(k || 6)));
else if (cmd === 'checar' && arg) report(arg.split(/[,\s]+/).filter(Boolean).map((hex) => ({ hex: hex.toUpperCase() })));
else if (cmd === 'gerar' && arg) gerar(arg.toLowerCase(), k, t);
else console.log(`uso:
  node paleta.mjs gerar <#hex | emoção> [mono|analogo|complementar|humano|choque] [neon|vivo|premium|realista]
  node paleta.mjs checar "#hex,#hex,..."
  node paleta.mjs extrair <imagem> [k]
emoções: ${Object.keys(EMO).join(', ')}`);
