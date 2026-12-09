// Mede o retângulo da tela lisa de um celular/notebook numa foto do Flow, já no quadro 1080×1920 do vídeo.
// Usa ffmpeg (no PATH) para ler os pixels e preenche a região a partir de uma semente.
//
// Uso:
//   node medir-tela.mjs <imagem> <#cor-da-tela> [semX semY] [tolerancia]
//   ex.: node medir-tela.mjs assets/img/c3.jpg "#F2F6FF" 540 960
//
// Saída: x, y, w, h da tela no quadro do vídeo (a imagem é ajustada em cover para 1080×1920, como `object-fit: cover`)
// e a largura da tela no topo, meio e base: se variar, o celular está inclinado ou em perspectiva
// (centralize o conteúdo em vez de cobrir a tela inteira).
import { execFileSync } from "node:child_process";

const [img, cor, sx, sy, tolArg] = process.argv.slice(2);
if (!img || !cor) {
  console.error('uso: node medir-tela.mjs <imagem> <#cor> [semX semY] [tolerancia]');
  process.exit(1);
}
const W = 1080, H = 1920;
const hex = cor.replace("#", "");
const alvo = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
const tol = Number(tolArg ?? 55);
const raw = execFileSync("ffmpeg", ["-v", "error", "-i", img, "-vf", `scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H}`, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], { maxBuffer: W * H * 3 + 1024 });

const ok = (x, y) => {
  const i = (y * W + x) * 3;
  return Math.abs(raw[i] - alvo[0]) < tol && Math.abs(raw[i + 1] - alvo[1]) < tol && Math.abs(raw[i + 2] - alvo[2]) < tol;
};

let semente = [Number(sx ?? W / 2) | 0, Number(sy ?? H / 2) | 0];
if (!ok(...semente)) {
  // procura o pixel da cor mais próximo da semente
  let melhor = null;
  for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) {
    if (!ok(x, y)) continue;
    const d = (x - semente[0]) ** 2 + (y - semente[1]) ** 2;
    if (!melhor || d < melhor[0]) melhor = [d, x, y];
  }
  if (!melhor) { console.error("cor não encontrada; aumente a tolerância ou confira a cor"); process.exit(2); }
  semente = [melhor[1], melhor[2]];
}

const visto = new Uint8Array(W * H);
const fila = [semente];
visto[semente[1] * W + semente[0]] = 1;
const linhas = new Map();
let n = 0;
while (fila.length) {
  const [x, y] = fila.pop();
  n++;
  const l = linhas.get(y) ?? [x, x];
  l[0] = Math.min(l[0], x); l[1] = Math.max(l[1], x); linhas.set(y, l);
  for (const [nx, ny] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
    if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
    const k = ny * W + nx;
    if (visto[k] || !ok(nx, ny)) continue;
    visto[k] = 1; fila.push([nx, ny]);
  }
}
const ys = [...linhas.keys()].sort((a, b) => a - b);
const y0 = ys[0], y1 = ys.at(-1);
let x0 = W, x1 = 0;
for (const [a, b] of linhas.values()) { x0 = Math.min(x0, a); x1 = Math.max(x1, b); }
const larg = (y) => { const l = linhas.get(y); return l ? l[1] - l[0] + 1 : null; };
const meio = ys[Math.floor(ys.length / 2)];
console.log(JSON.stringify({
  x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1, pixels: n,
  largura: { topo: larg(ys[Math.min(40, ys.length - 1)]), meio: larg(meio), base: larg(ys[Math.max(0, ys.length - 41)]) },
  css: `left:${x0}px; top:${y0}px; width:${x1 - x0 + 1}px; height:${y1 - y0 + 1}px;`,
}, null, 2));
