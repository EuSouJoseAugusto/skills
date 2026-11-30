// Revisão objetiva dos vídeos do site: qualidade (não perder na compressão), emendas (sem pulo) e ritmo (scroll linear).
// Precisa de ffmpeg com libvmaf. Código de saída 1 se algum portão reprovar.
// Uso:
//   node revisar-video.mjs qualidade <mestre> <final>          VMAF na resolução do mestre (portão: >= 95)
//   node revisar-video.mjs emenda <A> <B> [...]                SSIM na emenda (portão: >= 0.95). Vídeo em A = último quadro; em B = primeiro. Imagem vale como é.
//   node revisar-video.mjs ritmo <video> [--saida lut.json]    mede o movimento e grava a tabela que deixa o scrub com velocidade constante
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const [modo, ...resto] = process.argv.slice(2);
const i = resto.indexOf('--saida'); const saida = i >= 0 ? resto.splice(i, 2)[1] : null;
const ff = (cmd, args) => { const r = spawnSync(cmd, args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }); if (r.status !== 0) throw new Error(`${cmd} falhou:\n${(r.stderr || r.error?.message || '').slice(-800)}`); return r.stdout + r.stderr; };
const info = f => { const j = JSON.parse(spawnSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height:format=duration', '-of', 'json', f], { encoding: 'utf8' }).stdout); return { w: j.streams[0].width, h: j.streams[0].height, d: +j.format.duration || 0 }; };
const ehVideo = f => /\.(mp4|webm|mov|mkv)$/i.test(f);

if (modo === 'qualidade' && resto.length === 2) {
  const [mestre, final] = resto, m = info(mestre), f = info(final);
  const log = ff('ffmpeg', ['-hide_banner', '-i', final, '-i', mestre, '-lavfi', `[0]scale=${m.w}:${m.h}:flags=bicubic,setpts=PTS-STARTPTS[d];[1]setpts=PTS-STARTPTS[r];[d][r]libvmaf=shortest=1`, '-f', 'null', '-']);
  const v = +log.match(/VMAF score: ([\d.]+)/)[1], menor = f.w < m.w || f.h < m.h, ok = v >= 95 && !menor;
  console.log(`${ok ? 'OK ' : 'FAIL'} qualidade ${path.basename(final)}: VMAF ${v.toFixed(1)} (mínimo 95)${menor ? ` · resolução reduzida de ${m.w}x${m.h} para ${f.w}x${f.h}` : ''}`);
  process.exit(ok ? 0 : 1);
}

if (modo === 'emenda' && resto.length >= 2) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'emenda-'));
  const quadro = (f, fim, n) => { if (!ehVideo(f)) return f; const out = path.join(tmp, `${n}.png`); ff('ffmpeg', ['-v', 'error', '-y', ...(fim ? ['-sseof', '-0.2'] : []), '-i', f, ...(fim ? ['-update', '1'] : ['-frames:v', '1']), out]); return out; };
  let falhou = false;
  for (let k = 0; k + 1 < resto.length; k++) {
    const a = quadro(resto[k], true, `a${k}`), b = quadro(resto[k + 1], false, `b${k}`), A = info(a);
    const log = ff('ffmpeg', ['-hide_banner', '-i', a, '-i', b, '-lavfi', `[0]format=yuv420p[x];[1]scale=${A.w}:${A.h},format=yuv420p[y];[x][y]ssim`, '-f', 'null', '-']);
    const s = +log.match(/All:([\d.]+)/)[1], ok = s >= 0.95; falhou ||= !ok;
    console.log(`${ok ? 'OK ' : 'FAIL'} emenda ${path.basename(resto[k])} -> ${path.basename(resto[k + 1])}: SSIM ${s.toFixed(3)} (mínimo 0.950)`);
  }
  fs.rmSync(tmp, { recursive: true, force: true });
  process.exit(falhou ? 1 : 0);
}

if (modo === 'ritmo' && resto.length === 1) {
  const video = resto[0], { d } = info(video);
  const log = ff('ffmpeg', ['-hide_banner', '-i', video, '-vf', 'signalstats,metadata=print:key=lavfi.signalstats.YDIF', '-f', 'null', '-']);
  const mov = [...log.matchAll(/YDIF=([\d.]+)/g)].map(m => +m[1]).slice(1);
  const suave = mov.map((_, k) => { const j = mov.slice(Math.max(0, k - 4), k + 5); return j.reduce((s, x) => s + x, 0) / j.length; });
  const media = suave.reduce((s, x) => s + x, 0) / suave.length;
  const peso = suave.map(x => Math.max(x, media * .3)); // piso: trecho quase parado não some da rolagem
  const acum = [0]; for (const p of peso) acum.push(acum.at(-1) + p);
  const total = acum.at(-1), passos = 40, lut = [];
  for (let n = 0, k = 0; n <= passos; n++) { const alvo = total * n / passos; while (k < acum.length - 2 && acum[k + 1] < alvo) k++; const frac = (alvo - acum[k]) / (acum[k + 1] - acum[k]); lut.push(+(((k + Math.min(1, Math.max(0, frac))) / (acum.length - 1))).toFixed(4)); }
  const porMeio = []; for (let k = 0; k < mov.length; k += 12) { const j = mov.slice(k, k + 12); porMeio.push(j.reduce((s, x) => s + x, 0) / j.length); }
  const razao = Math.max(...porMeio) / Math.max(.1, Math.min(...porMeio));
  console.log(`${razao <= 2 ? 'OK ' : 'AVISO'} ritmo ${path.basename(video)} (${d.toFixed(1)} s): movimento varia ${razao.toFixed(1)}x (${porMeio.map(x => x.toFixed(1)).join(' ')})`);
  if (razao > 2) console.log('  Se o vídeo é ligado à rolagem, use a tabela: currentTime = duração * interpolar(lut, progresso). Se roda sozinho, refaça com movimento uniforme.');
  const json = JSON.stringify(lut);
  if (saida) { fs.writeFileSync(saida, json); console.log(`  tabela gravada em ${saida}`); } else console.log(`  lut = ${json}`);
  process.exit(0);
}

console.error('Uso: node revisar-video.mjs qualidade <mestre> <final> | emenda <A> <B> [...] | ritmo <video> [--saida lut.json]');
process.exit(2);
