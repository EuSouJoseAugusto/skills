// Ponte acervo → biblioteca: escolhe UM componente da biblioteca local (skill biblioteca-componentes) por seção do site,
// a partir do tipo de site, do tema e das referências escolhidas, e grava em brief.json > secoes[].componente.
// Uso: node escolher-componentes.mjs --tipo vitrine|portfolio|saas|institucional|editorial|evento [--tema "olaria"]
//        [--referencias "lusion.co,https://locomotive.ca,slug-do-acervo"] [--brief design/brief.json] [--stack html|next]
//        [--secoes "hero,manifesto,conteudo,prova,chamada,rodape"] [--evitar slug1,slug2] [--biblioteca <pasta>] [--json]
// Não copia nada: aponta o caminho do componente (reimplementação própria da biblioteca) e lembra das trocas de fonte (meta.substitutos).
// Texto, imagem, marca e fonte paga do site de referência nunca entram no projeto.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { perfilDe } from './layout.mjs';

const args = {}; const av = process.argv.slice(2);
for (let i = 0; i < av.length; i++) if (av[i].startsWith('--')) { const p = av[i + 1]; args[av[i].slice(2)] = p && !p.startsWith('--') ? av[++i] : true; }
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const BIB = path.resolve(args.biblioteca || process.env.BIBLIOTECA || path.join(os.homedir(), 'Documents', 'projetos', 'REA', 'biblioteca'));
const COMP = path.join(BIB, 'componentes');
if (!fs.existsSync(COMP)) { console.error(`Biblioteca não encontrada em ${COMP}. Passe --biblioteca <pasta> (a que tem componentes/ e catalogo/) ou defina BIBLIOTECA.`); process.exit(1); }

// ---- brief (opcional) ----
const arqBrief = args.brief ? path.resolve(args.brief) : null;
let brief = null; if (arqBrief) { try { brief = JSON.parse(fs.readFileSync(arqBrief, 'utf8')); } catch { console.error(`brief não encontrado ou inválido: ${arqBrief}`); process.exit(1); } }
const stack = String(args.stack || brief?.stack || 'html').startsWith('n') ? 'next' : 'html';
const versao = stack === 'next' ? 'next-js' : 'html';
const tema = args.tema || brief?.projeto?.tema || '';
const perfil = perfilDe(null, args.tipo || brief?.tipo || '');

// ---- referências: URL, domínio ou slug do acervo → domínio ----
const ACERVO = process.env.ACERVO || path.join(os.homedir(), 'Documents', 'acervos-design', 'acervo');
const dominio = u => norm(u).replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/[?#].*$/, '').replace(/\/$/, '');
const refsBrutas = String(args.referencias || '').split(',').map(s => s.trim()).filter(Boolean);
if (!refsBrutas.length && brief?.referencias?.length) refsBrutas.push(...brief.referencias.map(r => r.url).filter(Boolean));
const refs = refsBrutas.map(r => {
  if (/[./]/.test(r)) return dominio(r);
  for (const f of ['awwwards', 'onepagelove']) { try { const d = JSON.parse(fs.readFileSync(path.join(ACERVO, f, 'final', r, 'dados.json'), 'utf8')); return dominio(d.urlFinal || d.url); } catch { /* próxima fonte */ } }
  return norm(r); // slug sem dados: compara pelo nome
});
const casaRef = site => { const d = dominio(site || ''); return refs.find(r => r && (d === r || d.startsWith(r + '/') || r.startsWith(d) || d.split('.')[0] === r.split('.')[0])); };

// ---- componentes (meta.json de cada um) ----
const PRINCIPAIS = new Set(['notched-panel-footer', 'serif-accent-statement', 'odometer-counter-preloader', 'perspective-word-scroll', 'giant-word-project-showcase', 'glyph-tile-wipe', 'indexed-section-frame', 'rosette-counter-loader']);
const comps = [];
for (const cat of fs.readdirSync(COMP)) {
  const dc = path.join(COMP, cat); if (!fs.statSync(dc).isDirectory()) continue;
  for (const slug of fs.readdirSync(dc)) {
    try { const m = JSON.parse(fs.readFileSync(path.join(dc, slug, 'meta.json'), 'utf8')); if (fs.existsSync(path.join(dc, slug, versao))) comps.push({ ...m, slug: m.slug || slug, category: m.category || cat, pasta: path.join(dc, slug) }); } catch { /* sem meta */ }
  }
}

// ---- seções → categorias e palavras ----
const PAPEIS = {
  abertura: { cats: ['01-preloader'], palavras: ['contador', 'counter', 'progress', 'porcent'], kit: 'preloader-contador' },
  menu: { cats: ['03-header-e-menu'], palavras: ['menu', 'nav', 'cabecalho', 'header'] },
  hero: { cats: ['04-hero'], palavras: ['titulo', 'hero', 'video', 'imagem'] },
  manifesto: { cats: ['05-revelacao-de-texto'], palavras: ['frase', 'manifesto', 'scroll', 'linha', 'palavra'], kit: 'revela' },
  conteudo: { cats: ['07-card-ou-galeria-com-hover', '06-scroll-pinado-ou-horizontal'], palavras: ['projeto', 'produto', 'galeria', 'card', 'hover', 'lista'], kit: 'lista-imagem' },
  prova: { cats: ['11-outros', '05-revelacao-de-texto'], palavras: ['numero', 'contador', 'counter', 'logo', 'depoimento', 'marquee', 'faixa', 'estatistica', 'premio'], kit: 'marquee' },
  chamada: { cats: ['10-cta-e-footer'], palavras: ['cta', 'botao', 'chamada', 'contato', 'acao'], excluir: /rodape|footer/, kit: 'magnetico' },
  rodape: { cats: ['10-cta-e-footer'], palavras: ['rodape', 'footer', 'marca', 'grande'], exigir: /rodape|footer/, kit: 'rodape' },
  transicao: { cats: ['09-transicao-de-pagina'], palavras: ['transicao', 'cortina', 'pagina'], kit: 'transicao' },
  cursor: { cats: ['02-cursor-customizado'], palavras: ['cursor', 'ponteiro'], kit: 'cursor' },
};
const PALAVRAS_TIPO = {
  'vitrine-de-produto': ['produto', 'loja', 'colecao', 'vitrine', 'preco', 'galeria', 'imagem'],
  'portfolio-galeria': ['projeto', 'portfolio', 'estudio', 'trabalho', 'case', 'galeria'],
  'produto-digital': ['recurso', 'app', 'dados', 'painel', 'produto', 'interface'],
  'institucional': ['equipe', 'servico', 'confianca', 'contato', 'numero'],
  'editorial': ['texto', 'leitura', 'serif', 'tipografia', 'artigo', 'frase'],
  'evento-e-experiencia': ['evento', 'data', 'ingresso', 'faixa', 'marquee', 'experiencia'],
};
const secoesBrief = brief?.secoes?.map(s => s.id) || [];
const secoes = String(args.secoes || '').split(',').map(s => s.trim()).filter(Boolean);
if (!secoes.length) secoes.push(...(secoesBrief.length ? secoesBrief : ['hero', 'manifesto', 'conteudo', 'prova', 'chamada', 'rodape']));
const globais = ['abertura', 'menu', 'transicao', 'cursor'].filter(g => !secoes.includes(g));
const palavrasTema = norm(tema).split(/[^a-z0-9]+/).filter(w => w.length > 3);
const evitar = new Set(String(args.evitar || '').split(',').map(s => s.trim()).filter(Boolean));
const usados = new Set();

function escolher(id) {
  const papel = PAPEIS[id] || { cats: [], palavras: [norm(id)] };
  const txtDe = c => norm(`${c.name} ${c.description} ${(c.variations || []).join(' ')}`);
  const cands = comps.filter(c => papel.cats.includes(c.category) && !evitar.has(c.slug) && !usados.has(c.slug) && !(papel.excluir && papel.excluir.test(norm(c.name + ' ' + c.slug))) && !(papel.exigir && !papel.exigir.test(txtDe(c))));
  const lista = (cands.length ? cands : comps.filter(c => !usados.has(c.slug) && !evitar.has(c.slug))).map(c => {
    const txt = norm(`${c.name} ${c.description} ${(c.variations || []).join(' ')}`); const motivos = []; let pts = 0;
    const total = c.scores?.total || 0; pts += total * .2; if (total) motivos.push(`nota ${total}/30`);
    const r = casaRef(c.reference?.site); if (r) { pts += 6; motivos.push(`medido na referência escolhida (${c.reference.site})`); }
    const hp = papel.palavras.filter(w => txt.includes(w)); pts += Math.min(4, hp.length * 2) - (hp.length ? 0 : 3); if (hp.length) motivos.push(`papel: ${hp.slice(0, 2).join(', ')}`);
    const ht = (PALAVRAS_TIPO[perfil.id] || []).filter(w => txt.includes(w)); pts += Math.min(3, ht.length); if (ht.length) motivos.push(`tipo ${perfil.id}: ${ht.slice(0, 2).join(', ')}`);
    const hm = palavrasTema.filter(w => txt.includes(w)); pts += Math.min(3, hm.length * 1.5); if (hm.length) motivos.push(`tema: ${hm.join(', ')}`);
    if (PRINCIPAIS.has(c.slug)) { pts += 2; motivos.push('favorito do usuário'); }
    if (c.fidelidade === 'estrita') pts += 1;
    if (/\b(webgl|three|canvas 3d)\b/.test(txt)) pts -= 1; // peso: prefira os leves
    return { c, pts, motivos };
  }).sort((a, b) => b.pts - a.pts);
  const melhor = lista[0]; if (!melhor) return null;
  usados.add(melhor.c.slug);
  const c = melhor.c;
  return {
    slug: c.slug, nome: c.name, categoria: c.category, origem: 'biblioteca-componentes', versao,
    caminho: path.join(c.pasta, versao).split(path.sep).join('/'), readme: path.join(c.pasta, 'README.md').split(path.sep).join('/'),
    medidoEm: c.reference?.site || null, kit: papel.kit || null, pontos: +melhor.pts.toFixed(1), motivo: melhor.motivos.join('; '),
    trocas: (c.substitutos?.detalhes || []).filter(d => /fonte|font|imagem|logo|marca/i.test(d)).slice(0, 2),
    alternativas: lista.slice(1, 3).map(x => x.c.slug),
    regra: 'Adapte por props/variáveis CSS aos tokens do site. Não traga texto, imagem, logo, marca nem fonte paga da referência.',
  };
}

const resultado = {}; for (const s of [...secoes, ...globais]) resultado[s] = escolher(s);

if (brief) {
  brief.secoes = (brief.secoes || []).map(s => resultado[s.id] ? { ...s, componente: resultado[s.id] } : s);
  for (const s of secoes) if (!brief.secoes.some(x => x.id === s)) brief.secoes.push({ id: s, objetivo: null, referencia: null, motion: null, componente: resultado[s] });
  brief.componentesGlobais = Object.fromEntries(globais.map(g => [g, resultado[g]]));
  brief.componentesEscolha = { data: new Date().toISOString().slice(0, 10), tipo: perfil.id, referencias: refs, stack, biblioteca: BIB };
  fs.writeFileSync(arqBrief, JSON.stringify(brief, null, 2));
}

if (args.json) { console.log(JSON.stringify(resultado, null, 2)); process.exit(0); }
console.log(`Biblioteca: ${comps.length} componentes com versão ${versao} · tipo ${perfil.id} · referências: ${refs.join(', ') || 'nenhuma'}\n`);
for (const [s, r] of Object.entries(resultado)) {
  if (!r) { console.log(`- ${s}: nenhum componente`); continue; }
  console.log(`- ${s.padEnd(10)} ${r.slug} (${r.categoria})${r.kit ? ` · cobre o item do kit "${r.kit}" (mantenha data-kit="${r.kit}")` : ''}\n    ${r.motivo}\n    ${r.caminho}${r.trocas.length ? `\n    trocas já feitas na biblioteca: ${r.trocas.join(' | ').slice(0, 160)}` : ''}\n    alternativas: ${r.alternativas.join(', ')}`);
}
if (brief) console.log(`\nGravado em ${arqBrief} (secoes[].componente e componentesGlobais).`);
console.log('\nAbra o README de cada um antes de usar; adapte aos tokens. Nada de texto, imagem, marca ou fonte paga da referência.');
