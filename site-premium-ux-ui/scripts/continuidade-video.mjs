// Continuidade de um vídeo de rolagem (um plano só, sem corte, sem coisa surgindo do nada): tira de quadros + fatos medidos pelo ffmpeg.
// Uso: node continuidade-video.mjs <arquivo.mp4 | http://localhost:3001/video/scroll.mp4> [--saida ./revisao] [--nome cena1-d] [--quadros 16]
// Saída: <nome>-tira.jpg (quadros em ordem, do início ao fim) e <nome>-continuidade.json; imprime o resumo.
// Medidas (para cada quadro consecutivo):
//   corte brusco  = scene score do ffmpeg ≥ 0,20 (troca de plano; um corte entre cenas escuras parecidas mediu 0,31)                     → reprova vídeo de rolagem
//   pico local    = score ≥ 0,03 e ≥ 6× a mediana do vídeo (objeto que surge/some, salto de perspectiva) → olhar na tira
//   salto de luz  = brilho médio (YAVG) muda ≥ 10 de um quadro para o seguinte        → olhar na tira
// É heurística: o número aponta ONDE olhar; quem decide é o olho na tira (references/revisao-final.md §2).
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const FFMPEG = process.env.FFMPEG || 'ffmpeg', FFPROBE = process.env.FFPROBE || 'ffprobe';
const rodar = (bin, a) => execFileSync(bin, a, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] });

export function analisarVideo(src, { saida = '.', nome = 'video', quadros = 16, largura = 240 } = {}) {
  fs.mkdirSync(saida, { recursive: true });
  const r = { src, nome, duracao: 0, quadrosTotais: 0, cortes: [], picos: [], saltosLuz: [], scoreMediano: 0, scoreMax: 0, tira: null, erro: null };
  try {
    const p = rodar(FFPROBE, ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'format=duration:stream=avg_frame_rate,width,height', '-of', 'json', src]);
    const j = JSON.parse(p); r.duracao = +(+j.format?.duration || 0).toFixed(2); const st = j.streams?.[0] || {};
    const [a, b] = String(st.avg_frame_rate || '30/1').split('/').map(Number); r.fps = b ? +(a / b).toFixed(2) : 30; r.tamanho = `${st.width}x${st.height}`;
  } catch (e) { r.erro = 'ffprobe: ' + String(e.stderr || e.message).split('\n').slice(-2).join(' ').slice(0, 160); return r; }
  // um passe: brilho médio e scene score de cada quadro
  let txt = '';
  try { txt = rodar(FFMPEG, ['-hide_banner', '-nostats', '-i', src, '-an', '-vf', 'scale=320:-2,signalstats,select=gte(scene\\,0),metadata=print:file=-', '-f', 'null', '-']); }
  catch (e) { txt = String(e.stdout || ''); if (!txt) { r.erro = 'ffmpeg: ' + String(e.stderr || e.message).split('\n').slice(-2).join(' ').slice(0, 160); return r; } }
  const qs = []; let atual = null;
  for (const l of txt.split(/\r?\n/)) {
    const m = l.match(/pts_time:([\d.]+)/); if (m) { atual = { t: +m[1] }; qs.push(atual); continue; }
    if (!atual) continue;
    const s = l.match(/lavfi\.scene_score=([\d.]+)/); if (s) atual.score = +s[1];
    const y = l.match(/lavfi\.signalstats\.YAVG=([\d.]+)/); if (y) atual.y = +y[1];
  }
  r.quadrosTotais = qs.length;
  const sc = qs.slice(1).map(q => q.score || 0).sort((a, b) => a - b);
  r.scoreMediano = +(sc[Math.floor(sc.length / 2)] || 0).toFixed(4); r.scoreMax = +(sc[sc.length - 1] || 0).toFixed(3);
  for (let i = 1; i < qs.length; i++) {
    const q = qs[i], s = q.score || 0, pos = r.duracao ? +(q.t / r.duracao).toFixed(3) : 0, em = { t: +q.t.toFixed(2), pos, quadro: Math.min(quadros, Math.floor(pos * quadros) + 1) };
    if (s >= 0.2) r.cortes.push({ ...em, score: +s.toFixed(3) });
    else if (s >= 0.03 && s >= r.scoreMediano * 6) r.picos.push({ ...em, score: +s.toFixed(3) });
    if (q.y != null && qs[i - 1].y != null && Math.abs(q.y - qs[i - 1].y) >= 10) r.saltosLuz.push({ ...em, delta: +(q.y - qs[i - 1].y).toFixed(1) });
  }
  r.picos = r.picos.sort((a, b) => b.score - a.score).slice(0, 8).sort((a, b) => a.t - b.t);
  // tira: N quadros espaçados por igual, em 2 linhas
  const col = Math.ceil(quadros / 2), arq = path.join(saida, `${nome}-tira.jpg`);
  try { rodar(FFMPEG, ['-hide_banner', '-loglevel', 'error', '-y', '-i', src, '-vf', `fps=${(quadros / Math.max(.5, r.duracao)).toFixed(4)},scale=${largura}:-2,tile=${col}x2:padding=4:color=black`, '-frames:v', '1', '-q:v', '4', arq]); r.tira = arq; }
  catch (e) { r.erro = (r.erro ? r.erro + ' | ' : '') + 'tira: ' + String(e.stderr || e.message).split('\n')[0].slice(0, 120); }
  r.veredito = r.cortes.length ? 'REPROVA: corte brusco (um vídeo de rolagem é um plano só)' : (r.picos.length || r.saltosLuz.length) ? 'OLHAR: picos ou saltos de luz nos quadros indicados (objeto surgindo, perspectiva ou luz que salta?)' : 'ok: sem corte, sem pico, sem salto de luz';
  fs.writeFileSync(path.join(saida, `${nome}-continuidade.json`), JSON.stringify(r, null, 1));
  return r;
}

export const resumoContinuidade = r => r.erro && !r.quadrosTotais ? `${r.nome}: não deu para medir (${r.erro})` :
  `${r.nome}: ${r.duracao} s, ${r.quadrosTotais} quadros · ${r.veredito}` +
  (r.cortes.length ? `\n  cortes: ${r.cortes.map(c => `${c.t} s (quadro ${c.quadro} da tira, score ${c.score})`).join('; ')}` : '') +
  (r.picos.length ? `\n  picos locais: ${r.picos.map(c => `${c.t} s (quadro ${c.quadro}, ${c.score})`).join('; ')}` : '') +
  (r.saltosLuz.length ? `\n  saltos de luz: ${r.saltosLuz.slice(0, 6).map(c => `${c.t} s (quadro ${c.quadro}, ${c.delta > 0 ? '+' : ''}${c.delta})`).join('; ')}` : '') +
  `\n  score mediano ${r.scoreMediano}, máximo ${r.scoreMax}${r.tira ? `\n  tira: ${r.tira}` : ''}`;

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const av = process.argv.slice(2), a = {}, pos = [];
  for (let i = 0; i < av.length; i++) { if (av[i].startsWith('--')) { const p = av[i + 1]; a[av[i].slice(2)] = p && !p.startsWith('--') ? av[++i] : true; } else pos.push(av[i]); }
  if (!pos[0]) { console.error('Uso: node continuidade-video.mjs <video|url> [--saida ./revisao] [--nome cena1-d] [--quadros 16]'); process.exit(1); }
  const r = analisarVideo(pos[0], { saida: path.resolve(a.saida || '.'), nome: a.nome || path.basename(pos[0]).replace(/\.[^.]+$/, ''), quadros: +a.quadros || 16 });
  console.log(resumoContinuidade(r));
  process.exit(r.cortes.length ? 1 : 0);
}
