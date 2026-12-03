// Busca no acervo. Uso: node buscar.mjs [--texto joia] [--nicho fashion] [--estilo 3d] [--lib three] [--desde 2022] [--fonte awwwards] [--limite 20]
//   [--componente marquee,cursor]  sites que têm TODOS esses itens do kit base (ids: preloader-contador, transicao, split, revela,
//   magnetico, cursor, marquee, lista-imagem, grao, grid, rodape). Coleta nova: dados.json > componentes (medido na página).
//   Acervo antigo: deduzido do estrutura.json (cursor, marquee, split, transicao, preloader-contador, rodape) e marcado "(deduzido)".
import fs from 'node:fs';
import path from 'node:path';
import { args, pastaFonte } from './_comum.mjs';
import { capturaInvalida } from '../qualidade.mjs';
import { componentesDeRegistro } from '../detectar-componentes.mjs';

const a = args(); const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const fontes = a.fonte ? [a.fonte] : ['awwwards', 'onepagelove'];
const querComp = String(a.componente || '').split(',').map(s => s.trim()).filter(Boolean);
const lerJson = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return null; } };
let achados = [];
for (const f of fontes) {
  let L = []; try { L = JSON.parse(fs.readFileSync(path.join(pastaFonte(f), 'acervo.json'), 'utf8')); } catch { continue; }
  for (const s of L) {
    if (s.erroDesktop || capturaInvalida(s)) continue;
    const alvo = norm([s.titulo, s.url, s.nicho, ...(s.generos || []), ...(s.estilos || [])].join(' '));
    if (a.texto && !alvo.includes(norm(a.texto))) continue;
    if (a.nicho && !norm(s.nicho).includes(norm(a.nicho))) continue;
    if (a.estilo && !(s.estilos || []).some(e => norm(e).includes(norm(a.estilo)))) continue;
    if (a.lib && !s.libs?.[a.lib]) continue;
    if (a.desde && (s.ano || 0) < +a.desde) continue;
    let comp = null, deduzido = false;
    if (querComp.length) {
      const pasta = path.join(pastaFonte(f), s.slug);
      const dados = Array.isArray(s.componentes) ? s : (lerJson(path.join(pasta, 'dados.json')) || s);
      deduzido = !Array.isArray(dados.componentes);
      comp = componentesDeRegistro(dados, lerJson(path.join(pasta, 'estrutura.json')) || {});
      if (!querComp.every(c => comp.includes(c))) continue;
    }
    achados.push({ fonte: f, ...s, _comp: comp, _deduzido: deduzido });
  }
}
achados.sort((x, y) => (y.ano || 0) - (x.ano || 0));
const n = +a.limite || 20;
console.log(`${achados.length} sites; mostrando ${Math.min(n, achados.length)}:\n`);
for (const s of achados.slice(0, n)) console.log(`- ${s.titulo} (${s.ano ?? '?'}, ${s.fonte}) ${s.nicho}${s._comp ? `\n  componentes: ${s._comp.join(', ')}${s._deduzido ? ' (deduzido do estrutura.json)' : ''}` : ''}\n  ${s.urlFinal || s.url}\n  ${path.join(pastaFonte(s.fonte), s.slug)}`);
