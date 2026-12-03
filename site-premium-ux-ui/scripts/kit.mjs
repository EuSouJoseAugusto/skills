// Kit base obrigatório (references/kit-base.md): copia os módulos 12–22 para um projeto e liga os itens escolhidos.
// Usado pelo criar-projeto.mjs. Direto: node kit.mjs --stack html|next --saida ./meu-site [--sem-kit marquee|tudo] [--com-kit cursor,grao,grid] [--listar]
//   HTML: src/kit/<id>.js + <id>.css e src/kit/index.js (iniciarKit), importado pelo src/main.js do starter.
//   Next: components/kit/<id>.js, app/kit.css e components/Kit.js (itens globais uma vez; itens da página refeitos a cada rota).
// Item desligado: some o bloco <!-- kit:<id> -->…<!-- /kit:<id> --> (ou {/* kit:<id> */}…) e o token do data-kit.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const MODULOS = path.join(AQUI, '..', 'starters', 'modulos');
export const KIT = JSON.parse(fs.readFileSync(path.join(MODULOS, 'kit.json'), 'utf8'));
const GLOBAIS = ['preloader-contador', 'cursor', 'grao', 'grid']; // ligam uma vez por carregamento (Next: no primeiro efeito)

// padrão: os itens sem "padrao": false; --com-kit liga os de assinatura (cursor, grao, grid) quando o conceito pede
export function itensLigados(sem, com) {
  const fora = String(sem || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
  const extra = String(com || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
  if (fora.includes('tudo') || fora.includes('todos')) return [];
  const ids = KIT.itens.map(i => i.id), desconhecidos = [...fora, ...extra].filter(f => !ids.includes(f));
  if (desconhecidos.length) console.log(`   AVISO: --sem-kit/--com-kit com item desconhecido (${desconhecidos.join(', ')}). Itens: ${ids.join(', ')}, tudo.`);
  return KIT.itens.filter(i => !fora.includes(i.id) && (i.padrao !== false || extra.includes(i.id)));
}

// remove blocos e tokens dos itens desligados num arquivo de marcação (HTML ou JSX)
export function limparMarcacao(s, desligados) {
  for (const id of desligados) {
    const e = id.replace(/[-]/g, '\\-');
    s = s.replace(new RegExp(`[ \\t]*<!-- kit:${e} -->[\\s\\S]*?<!-- /kit:${e} -->\\r?\\n?`, 'g'), '');
    s = s.replace(new RegExp(`[ \\t]*\\{/\\* kit:${e} \\*/\\}[\\s\\S]*?\\{/\\* /kit:${e} \\*/\\}\\r?\\n?`, 'g'), '');
    s = s.replace(/ data-kit="([^"]*)"/g, (m, v) => { const r = v.split(/\s+/).filter(t => t && t !== id); return r.length ? ` data-kit="${r.join(' ')}"` : ''; });
  }
  return s;
}

export function montarKit({ stack = 'html', saida, sem, com } = {}) {
  const ligados = itensLigados(sem, com), desligados = KIT.itens.filter(i => !ligados.includes(i)).map(i => i.id);
  const ler = (it, arq) => fs.readFileSync(path.join(MODULOS, it.pasta, arq), 'utf8');
  const cab = `// GERADO pelo scripts/kit.mjs (skill site-premium-ux-ui). Itens ligados: ${ligados.map(i => i.id).join(', ') || 'nenhum'}.${desligados.length ? ` Desligados: ${desligados.join(', ')}.` : ''}\n// Para mudar: rode de novo o criar-projeto/kit.mjs com --sem-kit, ou edite à mão. Fonte de cada item: starters/modulos/<12-22>/README.md\n`;
  if (stack === 'next') {
    const pasta = path.join(saida, 'components', 'kit'); fs.mkdirSync(pasta, { recursive: true });
    for (const it of ligados) fs.writeFileSync(path.join(pasta, `${it.id}.js`), ler(it, 'modulo.js'));
    fs.writeFileSync(path.join(saida, 'app', 'kit.css'), `/* GERADO pelo scripts/kit.mjs: CSS dos itens do kit base ligados (${ligados.map(i => i.id).join(', ') || 'nenhum'}) */\n` + ligados.map(it => `/* ---- ${it.id} ---- */\n${ler(it, 'modulo.css')}`).join('\n'));
    const glob = ligados.filter(i => GLOBAIS.includes(i.id)), pag = ligados.filter(i => !GLOBAIS.includes(i.id) && i.id !== 'transicao'), trans = ligados.find(i => i.id === 'transicao');
    const js = `'use client';\n${cab}import { useEffect${trans ? ', useRef' : ''} } from 'react';\nimport { usePathname${trans ? ', useRouter' : ''} } from 'next/navigation';\n`
      + ligados.map(i => `import { ${i.funcao} } from './kit/${i.id}';`).join('\n') + `\n\nexport default function Kit() {\n  const pathname = usePathname();\n`
      + (trans ? `  const router = useRouter(), transicao = useRef(null), primeira = useRef(true);\n` : '')
      + `  // itens globais: uma vez por carregamento\n  useEffect(() => {\n    const fins = [${glob.map(i => `${i.funcao}()`).join(', ')}];\n${trans ? `    transicao.current = iniciarTransicao({ navegar: url => router.push(url) }); fins.push(transicao.current);\n` : ''}    return () => fins.forEach(f => f?.());\n  }, []); // eslint-disable-line react-hooks/exhaustive-deps\n`
      + `  // itens da página: refeitos a cada rota (o conteúdo muda)\n  useEffect(() => {\n    const fins = [${pag.map(i => `${i.funcao}()`).join(', ')}];\n${trans ? `    if (primeira.current) primeira.current = false; else transicao.current?.revelar?.();\n` : ''}    return () => fins.forEach(f => f?.());\n  }, [pathname]);\n  return null;\n}\n`;
    fs.writeFileSync(path.join(saida, 'components', 'Kit.js'), js);
    trocarContador(path.join(saida, 'components', 'Abertura.js'), ligados, true);
    for (const a of ['app/page.js', 'components/Abertura.js']) { const f = path.join(saida, a); if (fs.existsSync(f)) fs.writeFileSync(f, limparMarcacao(fs.readFileSync(f, 'utf8'), desligados)); }
  } else {
    const pasta = path.join(saida, 'src', 'kit'); fs.mkdirSync(pasta, { recursive: true });
    for (const it of ligados) { fs.writeFileSync(path.join(pasta, `${it.id}.js`), ler(it, 'modulo.js')); fs.writeFileSync(path.join(pasta, `${it.id}.css`), ler(it, 'modulo.css')); }
    const js = cab + ligados.map(i => `import './${i.id}.css';\nimport { ${i.funcao} } from './${i.id}.js';`).join('\n')
      + `\n\nexport const KIT = ${JSON.stringify(ligados.map(i => i.id))};\n// liga todos os itens; devolve destruir() (remove ouvintes, observadores e o que foi criado no DOM)\nexport function iniciarKit() {\n  const fins = [${ligados.map(i => `${i.funcao}()`).join(', ')}];\n  return () => fins.forEach(f => f?.());\n}\n`;
    fs.writeFileSync(path.join(pasta, 'index.js'), js);
    const idx = path.join(saida, 'public', 'index.html');
    if (fs.existsSync(idx)) { trocarContador(idx, ligados, false); fs.writeFileSync(idx, limparMarcacao(fs.readFileSync(idx, 'utf8'), desligados)); }
  }
  return { ligados: ligados.map(i => i.id), desligados };
}

// preloader-contador ligado: o .abertura-num do módulo 10 vira o contador de odômetro (o abertura.js escreve no .abertura-num, então ele sai)
function trocarContador(arq, ligados, jsx) {
  if (!fs.existsSync(arq)) return;
  let s = fs.readFileSync(arq, 'utf8');
  if (ligados.some(i => i.id === 'preloader-contador')) {
    s = jsx ? s.replace(/<span className="abertura-num"[^>]*>0<\/span>\{\/\* kit:preloader-contador[^}]*\}/, '<span className="abertura-num abertura-contador" data-kit="preloader-contador" aria-hidden="true" suppressHydrationWarning>000</span>')
      : s.replace(/<span class="abertura-num"[^>]*>0<\/span><!-- kit:preloader-contador[^>]*-->/, '<span class="abertura-contador" data-kit="preloader-contador" aria-hidden="true">000</span>');
  } else s = s.replace(/\{\/\* kit:preloader-contador[^}]*\}/, '').replace(/<!-- kit:preloader-contador[^>]*-->/, '');
  fs.writeFileSync(arq, s);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const a = {}; const av = process.argv.slice(2); for (let i = 0; i < av.length; i++) if (av[i].startsWith('--')) { const p = av[i + 1]; a[av[i].slice(2)] = p && !p.startsWith('--') ? av[++i] : true; }
  if (a.listar || !a.saida) { console.log('Kit base (mínimo ' + KIT.minimo + ' no verificador):\n' + KIT.itens.map(i => `  ${i.id.padEnd(19)} ${i.pasta.padEnd(24)} ~${i.pesoKb} KB${i.gsap ? ' + GSAP' : ''}  ${i.nome}${i.padrao === false ? ' (só com --com-kit)' : ''}`).join('\n') + '\nUso: node kit.mjs --stack html|next --saida ./meu-site [--sem-kit marquee|tudo] [--com-kit cursor,grao,grid]'); process.exit(0); }
  const r = montarKit({ stack: String(a.stack || 'html').startsWith('n') ? 'next' : 'html', saida: path.resolve(a.saida), sem: a['sem-kit'], com: a['com-kit'] });
  console.log(`kit: ${r.ligados.length} ligados (${r.ligados.join(', ')})${r.desligados.length ? `; desligados: ${r.desligados.join(', ')}` : ''}`);
}
