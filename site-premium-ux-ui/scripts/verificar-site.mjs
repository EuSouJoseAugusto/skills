// Portão de qualidade automático: abre o site em 1440, 768 e 390 px e mede o que a rubrica exige. Gera relatório (md + json) e capturas.
// Uso: node verificar-site.mjs http://localhost:3001/ [--saida ./verificacao] [--lighthouse] [--espera 1500] [--projeto nome] [--registrar nome] [--sem-roteiro]
//        [--sem-kit] [--referencia <slug do acervo | pasta | imagem>]
//   Kit base (references/kit-base.md): conta os itens (data-kit + detecção no DOM) e reprova com menos de 4; confere hover e foco em
//   botões e links, transição entre páginas e escala tipográfica. --sem-kit: exemplo de módulo (não conta o kit; hover/foco viram WARN).
//   --referencia: grava lado-a-lado.jpg (este site × a referência, 1440 e 390 px) para comparar acabamento e composição.
//   --projeto: nome deste site (não se compara consigo no registro de identidades). --registrar: grava fontes e cores em registro/identidades.json (na entrega).
//   --sem-roteiro: exemplo de módulo ou pedido explícito sem abertura (registre em design/DECISOES.md).
// Exige playwright-core (instale no projeto, ou defina PLAYWRIGHT_CORE com o caminho) e Chrome/Edge/Chromium (ou CHROME=caminho).
// Resultado: FAIL = precisa corrigir antes de entregar; WARN = verifique e justifique; OK. Código de saída 1 se houver FAIL.
// Não substitui olhar as capturas (hierarquia, composição, identidade) nem testar em celular real.
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { detectarComponentes } from './detectar-componentes.mjs';

const args = {}; const av = process.argv.slice(2); const pos = [];
for (let i = 0; i < av.length; i++) { if (av[i].startsWith('--')) { const p = av[i + 1]; args[av[i].slice(2)] = p && !p.startsWith('--') ? av[++i] : true; } else pos.push(av[i]); }
const url = pos[0];
if (!url) { console.error('Uso: node verificar-site.mjs <url> [--saida ./verificacao] [--lighthouse]'); process.exit(1); }
const saida = path.resolve(args.saida || './verificacao'); fs.mkdirSync(saida, { recursive: true });
const espera = +args.espera || 1500;
// espera a abertura obrigatória (módulo 10) terminar antes de medir: sem isso o verificador mede a tela de carga
const esperarAbertura = async p => { const t0 = Date.now(); try { await p.waitForFunction(() => !document.querySelector('[data-abertura]') || document.documentElement.dataset.estadoAbertura === 'pronta', null, { timeout: 20000 }); return { ms: Date.now() - t0, ok: true }; } catch { return { ms: Date.now() - t0, ok: false }; } };

// ---- playwright-core e navegador ----
function carregarPlaywright() {
  const cands = [process.env.PLAYWRIGHT_CORE, path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'ferramentas', 'node_modules', 'playwright-core'), path.join(process.cwd(), 'node_modules', 'playwright-core'), path.join(os.homedir(), 'Documents', 'acervos-design', 'node_modules', 'playwright-core'), '/opt/node-tools/node_modules/playwright-core'].filter(Boolean);
  for (const c of cands) { try { return createRequire(path.join(path.resolve(c), 'package.json'))(path.resolve(c)); } catch { /* próxima */ } }
  throw new Error('playwright-core não encontrado. Rode "npm i -D playwright-core" no projeto ou defina PLAYWRIGHT_CORE.');
}
function acharChrome() {
  const cands = [process.env.CHROME, process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'ms-playwright', 'chromium-1248', 'chrome-win64', 'chrome.exe'),
    'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', '/opt/pw-browsers/chromium/chrome-linux64/chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].filter(Boolean);
  const achado = cands.find(c => fs.existsSync(c)); if (!achado) throw new Error('Chrome/Edge/Chromium não encontrado. Defina CHROME=caminho.'); return achado;
}
const { chromium } = carregarPlaywright();
const KIT = JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'starters', 'modulos', 'kit.json'), 'utf8'));

// hover e foco: amostra de até 10 links/botões; muda algo no hover? o foco pelo teclado aparece?
async function medirInteracao(p) {
  const sig = el => { const pega = (e, ps) => { const s = getComputedStyle(e, ps || null); return [s.color, s.backgroundColor, s.transform, s.translate, s.scale, s.opacity, s.textDecorationLine, s.borderColor, s.boxShadow, s.filter, s.outlineStyle, s.letterSpacing, s.backgroundSize, s.clipPath].join(';'); }; return [el, ...[...el.querySelectorAll('*')].slice(0, 4)].map(e => pega(e) + '|' + pega(e, '::before') + '|' + pega(e, '::after')).join('#'); };
  const n = await p.evaluate(() => {
    document.querySelectorAll('[data-verif-i]').forEach(e => e.removeAttribute('data-verif-i'));
    const ok = e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 8 && r.height > 8 && s.visibility !== 'hidden' && +s.opacity > .1 && !e.closest('[aria-hidden="true"], [inert], [hidden], [data-abertura], .kit-marquee-pausa'); };
    const els = [...document.querySelectorAll('main a[href], main button, header a[href], header button, footer a[href], footer button')].filter(ok);
    const pega = []; for (const zona of ['header', 'main', 'footer']) pega.push(...els.filter(e => e.closest(zona)).slice(0, zona === 'main' ? 6 : 2));
    pega.slice(0, 10).forEach((e, i) => e.setAttribute('data-verif-i', i)); return Math.min(10, pega.length);
  });
  const hover = [];
  for (let i = 0; i < n; i++) {
    const loc = p.locator(`[data-verif-i="${i}"]`);
    try {
      await loc.scrollIntoViewIfNeeded({ timeout: 2000 }); await p.mouse.move(2, 2); await p.waitForTimeout(350);
      const antes = await loc.evaluate(sig); const b = await loc.boundingBox(); if (!b) continue;
      await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 4 }); await p.waitForTimeout(500);
      const depois = await loc.evaluate(sig);
      hover.push({ el: await loc.evaluate(e => e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/)[0] : '') + ' "' + (e.innerText || e.getAttribute('aria-label') || '').trim().slice(0, 24) + '"'), muda: antes !== depois });
    } catch { /* coberto ou saiu da tela */ }
  }
  await p.mouse.move(2, 2);
  await p.evaluate(() => { document.activeElement?.blur?.(); scrollTo(0, 0); }); await p.keyboard.press('Tab'); // modo teclado: o :focus-visible passa a valer no foco por código
  const foco = await p.evaluate(() => {
    const s2 = e => { const s = getComputedStyle(e); return [s.outlineStyle, s.outlineWidth, s.outlineColor, s.boxShadow, s.backgroundColor, s.color, s.textDecorationLine, s.borderColor, s.opacity, s.transform].join(';'); };
    const els = [...document.querySelectorAll('a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter(e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 1 && r.height > 1 && s.visibility !== 'hidden' && s.display !== 'none' && !e.closest('[aria-hidden="true"], [inert], [hidden]') && e.tabIndex >= 0; }).slice(0, 12);
    const out = []; for (const e of els) { e.focus({ preventScroll: true }); const a = s2(e); e.blur(); const b = s2(e); out.push({ el: e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/)[0] : ''), visivel: a !== b }); }
    return out;
  });
  return { hover, foco };
}

// folha lado a lado: este site × referência (1440 e 390 px)
function acharReferencia(ref) {
  if (!ref) return null;
  const imgs = d => ({ d: ['recaptura-d-1.jpg', 'desktop.jpg'].map(f => path.join(d, f)).find(f => fs.existsSync(f)), m: ['recaptura-m-1.jpg', 'mobile.jpg'].map(f => path.join(d, f)).find(f => fs.existsSync(f)) });
  if (fs.existsSync(ref) && fs.statSync(ref).isFile()) return { d: path.resolve(ref), m: null, nome: path.basename(ref) };
  if (fs.existsSync(ref) && fs.statSync(ref).isDirectory()) return { ...imgs(path.resolve(ref)), nome: path.basename(ref) };
  const acervo = process.env.ACERVO || path.join(os.homedir(), 'Documents', 'acervos-design', 'acervo');
  for (const f of ['awwwards', 'onepagelove']) { const d = path.join(acervo, f, 'final', ref); if (fs.existsSync(d)) return { ...imgs(d), nome: ref }; }
  return null;
}

const itens = []; // { vp, nivel, id, msg }
const reg = (vp, nivel, id, msg) => itens.push({ vp, nivel, id, msg });

// ---- medição dentro da página ----
function medir() {
  const visivel = el => { const r = el.getBoundingClientRect(), s = getComputedStyle(el); if (!(r.width > 1 && r.height > 1 && s.visibility !== 'hidden' && s.display !== 'none')) return false; let op = 1; for (let e = el; e && e.nodeType === 1; e = e.parentElement) op *= +getComputedStyle(e).opacity; return op > 0.05; }; // opacidade dos ancestrais conta (capítulo escondido do scroll não é texto à vista)
  const parseCor = c => { const s = c.match(/color\(srgb ([^)]+)\)/); if (s) { const q = s[1].split(/[ /]+/).filter(Boolean).map(Number); return { r: q[0] * 255, g: q[1] * 255, b: q[2] * 255, a: q[3] ?? 1 }; } const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p[3] ?? 1 }; };
  const lin = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  const lum = c => 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
  const mistura = (f, b) => ({ r: f.r * f.a + b.r * (1 - f.a), g: f.g * f.a + b.g * (1 - f.a), b: f.b * f.a + b.b * (1 - f.a), a: 1 });
  const fundoEfetivo = el => { // sobe a árvore até achar fundo opaco; imagem/gradiente de fundo = indeterminado
    let cor = { r: 255, g: 255, b: 255, a: 1 }; const pilha = [];
    for (let e = el; e; e = e.parentElement) { const s = getComputedStyle(e); if (s.backgroundImage !== 'none') return null; const c = parseCor(s.backgroundColor); if (c && c.a > 0) { pilha.push(c); if (c.a >= 1) break; } }
    for (let i = pilha.length - 1; i >= 0; i--) cor = mistura(pilha[i], cor); return cor;
  };
  const out = { problemas: {} };
  const txt = document.body.innerText || '';
  out.placeholders = [...new Set((txt.match(/\[[^\]\n]{2,80}\]/g) || []))].slice(0, 6);
  out.lorem = /lorem ipsum|dolor sit amet/i.test(txt);
  // notas de produção à vista (teste cego, rodadas 1 e 3: "IMAGEM PROVISÓRIA", "FOTO A GERAR · x.webp · ver IMAGENS.md") contam como texto provisório para o juiz
  out.notasProducao = [...new Set((txt.match(/[^\n]{0,30}(imagem provis[óo]ria|foto provis[óo]ria|a gerar\b|placeholder|IMAGENS\.md|PARA-GERAR|[\w-]+\.(webp|png|jpe?g|avif|mp4))[^\n]{0,30}/gi) || []).map(s => s.trim()))].slice(0, 6);
  out.emoji = (txt.match(/\p{Extended_Pictographic}/gu) || []).filter(e => !'©®™‼⁉'.includes(e)).length; // ©, ® e ™ são símbolos de texto, não emoji
  out.h1 = [...document.querySelectorAll('h1')].map(h => ({ texto: h.innerText.trim().slice(0, 80), px: Math.round(parseFloat(getComputedStyle(h).fontSize)), visivel: visivel(h) }));
  out.overflowX = document.documentElement.scrollWidth - innerWidth;
  out.lang = document.documentElement.lang; out.titulo = document.title; out.desc = document.querySelector('meta[name=description]')?.content || '';
  out.viewportMeta = !!document.querySelector('meta[name=viewport]');
  const imgs = [...document.images]; out.imgs = imgs.length; out.imgsSemAlt = imgs.filter(i => !i.hasAttribute('alt')).length; out.imgsQuebradas = imgs.filter(i => i.complete && i.naturalWidth === 0).length;
  out.videos = document.querySelectorAll('video').length; out.videosSemPoster = [...document.querySelectorAll('video')].filter(v => !v.poster && !v.closest('[data-abertura]')).length; // o da abertura não leva pôster de propósito (módulo 10)
  // fontes e tamanhos de texto reais
  const fam = new Map(); let pequenos = 0, corpoPx = 0, nTxt = 0; const baixos = []; let amostras = 0, indef = 0, gradTexto = 0;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const vistos = new Set();
  for (let n; (n = walker.nextNode());) {
    const t = n.textContent.trim(); const el = n.parentElement; if (!t || !el || vistos.has(el) || !visivel(el)) continue; vistos.add(el);
    if (/^(SCRIPT|STYLE|NOSCRIPT)$/.test(el.tagName)) continue;
    const s = getComputedStyle(el), ctm = el instanceof SVGGraphicsElement && el.getScreenCTM ? el.getScreenCTM() : null, px = parseFloat(s.fontSize) * (ctm ? Math.hypot(ctm.a, ctm.b) : 1), f = s.fontFamily.split(',')[0].replace(/["']/g, '').trim();
    fam.set(f, (fam.get(f) || 0) + 1); nTxt++; if (el.tagName === 'P') corpoPx = Math.max(corpoPx, px);
    if (px < 12) pequenos++;
    if (s.backgroundClip === 'text' || s.webkitBackgroundClip === 'text') gradTexto++;
    if (amostras < 400) { // contraste
      amostras++; const fg = parseCor(s.color), bgc = fundoEfetivo(el); if (!fg) continue; if (!bgc) { indef++; continue; }
      const f2 = mistura({ ...fg, a: fg.a * (+s.opacity || 1) }, bgc), l1 = lum(f2), l2 = lum(bgc), r = (Math.max(l1, l2) + .05) / (Math.min(l1, l2) + .05);
      const grande = px >= 24 || (px >= 18.66 && +s.fontWeight >= 700), min = grande ? 3 : 4.5;
      if (r < min) baixos.push({ texto: t.slice(0, 32), razao: +r.toFixed(2), min, px: Math.round(px) });
    }
  }
  out.familias = [...fam.keys()]; out.textosPequenos = pequenos; out.corpoPx = Math.round(corpoPx); out.contrasteBaixo = baixos.slice(0, 6); out.contrasteBaixoTotal = baixos.length; out.contrasteIndefinido = indef; out.gradienteTexto = gradTexto;
  // alvos de toque (links e botões visíveis)
  const alvos = [...document.querySelectorAll('a[href], button, input, select, textarea, [role=button]')].filter(visivel);
  out.alvosPequenos = alvos.filter(a => { const r = a.getBoundingClientRect(); return (r.width < 44 || r.height < 44) && !(a.closest('p') && a.tagName === 'A'); }).length; out.alvos = alvos.length;
  // elementos com movimento
  let mov = 0; for (const el of document.querySelectorAll('body *')) { const s = getComputedStyle(el); if (s.animationName !== 'none' || (s.transform !== 'none' && s.transform !== 'matrix(1, 0, 0, 1, 0, 0)') || s.transitionDuration.split(',').some(d => parseFloat(d) > 0)) mov++; }
  out.comMovimento = mov;
  out.secoes = document.querySelectorAll('main section, body > section').length; out.palavras = txt.split(/\s+/).filter(Boolean).length;
  // composição de cada seção (colunas, posição do título, peso da mídia, tamanho do título): seções vizinhas iguais = página de modelo
  out.composicao = [...document.querySelectorAll('main > section, main > div, main > article, body > section')].filter(sec => sec.getBoundingClientRect().height > 300 && visivel(sec)).slice(0, 30).map(sec => {
    const R = sec.getBoundingClientRect(), area = R.width * R.height;
    const blocos = [...sec.querySelectorAll('*')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 120 && r.width < R.width * 0.9 && r.height > 60 && visivel(e); });
    const linhas = new Map(); for (const b of blocos) { const r = b.getBoundingClientRect(); const k = Math.round(r.top / 80); if (!linhas.has(k)) linhas.set(k, new Set()); linhas.get(k).add(Math.round(r.left / 60)); }
    const colunas = Math.min(4, Math.max(1, ...[...linhas.values()].map(v => v.size)));
    const h = [...sec.querySelectorAll('h1,h2,h3')].find(visivel); let tit = 'sem', tam = 0;
    if (h) { const r = h.getBoundingClientRect(), c = (r.left + r.width / 2 - R.left) / R.width; tit = r.width > R.width * 0.7 ? 'largo' : c < 0.4 ? 'esq' : c > 0.6 ? 'dir' : 'centro'; const px = parseFloat(getComputedStyle(h).fontSize); tam = px < 40 ? 1 : px < 90 ? 2 : 3; }
    const midia = Math.max(0, ...[...sec.querySelectorAll('img,video,canvas,picture,svg')].filter(visivel).map(m => { const r = m.getBoundingClientRect(); return r.width * r.height / area; }));
    const peso = midia < 0.05 ? 0 : midia < 0.3 ? 1 : midia < 0.7 ? 2 : 3;
    return { id: sec.id || sec.className?.toString().split(' ')[0] || sec.tagName.toLowerCase(), sig: `${colunas}c-${tit}-t${tam}-m${peso}` };
  });
  // menu: links do cabeçalho à vista, ou um botão que o abre (teste cego, rodada 4: celular sem menu segura a Usabilidade em 7)
  const cab = document.querySelector('header, [role=banner]');
  out.linksMenuVisiveis = cab ? [...cab.querySelectorAll('nav a')].filter(visivel).length : 0;
  out.linksMenuTotal = cab ? cab.querySelectorAll('nav a').length : 0;
  out.botaoMenu = !!(cab && [...cab.querySelectorAll('button, [aria-expanded], [aria-controls]')].some(b => visivel(b) && (/menu|abrir|navega/i.test((b.innerText || '') + ' ' + (b.getAttribute('aria-label') || '')) || b.hasAttribute('aria-expanded'))));
  out.maiorTextoDobra = Math.round(Math.max(0, ...[...document.querySelectorAll('h1,h2,p,span,a,div,strong,em,text')].filter(e => { const r = e.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0 && visivel(e) && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()); }).map(e => { const ctm = e instanceof SVGGraphicsElement && e.getScreenCTM ? e.getScreenCTM() : null; return parseFloat(getComputedStyle(e).fontSize) * (ctm ? Math.hypot(ctm.a, ctm.b) : 1); })));
  // efeitos caros (BRASA, 2026-11, rastro do Chrome): blend no vídeo ~1,5 s de bloqueio; camada fixa de ruído em tela cheia ~2 s no celular
  { const vp = innerWidth * innerHeight, nomeEl = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : e.classList[0] ? '.' + e.classList[0] : ''), caros = [];
    for (const el of document.querySelectorAll('*')) {
      const s = getComputedStyle(el);
      if (s.mixBlendMode !== 'normal' && (el.matches('video, canvas') || el.querySelector('video, canvas'))) caros.push(`mix-blend-mode no vídeo/canvas (${nomeEl(el)}): ponha o blend no elemento pequeno por cima`);
      if (el.matches('video, canvas') && s.filter !== 'none') { const r = el.getBoundingClientRect(); if (r.width * r.height > vp * 0.3) caros.push(`filter em vídeo/canvas grande (${nomeEl(el)})`); }
      if (s.boxShadow !== 'none' && [...s.boxShadow.matchAll(/(-?[\d.]+)px\s+(-?[\d.]+)px\s+([\d.]+)px(?:\s+(-?[\d.]+)px)?/g)].some(m => +m[3] >= 600 || Math.abs(+(m[4] || 0)) >= 600)) caros.push(`box-shadow gigante (${nomeEl(el)}): trava a rolagem; use um elemento com gradiente`);
      for (const ps of ['::before', '::after']) { const p = getComputedStyle(el, ps); if (p.content !== 'none' && p.display !== 'none' && p.position === 'fixed' && (p.backgroundImage !== 'none' || p.backdropFilter !== 'none') && parseFloat(p.width) * parseFloat(p.height) > vp * 0.6) caros.push(`camada fixa em tela cheia com imagem/filtro (${nomeEl(el)}${ps}), ex.: textura de ruído`); }
      if (s.position === 'fixed' && (s.backgroundImage.includes('url(') || s.backdropFilter !== 'none')) { const r = el.getBoundingClientRect(); if (r.width * r.height > vp * 0.6 && !el.matches('header, nav, [role=banner]')) caros.push(`camada fixa em tela cheia com imagem/filtro (${nomeEl(el)})`); }
    }
    out.efeitosCaros = [...new Set(caros)].slice(0, 4); }
  out.temMain = !!document.querySelector('main'); out.temNav = !!document.querySelector('nav'); out.temFooter = !!document.querySelector('footer');
  out.focoVisivel = (() => { const s = [...document.styleSheets].some(ss => { try { return [...ss.cssRules].some(r => /focus-visible|:focus/.test(r.selectorText || '')); } catch { return false; } }); return s; })();

  // ---- roteiro obrigatório (references/abertura.md): carga + transição + scroll imersivo ----
  const ab = document.querySelector('[data-abertura]');
  const timeline = [...document.querySelectorAll('body *')].some(e => { const t = getComputedStyle(e).animationTimeline; return t && t !== 'auto' && t !== 'none'; });
  const st = window.ScrollTrigger?.getAll?.().some(t => t.vars?.scrub || t.vars?.pin);
  out.roteiro = { abertura: !!ab, barra: !!ab?.querySelector('[role=progressbar]'), transicao: !!ab?.querySelector('video, canvas, img, picture'),
    // a marca data-scroll-cena sozinha não basta (teste cego, 2026-11-30): a cena precisa ter rolagem própria e um palco preso, ou ser pin/scrub/timeline
    scroll: !!(document.querySelector('.pin-spacer') || st || timeline || [...document.querySelectorAll('[data-scroll-cena]')].some(c => c.getBoundingClientRect().height >= innerHeight * 1.8 && [c, ...c.querySelectorAll('*')].some(e => /sticky|fixed/.test(getComputedStyle(e).position)))), alturaTelas: +(document.documentElement.scrollHeight / innerHeight).toFixed(1) };

  // ---- "cara de IA" (references/anti-cliches.md, pesquisa 2026-11): sinais medidos ----
  const hsl = c => { const r = c.r / 255, g = c.g / 255, b = c.b / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn; if (!d) return { h: 0, s: 0, l }; const s = d / (1 - Math.abs(2 * l - 1)); let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h = (h * 60 + 360) % 360; return { h, s, l }; };
  const coresEm = str => (str.match(/rgba?\([^)]+\)|color\(srgb[^)]+\)/g) || []).map(parseCor).filter(c => c && c.a > 0.2);
  const roxo = c => { const k = hsl(c); return k.h >= 245 && k.h <= 290 && k.s > 0.35 && k.l > 0.2 && k.l < 0.8; };
  const saturada = c => { const k = hsl(c); return k.s > 0.45 && k.l > 0.2 && k.l < 0.85; };
  const visiveis = [...document.querySelectorAll('body *')].filter(e => !e.closest('[data-abertura]') && visivel(e));
  const sinais = [];
  const contaFam = [...fam.entries()].sort((a, b) => b[1] - a[1]).slice(0, 2).map(([f]) => f);
  const PADRAO = /^(inter|roboto|arial|helvetica|open sans|poppins|montserrat|space grotesk|instrument serif|geist|playfair display|dm serif( display)?|system-ui|-apple-system|segoe ui)$/i;
  const fontesPadrao = contaFam.filter(f => PADRAO.test(f)); if (fontesPadrao.length) sinais.push({ id: 'fonte-padrao', msg: `fonte padrão de IA em destaque: ${fontesPadrao.join(', ')}` });
  const roxos = visiveis.filter(e => { const s = getComputedStyle(e); return (s.backgroundImage.includes('gradient') && coresEm(s.backgroundImage).some(roxo)) || (e.matches('a, button') && coresEm(s.backgroundColor).some(roxo)); }).length;
  if (roxos) sinais.push({ id: 'roxo-ia', msg: `${roxos} elemento(s) com gradiente ou botão roxo/índigo (matiz 245–290°)` });
  const neon = visiveis.filter(e => { if (!e.matches('a, button, h1, h2, h3, [role=button]')) return false; const s = getComputedStyle(e); const sombra = (s.boxShadow + ' ' + s.textShadow); if (sombra.includes('none none')) return false; return [...sombra.matchAll(/(rgba?\([^)]+\))\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+([\d.]+)px/g)].some(m => +m[4] >= 12 && saturada(parseCor(m[1]))); }).length;
  if (neon) sinais.push({ id: 'brilho-neon', msg: `${neon} botão(ões)/título(s) com brilho colorido (glow ≥ 12 px)` });
  const vidro = visiveis.filter(e => getComputedStyle(e).backdropFilter !== 'none' && !e.closest('header, nav, [role=banner]')).length;
  if (vidro >= 3) sinais.push({ id: 'vidro-em-tudo', msg: `${vidro} elementos com backdrop-filter fora do cabeçalho` });
  const rotulos = [...document.querySelectorAll('h1, h2, h3')].filter(h => { const p = h.previousElementSibling; if (!p || !visivel(p)) return false; const s = getComputedStyle(p); return s.textTransform === 'uppercase' && parseFloat(s.fontSize) <= 15 && parseFloat(s.letterSpacing) > 0.5; }).length;
  if (rotulos >= 3) sinais.push({ id: 'rotulo-caixa-alta', msg: `${rotulos} títulos com rotulinho em caixa-alta espaçada em cima ("01 — FOCO")` });
  const bordaEsq = visiveis.filter(e => { const s = getComputedStyle(e); const w = parseFloat(s.borderLeftWidth); return w >= 2 && w <= 6 && parseFloat(s.borderRightWidth) === 0 && parseFloat(s.borderTopWidth) === 0 && e.getBoundingClientRect().height > 40 && saturada(parseCor(s.borderLeftColor) || { r: 0, g: 0, b: 0 }); }).length;
  if (bordaEsq >= 2) sinais.push({ id: 'borda-esquerda', msg: `${bordaEsq} cartões/citações com faixa colorida na esquerda` });
  const gruposIguais = [...document.querySelectorAll('main *')].filter(p => { const f = [...p.children].filter(visivel); if (f.length < 3 || f.length > 4) return false; const r = f.map(x => x.getBoundingClientRect()); return r.every(x => Math.abs(x.width - r[0].width) < 3 && Math.abs(x.height - r[0].height) < 3 && Math.abs(x.top - r[0].top) < 3 && x.width < innerWidth * 0.4) && f.every(x => x.querySelector('h3, h4') && x.querySelector('svg, i, img, [class*=icon]')); }).length;
  if (gruposIguais) sinais.push({ id: 'cards-iguais', msg: `${gruposIguais} fileira(s) de 3–4 cards idênticos com ícone + título + frase` });
  const blocosTxt = [...document.querySelectorAll('main h2, main p')].filter(visivel); const centro = blocosTxt.filter(e => getComputedStyle(e).textAlign === 'center').length;
  if (blocosTxt.length >= 6 && centro / blocosTxt.length > 0.75) sinais.push({ id: 'tudo-centralizado', msg: `${centro} de ${blocosTxt.length} títulos e parágrafos centralizados` });
  const h1 = document.querySelector('h1'), antes = h1?.previousElementSibling;
  if (antes && visivel(antes)) { const s = getComputedStyle(antes), r = antes.getBoundingClientRect(); if (parseFloat(s.borderTopLeftRadius) >= r.height / 2 - 1 && r.height < 44 && parseFloat(s.fontSize) <= 15) sinais.push({ id: 'selo-acima-h1', msg: `selo em pílula acima do título ("${antes.innerText.trim().slice(0, 30)}")` }); }
  // looks inteiros que as IAs repetem: cor de fundo + acento + fonte de título
  const corFundo = (() => { for (const e of [document.querySelector('main'), document.body, document.documentElement]) { const c = e && parseCor(getComputedStyle(e).backgroundColor); if (c && c.a > 0.5) return c; } return { r: 255, g: 255, b: 255, a: 1 }; })();
  const contaCor = new Map(); for (const e of visiveis.filter(e => e.matches('a, button, h1, h2, h3, [class*=accent], [class*=acento]'))) { const s = getComputedStyle(e); for (const c of [parseCor(s.backgroundColor), parseCor(s.color)]) if (c && c.a > 0.5 && saturada(c)) { const k = `${Math.round(c.r)},${Math.round(c.g)},${Math.round(c.b)}`; contaCor.set(k, (contaCor.get(k) || 0) + 1); } }
  const acentoK = [...contaCor.entries()].sort((a, b) => b[1] - a[1])[0]?.[0]; const acento = acentoK ? (([r, g, b]) => ({ r, g, b, a: 1 }))(acentoK.split(',').map(Number)) : null;
  const fH1 = h1 ? getComputedStyle(h1).fontFamily.toLowerCase() : '', serifa = /serif|playfair|fraunces|cormorant|bodoni|garamond|baskerville|lora|gloock|merriweather|georgia|times|didot|caslon|ogg|canela/.test(fH1) && !/sans/.test(fH1.split(',')[0]);
  const F = hsl(corFundo), A = acento && hsl(acento), mono = visiveis.some(e => /mono|courier|consolas/i.test(getComputedStyle(e).fontFamily.split(',')[0]) && e.getBoundingClientRect().height < 40);
  if (F.l < 0.12 && A && A.h >= 35 && A.h <= 55 && A.s > 0.3 && serifa) sinais.push({ id: 'look-luxo-dourado', msg: 'preto + dourado + serifa no título: o "luxo de template" das IAs' });
  if (F.l > 0.88 && F.h >= 25 && F.h <= 60 && F.s > 0.15 && serifa && rotulos >= 2) sinais.push({ id: 'look-creme-serifa', msg: 'fundo creme + título serifado + rotulinhos em caixa-alta: o look padrão do Claude em 2026' });
  if (F.l < 0.12 && A && A.h >= 95 && A.h <= 165 && (neon || mono)) sinais.push({ id: 'look-terminal-verde', msg: 'fundo quase preto + verde com brilho/monoespaçada: o look "terminal" de 2026' });
  if (F.l < 0.15 && A && roxo(acento)) sinais.push({ id: 'look-roxo-escuro', msg: 'fundo escuro + acento roxo: o padrão "startup de IA"' });
  // look shadcn padrão (references/anti-cliches.md, icones-e-funcionais.md): tokens do shadcn com os valores de fábrica
  { const rs = getComputedStyle(document.documentElement), v = k => rs.getPropertyValue(k).trim(), neutro = /oklch\(\s*[\d.]+%?\s+0\s+0\s*\)|^0 0% |^240 (5\.9|3\.8|4\.8|10)%/;
    if (v('--muted-foreground') && v('--popover') && v('--card-foreground') && /^0?\.(5|625)rem$/.test(v('--radius')) && (neutro.test(v('--primary')) || neutro.test(v('--muted-foreground')))) sinais.push({ id: 'look-shadcn-padrao', msg: 'tokens do shadcn/ui com os valores de fábrica (cinza neutro, raio ~0,6 rem): reestilize com os tokens do site' }); }
  out.caraDeIA = sinais;
  const hex = c => '#' + [c.r, c.g, c.b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
  // par de identidade = fonte do título (h1) + a mais usada no texto; contar só textos deixava a display de fora
  const famTitulo = h1 ? getComputedStyle(h1).fontFamily.split(',')[0].replace(/["']/g, '').trim() : contaFam[0];
  out.identidade = { fontes: [famTitulo, contaFam.find(f => f !== famTitulo)].filter(Boolean), fundo: hex(corFundo), acento: acento ? hex(acento) : null };
  // escala tipográfica (medianas dos visíveis) e quantos tamanhos de texto diferentes a página usa
  { const med = a => { a = a.filter(x => x > 0).sort((x, y) => x - y); return a.length ? a[Math.floor(a.length / 2)] : 0; };
    const tam = els => els.filter(visivel).map(e => parseFloat(getComputedStyle(e).fontSize));
    out.escala = { h1: Math.round(med(tam([...document.querySelectorAll('h1')]))), h2: Math.round(med(tam([...document.querySelectorAll('h2')]))), h3: Math.round(med(tam([...document.querySelectorAll('h3')]))),
      // corpo = tamanho com mais texto entre os de leitura (≤ 24 px); a frase grande do manifesto não é corpo
      corpo: (() => { const peso = new Map(); for (const el of vistos) { const px = Math.round(parseFloat(getComputedStyle(el).fontSize)); if (px > 24) continue; const n = [...el.childNodes].filter(x => x.nodeType === 3).map(x => x.textContent.trim()).join('').length; peso.set(px, (peso.get(px) || 0) + n); } return +[...peso.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || 16; })(), tamanhos: new Set([...vistos].map(e => Math.round(parseFloat(getComputedStyle(e).fontSize)))).size }; }
  return out;
}

const VPS = [['1440', 1440, 900, false], ['768', 768, 1024, false], ['390', 390, 844, true]];
const navegador = await chromium.launch({ executablePath: acharChrome() });
const dados = {}; let identidadeAtual = null;
for (const [nome, w, h, movel] of VPS) {
  const ctx = await navegador.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: movel, hasTouch: movel });
  const p = await ctx.newPage(); const errosConsole = [], falhas = [];
  p.on('pageerror', e => errosConsole.push(e.message)); p.on('console', m => m.type() === 'error' && errosConsole.push(m.text()));
  p.on('requestfailed', r => falhas.push(r.url().slice(0, 100)));
  await p.goto(url + (url.includes('?') ? '&' : '?') + 'v=' + Date.now(), { waitUntil: 'networkidle' }); const abertura = await esperarAbertura(p); await p.waitForTimeout(espera);
  // espera as animações finitas terminarem: texto ainda entrando tem opacidade menor e daria contraste falso
  await p.evaluate(() => Promise.race([Promise.allSettled(document.getAnimations().filter(a => a.effect?.getTiming().iterations !== Infinity).map(a => a.finished)), new Promise(r => setTimeout(r, 5000))]));
  const d = await p.evaluate(medir); dados[nome] = d; d.abertura = abertura;
  // texto escrito dentro de SVG usado como <img> (o innerText não o vê): também é nota de produção se nomear arquivo ou "a gerar"
  const txtSvg = await p.evaluate(async () => { let t = ''; for (const u of new Set([...document.images].map(i => i.currentSrc || i.src).filter(u => /\.svg(\?|#|$)/i.test(u)))) { try { const r = await fetch(u); t += (await r.text()).replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ') + '\n'; } catch { /* outra origem */ } } return t; });
  const notasSvg = (txtSvg.match(/[^\n]{0,30}(imagem provis[óo]ria|foto provis[óo]ria|a gerar\b|placeholder|IMAGENS\.md|[\w-]+\.(webp|png|jpe?g|avif|mp4))[^\n]{0,30}/gi) || []).map(x => 'no SVG: ' + x.trim());
  d.notasProducao = [...new Set([...(d.notasProducao || []), ...notasSvg])].slice(0, 6);
  // no meio da página, menu ou ação principal ainda alcançáveis? (teste cego, rodadas 1 e 4: sem isso a Usabilidade para em 6,5)
  await p.evaluate(() => window.scrollTo(0, Math.round(document.documentElement.scrollHeight * 0.5))); await p.mouse.wheel(0, 2); await p.waitForTimeout(1200);
  d.navegacaoNoMeio = await p.evaluate(() => {
    const fixo = el => { for (let e = el; e && e !== document.body; e = e.parentElement) { const ps = getComputedStyle(e).position; if (ps === 'fixed' || ps === 'sticky') return true; } return false; };
    return [...document.querySelectorAll('a[href], button')].some(a => { const r = a.getBoundingClientRect(), s = getComputedStyle(a); return r.width > 20 && r.height > 14 && r.top >= 0 && r.bottom <= innerHeight && s.visibility !== 'hidden' && +s.opacity > 0.3 && (a.innerText || a.getAttribute('aria-label') || '').trim() && fixo(a); });
  });
  // fluidez: rola a primeira parte da página quadro a quadro e mede os quadros por segundo (teste cego: máscara e sombra gigante derrubavam para 1 a 8 fps sem aviso)
  if (nome === '1440') {
    await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(600);
    d.fps = await p.evaluate(() => new Promise(res => { const fim = Math.min(innerHeight * 4, document.documentElement.scrollHeight - innerHeight), dur = 3000; let t0 = null, n = 0; const f = t => { t0 ??= t; n++; const k = Math.min(1, (t - t0) / dur); scrollTo({ top: fim * k, behavior: 'instant' }); if (k < 1) requestAnimationFrame(f); else res(Math.round(n / ((t - t0) / 1000))); }; requestAnimationFrame(f); setTimeout(() => res(n ? Math.round(n / (dur / 1000)) : 0), dur + 15000); }));
  }
  // rola a página inteira para disparar carregamento tardio e capturar
  await p.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 70)); } scrollTo(0, 0); });
  await p.waitForTimeout(400);
  await p.screenshot({ path: path.join(saida, `dobra-${nome}.png`) }); // primeira dobra, com movimento normal
  // kit base, hover/foco e páginas internas (depois da rolagem completa: os títulos já foram divididos e as faixas montadas)
  if (nome === '1440') {
    d.kitDispensado = await p.evaluate(() => document.documentElement.dataset.kitDispensado || '');
    d.kit = await detectarComponentes(p).catch(e => ({ ids: [], declarados: [], detalhes: {}, erro: String(e.message).slice(0, 80) }));
    d.interacao = await medirInteracao(p).catch(() => ({ hover: [], foco: [] }));
    d.paginasInternas = await p.evaluate(() => [...new Set([...document.querySelectorAll('a[href]')].map(a => { try { return new URL(a.href, location.href); } catch { return null; } }).filter(u => u && u.origin === location.origin && u.pathname !== location.pathname && !/\.(pdf|jpe?g|png|webp|avif|gif|zip|mp4|svg|xml|txt)$/i.test(u.pathname)).map(u => u.pathname))].slice(0, 5));
  }
  d.errosConsole = errosConsole.slice(0, 5); d.requisicoesFalhas = falhas.slice(0, 5);
  // movimento reduzido: nada de texto escondido
  const ctx2 = await navegador.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' }); const p2 = await ctx2.newPage();
  await p2.goto(url + (url.includes('?') ? '&' : '?') + 'r=' + Date.now(), { waitUntil: 'networkidle' }); await esperarAbertura(p2); await p2.waitForTimeout(espera);
  await p2.addStyleTag({ content: '*{content-visibility:visible!important}' }); await p2.waitForTimeout(300);
  // loading="lazy" só carrega perto da tela: força o carregamento antes da captura da página inteira (teste cego, rodada 3b)
  await p2.evaluate(async () => { for (const i of document.images) if (i.loading === 'lazy') i.loading = 'eager'; await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; setTimeout(r, 3000); }))); }); // content-visibility:auto não pinta o que está fora da tela: força só durante a captura
  await p2.screenshot({ path: path.join(saida, `captura-${nome}.png`), fullPage: true }); // página inteira no estado final (movimento reduzido)
  d.escondidoLista = await p2.evaluate(() => { const o = []; for (const el of document.querySelectorAll('h1,h2,h3,p,li,a,button,figcaption')) { const t = el.innerText?.trim() || el.textContent?.trim(); if (!t) continue; const s = getComputedStyle(el), r = el.getBoundingClientRect(); if (+s.opacity < .1 && r.width > 1) o.push(`${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/)[0] : ''} "${t.slice(0, 30)}"`); } return o; });
  d.escondidoComMovimentoReduzido = d.escondidoLista.length;
  await ctx2.close(); await ctx.close();

  // ---- regras ----
  if (d.overflowX > 1) reg(nome, 'FAIL', 'overflow-x', `rolagem horizontal: o documento excede a tela em ${d.overflowX}px`);
  if (d.errosConsole.length) reg(nome, 'FAIL', 'console', `erros no console: ${d.errosConsole.join(' | ').slice(0, 200)}`);
  if (d.requisicoesFalhas.length) reg(nome, 'FAIL', 'requisicoes', `requisições falhas: ${d.requisicoesFalhas.join(', ')}`);
  if (d.placeholders.length) reg(nome, 'FAIL', 'placeholder', `texto de modelo ainda na página: ${d.placeholders.join(' ')}`);
  if (d.lorem) reg(nome, 'FAIL', 'lorem', 'lorem ipsum na página');
  if (d.notasProducao?.length) reg(nome, 'FAIL', 'nota-de-producao', `nota de produção à vista (o juiz lê como texto provisório, teto 3 em Usabilidade): ${d.notasProducao.join(' | ')}. O nome do arquivo vai em data-imagem e na lista de imagens, nunca no texto.`);
  if (d.h1.length !== 1) reg(nome, 'FAIL', 'h1', `deve haver 1 <h1>, há ${d.h1.length}`); else { if (!d.h1[0].visivel) reg(nome, 'FAIL', 'h1-visivel', 'o <h1> não está visível'); if (nome === '390' && Math.max(d.h1[0].px, d.maiorTextoDobra || 0) < 40) reg(nome, 'FAIL', 'h1-pequeno', `maior texto da primeira dobra com ${Math.max(d.h1[0].px, d.maiorTextoDobra || 0)}px no celular: o hero vira o desktop empilhado; use 48 a 72 px (teste cego, rodada 4)`); else if (d.h1[0].px < (nome === '390' ? 48 : 56)) reg(nome, 'WARN', 'h1-pequeno', `título pequeno para a primeira dobra: ${d.h1[0].px}px`); }
  if (d.contrasteBaixoTotal) reg(nome, 'FAIL', 'contraste', `${d.contrasteBaixoTotal} texto(s) abaixo do mínimo (ex.: ${d.contrasteBaixo.map(c => `"${c.texto}" ${c.razao}:1<${c.min}`).slice(0, 3).join('; ')})`);
  if (d.contrasteIndefinido > 8) reg(nome, 'WARN', 'contraste-indefinido', `${d.contrasteIndefinido} textos sobre imagem ou gradiente: confira o contraste na captura`);
  if (d.imgsSemAlt) reg(nome, 'FAIL', 'alt', `${d.imgsSemAlt} imagem(ns) sem atributo alt`);
  if (d.imgsQuebradas) reg(nome, 'FAIL', 'img-quebrada', `${d.imgsQuebradas} imagem(ns) quebrada(s)`);
  if (d.videosSemPoster) reg(nome, 'WARN', 'video-poster', `${d.videosSemPoster} vídeo(s) sem poster`);
  if (d.familias.length > 3) reg(nome, 'WARN', 'fontes', `${d.familias.length} famílias de fonte em uso (${d.familias.join(', ')}): o ideal são 2 mais uma de detalhe`);
  if (d.textosPequenos) reg(nome, 'WARN', 'texto-pequeno', `${d.textosPequenos} texto(s) abaixo de 12px`);
  if (d.corpoPx && d.corpoPx < 16) reg(nome, 'WARN', 'corpo-pequeno', `texto de corpo com ${d.corpoPx}px (mínimo recomendado 16px)`);
  if (nome === '390' && d.alvosPequenos > 0) reg(nome, 'WARN', 'alvo-toque', `${d.alvosPequenos} de ${d.alvos} alvos de toque menores que 44px`);
  if (d.escondidoComMovimentoReduzido) reg(nome, 'FAIL', 'movimento-reduzido', `${d.escondidoComMovimentoReduzido} texto(s) invisível(is) com prefers-reduced-motion: ${d.escondidoLista.slice(0, 3).join('; ')}. Com movimento reduzido o estado final tem de aparecer (opacity 1, sem transform).`);
  if (d.comMovimento < 8) reg(nome, 'WARN', 'pouco-movimento', `só ${d.comMovimento} elementos com movimento (premiados costumam ter 8 ou mais)`);
  if (d.efeitosCaros?.length) reg(nome, 'WARN', 'efeito-caro', `efeito que bloqueia a página (ver scroll-avancado.md, efeitos caros): ${d.efeitosCaros.join(' | ')}`);
  if (d.gradienteTexto) reg(nome, 'WARN', 'gradiente-texto', `${d.gradienteTexto} texto(s) com gradiente (clichê de "cara de IA")`);
  if (nome === '1440' && d.composicao?.length >= 3) { // teste cego: nota 8 pede composição própria por seção
    const iguais = []; for (let i = 1; i < d.composicao.length; i++) if (d.composicao[i].sig === d.composicao[i - 1].sig) iguais.push(`${d.composicao[i - 1].id} = ${d.composicao[i].id} (${d.composicao[i].sig})`);
    if (iguais.length >= 2 || iguais.length / (d.composicao.length - 1) > 0.3) reg(nome, 'WARN', 'secoes-repetidas', `${iguais.length} par(es) de seções vizinhas com a mesma composição: ${iguais.slice(0, 4).join('; ')}. Varie colunas, posição do título, escala ou peso da imagem (references/direcao-criativa.md, "Composição por seção").`);
  }
  if (d.navegacaoNoMeio === false) reg(nome, 'FAIL', 'sem-navegacao', 'no meio da página não há menu nem ação principal à vista (nada fixo com link ou botão). Mantenha uma barra compacta fixa no desktop e a ação fixa no pé do celular, sem cobrir botões ou texto (elementos.md §8). Menu que só reaparece ao rolar para cima não conta: o juiz fotografa descendo.');
  if (nome === '390' && d.linksMenuTotal >= 2 && d.linksMenuVisiveis < 2 && !d.botaoMenu) reg(nome, 'FAIL', 'sem-menu-celular', `o cabeçalho tem ${d.linksMenuTotal} links de seção, mas no celular nenhum aparece e não há botão de menu. Ponha um botão "Menu" de 44 px que abre as seções (o starter já tem).`);
  if (d.emoji) reg(nome, 'WARN', 'emoji', `${d.emoji} emoji(s) na página`);
  if (d.roteiro?.abertura && !d.abertura.ok) reg(nome, 'FAIL', 'abertura-travada', 'a abertura não terminou em 20 s (falta data-estado-abertura="pronta" no <html>; use o módulo 10-abertura)');
  else if (d.abertura?.ms > 9000) reg(nome, 'WARN', 'abertura-longa', `carga + transição levaram ${(d.abertura.ms / 1000).toFixed(1)} s: teto da barra 2,5 s, vídeo de 2 a 5 s`);
  if (nome === '1440') {
    // roteiro obrigatório (references/abertura.md)
    if (!args['sem-roteiro']) {
      if (!d.roteiro.abertura) reg(nome, 'FAIL', 'sem-abertura', 'sem abertura: todo site da skill começa com barra de carga real e transição surreal (módulo 10-abertura, references/abertura.md). Pedido explícito sem abertura: --sem-roteiro e registro em design/DECISOES.md.');
      else { if (!d.roteiro.barra) reg(nome, 'FAIL', 'sem-barra', 'a abertura não tem barra de carga (role="progressbar" com aria-valuenow)'); if (!d.roteiro.transicao) reg(nome, 'WARN', 'sem-transicao', 'a abertura não tem vídeo nem imagem de transição: o ato 2 é a cena surreal'); }
      if (!d.roteiro.scroll) reg(nome, 'FAIL', 'sem-scroll-imersivo', 'nenhuma cena guiada pela rolagem (data-scroll-cena, ScrollTrigger com scrub/pin ou animation-timeline). Fade-up em blocos não conta (references/abertura.md, ato 4).');
      if (d.roteiro.alturaTelas < 3) reg(nome, 'WARN', 'pagina-curta', `a página tem ${d.roteiro.alturaTelas} telas de altura: pouco espaço para o scroll contar a história`);
    }
    if (d.fps !== undefined && d.fps < 20) reg(nome, 'WARN', 'pouco-fluido', `rolagem a ${d.fps} fps no navegador do verificador (sem GPU a medida é pessimista): confira no aparelho; procure máscara animada, sombra gigante, blend ou filtro sobre área grande`);
    // cara de IA: cada sinal é WARN; 3 ou mais juntos = FAIL (o site lê como gerado)
    const ia = d.caraDeIA || []; ia.forEach(x => reg(nome, 'WARN', 'cara-de-ia', `${x.id}: ${x.msg}`));
    if (ia.length >= 3) reg(nome, 'FAIL', 'cara-de-ia-acumulada', `${ia.length} sinais de "cara de IA" juntos (${ia.map(x => x.id).join(', ')}): troque fonte, cor ou composição (references/anti-cliches.md)`);
    // identidade única: compara com os sites já entregues (registro/identidades.json)
    identidadeAtual = d.identidade;
    if (d.imgs < 4 && d.videos === 0) reg(nome, 'WARN', 'poucas-imagens', `só ${d.imgs} imagem(ns): sites premiados sustentam a identidade com imagem real`);
    if (!d.lang) reg(nome, 'FAIL', 'lang', 'falta <html lang>'); if (!d.titulo) reg(nome, 'FAIL', 'title', 'falta <title>'); if (!d.desc) reg(nome, 'WARN', 'description', 'falta meta description');
    // ---- kit base (references/kit-base.md) ----
    const k = d.kit || { ids: [], declarados: [], detalhes: {} }, ids = KIT.itens.map(i => i.id);
    const semEfeito = k.declarados.filter(x => (x === 'cursor' || x === 'magnetico') && k.detalhes[x] === false && !k.erro);
    const validos = new Set([...k.declarados.filter(x => ids.includes(x) && !semEfeito.includes(x)), ...k.ids.filter(x => ids.includes(x))]);
    d.kitContagem = { itens: [...validos], faltam: ids.filter(x => !validos.has(x)), semEfeito };
    if (semEfeito.length) reg(nome, 'WARN', 'kit-sem-efeito', `declarado com data-kit mas sem efeito medido: ${semEfeito.join(', ')} (cursor não segue o mouse / botão não se mexe). Não conta no kit.`);
    // dispensa explícita no próprio site: <html data-kit-dispensado="motivo"> (vira WARN; registre em design/DECISOES.md). Sites antigos: --sem-kit.
    if (!args['sem-kit'] && d.kitDispensado) reg(nome, 'WARN', 'kit-dispensado', `kit base dispensado no próprio site (data-kit-dispensado="${d.kitDispensado}"): ${validos.size} de ${ids.length} itens. Registre o motivo em design/DECISOES.md.`);
    else if (!args['sem-kit'] && validos.size < KIT.minimo) reg(nome, 'FAIL', 'kit-incompleto', `kit base com ${validos.size} de ${ids.length} itens (mínimo ${KIT.minimo}): tem ${[...validos].join(', ') || 'nenhum'}; faltam ${d.kitContagem.faltam.join(', ')}. Use os módulos 12–22 (criar-projeto.mjs já liga; references/kit-base.md).`);
    // hover e foco
    const hv = d.interacao?.hover || [], fc = d.interacao?.foco || [], nivelI = args['sem-kit'] ? 'WARN' : 'FAIL';
    const mortos = hv.filter(h => !h.muda);
    if (hv.length >= 3 && mortos.length / hv.length > 0.5) reg(nome, nivelI, 'hover-morto', `${mortos.length} de ${hv.length} links/botões não mudam no hover (ex.: ${mortos.slice(0, 3).map(m => m.el).join('; ')}). Todo link e botão reage: cor, sublinhado que cresce, preenchimento, deslocamento.`);
    else if (mortos.length) reg(nome, 'WARN', 'hover-morto', `${mortos.length} de ${hv.length} links/botões sem mudança no hover: ${mortos.slice(0, 3).map(m => m.el).join('; ')}`);
    const semFoco = fc.filter(f => !f.visivel);
    if (fc.length && semFoco.length === fc.length) reg(nome, nivelI, 'foco-invisivel', `nenhum dos ${fc.length} primeiros elementos focáveis mostra foco no teclado: ponha :focus-visible com outline de 2 px na cor do texto.`);
    else if (semFoco.length) reg(nome, 'WARN', 'foco-invisivel', `${semFoco.length} de ${fc.length} elementos sem foco visível: ${semFoco.slice(0, 4).map(f => f.el).join(', ')}`);
    // transição entre páginas: só quando há outra página para ir
    if (d.paginasInternas?.length && !validos.has('transicao')) reg(nome, args['sem-kit'] ? 'WARN' : 'FAIL', 'sem-transicao-paginas', `o site leva a outras páginas (${d.paginasInternas.join(', ')}) sem transição: use o módulo 13-transicao-paginas (data-kit="transicao").`);
    // escala tipográfica
    const e = d.escala || {};
    if (e.h1 && e.corpo) {
      const razao = e.h1 / e.corpo;
      if (razao < 2.5) reg(nome, 'FAIL', 'escala-tipografica', `título (${e.h1}px) só ${razao.toFixed(1)}× o corpo (${e.corpo}px): a hierarquia some. Alvo: h1 ≥ 4× o corpo; mínimo 2,5×.`);
      else if (razao < 4) reg(nome, 'WARN', 'escala-tipografica', `título ${razao.toFixed(1)}× o corpo (alvo ≥ 4× nos premiados de título grande)`);
      if (e.h2 && e.h2 >= e.h1) reg(nome, 'WARN', 'escala-tipografica', `h2 (${e.h2}px) do tamanho do h1 (${e.h1}px) ou maior`);
      if (e.h2 && e.h2 < e.corpo * 1.3) reg(nome, 'WARN', 'escala-tipografica', `h2 (${e.h2}px) quase do tamanho do corpo (${e.corpo}px)`);
    }
    if (e.tamanhos > 12) reg(nome, 'WARN', 'escala-solta', `${e.tamanhos} tamanhos de texto diferentes: use uma escala de 5 a 8 passos (tokens --fs-*)`);
    if (!d.viewportMeta) reg(nome, 'FAIL', 'viewport', 'falta meta viewport'); if (!d.temMain) reg(nome, 'WARN', 'main', 'falta <main>'); if (!d.focoVisivel) reg(nome, 'WARN', 'foco', 'nenhuma regra :focus-visible encontrada');
  }
}
// ---- folha lado a lado com a referência (--referencia) ----
let ladoALado = null;
if (args.referencia) {
  const ref = acharReferencia(String(args.referencia));
  if (!ref || !ref.d) reg('1440', 'WARN', 'referencia', `referência "${args.referencia}" sem captura (slug do acervo, pasta com recaptura-d-1.jpg/desktop.jpg ou uma imagem). Rode recapturar.mjs antes.`);
  else {
    if (!/recaptura-/.test(path.basename(ref.d))) reg('1440', 'WARN', 'referencia-antiga', `a captura da referência (${path.basename(ref.d)}) é a da coleta antiga e pode mostrar só o preloader: rode scripts/acervo/recapturar.mjs --slug ${ref.nome} --folha (e --largura 390) antes de comparar.`);
    const b64 = f => f && fs.existsSync(f) ? `data:image/${/png$/i.test(f) ? 'png' : 'jpeg'};base64,${fs.readFileSync(f).toString('base64')}` : null;
    const celula = (src, rot, w) => src ? `<figure style="margin:0;width:${w}px"><figcaption style="font:600 14px system-ui;color:#eee;padding:6px 0">${rot}</figcaption><img src="${src}" style="width:${w}px;display:block"></figure>` : `<div style="width:${w}px;color:#888;font:14px system-ui;padding:8px">${rot}: sem captura</div>`;
    const linhas = [[b64(path.join(saida, 'dobra-1440.png')), b64(ref.d), 640, '1440'], [b64(path.join(saida, 'dobra-390.png')), b64(ref.m), 260, '390']];
    const html = `<body style="margin:0;background:#111;padding:16px;display:grid;gap:20px">${linhas.map(([a, b, w, vp]) => `<div style="display:flex;gap:16px;align-items:flex-start">${celula(a, 'Este site · ' + vp, w)}${celula(b, 'Referência (' + ref.nome + ') · ' + vp, w)}</div>`).join('')}</body>`;
    const pg = await navegador.newPage({ viewport: { width: 1340, height: 10 } }); await pg.setContent(html); await pg.waitForTimeout(400);
    ladoALado = path.join(saida, 'lado-a-lado.jpg'); await pg.screenshot({ path: ladoALado, type: 'jpeg', quality: 80, fullPage: true }); await pg.close();
  }
}
await navegador.close();

// ---- identidade única: registro de sites entregues ----
const REGISTRO = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'registro', 'identidades.json');
{
  let lista = []; try { lista = JSON.parse(fs.readFileSync(REGISTRO, 'utf8')); } catch { /* registro vazio */ }
  const id = identidadeAtual, rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), matiz = h => { const [r, g, b] = rgb(h).map(v => v / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; if (!d) return null; let x = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return (x * 60 + 360) % 360; };
  const luz = h => { const [r, g, b] = rgb(h); return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255; };
  const nomeProj = String(args.projeto || args.registrar || '').toLowerCase();
  if (id) for (const o of lista.filter(o => o.nome.toLowerCase() !== nomeProj)) {
    const mesmasFontes = id.fontes.length && id.fontes.map(f => f.toLowerCase()).sort().join('|') === o.fontes.map(f => f.toLowerCase()).sort().join('|');
    const ma = id.acento && o.acento ? [matiz(id.acento), matiz(o.acento)] : [null, null];
    const mesmaPaleta = Math.abs(luz(id.fundo) - luz(o.fundo)) < 0.08 && ma[0] !== null && ma[1] !== null && Math.min(Math.abs(ma[0] - ma[1]), 360 - Math.abs(ma[0] - ma[1])) < 18;
    if (mesmasFontes && mesmaPaleta) reg('1440', 'FAIL', 'identidade-repetida', `fontes (${id.fontes.join(' + ')}) e paleta (fundo ${id.fundo}, acento ${id.acento}) iguais às do site "${o.nome}": cada site tem identidade própria (references/identidade.md)`);
    else if (mesmasFontes) reg('1440', 'WARN', 'identidade-repetida', `mesmo par de fontes do site "${o.nome}" (${id.fontes.join(' + ')})`);
    else if (mesmaPaleta) reg('1440', 'WARN', 'identidade-repetida', `paleta parecida com a do site "${o.nome}" (fundo ${o.fundo}, acento ${o.acento})`);
  }
  if (args.registrar && id) { lista = lista.filter(o => o.nome.toLowerCase() !== nomeProj); lista.push({ nome: String(args.registrar), url, data: new Date().toISOString().slice(0, 10), ...id }); fs.mkdirSync(path.dirname(REGISTRO), { recursive: true }); fs.writeFileSync(REGISTRO, JSON.stringify(lista, null, 2)); console.log(`identidade de "${args.registrar}" gravada em ${REGISTRO}`); }
}

// ---- Lighthouse (opcional) ----
const lh = {};
if (args.lighthouse) {
  const chrome = acharChrome();
  for (const modo of ['desktop', 'mobile']) {
    const arq = path.join(saida, `lighthouse-${modo}.json`);
    try {
      const opcoes = ['--yes', 'lighthouse@latest', url, `--chrome-path=${chrome}`, '--chrome-flags=--headless=new --no-sandbox', ...(modo === 'desktop' ? ['--preset=desktop'] : []), '--only-categories=performance,accessibility,best-practices,seo', '--output=json', `--output-path=${arq}`, '--quiet'];
      // no Windows, rodar o npx-cli.js pelo próprio node: com shell, caminho com espaço ("Program Files") quebra o comando
      const cli = path.join(path.dirname(process.execPath), 'node_modules', 'npm', 'bin', 'npx-cli.js');
      fs.rmSync(arq, { force: true });
      try {
        if (fs.existsSync(cli)) execFileSync(process.execPath, [cli, ...opcoes], { stdio: 'ignore', timeout: 600000 });
        else execFileSync('npx', opcoes, { stdio: 'ignore', timeout: 600000 });
      } catch (e) { if (!fs.existsSync(arq)) throw e; /* no Windows o Lighthouse pode falhar só ao apagar o perfil temporário, com o relatório já gravado */ }
      const j = JSON.parse(fs.readFileSync(arq, 'utf8')); const c = j.categories, a = j.audits;
      lh[modo] = { desempenho: Math.round(c.performance.score * 100), acessibilidade: Math.round(c.accessibility.score * 100), boasPraticas: Math.round(c['best-practices'].score * 100), seo: Math.round(c.seo.score * 100), lcp: a['largest-contentful-paint'].displayValue, tbt: a['total-blocking-time'].displayValue, cls: a['cumulative-layout-shift'].displayValue, cpu: Math.round(j.environment?.benchmarkIndex || 0) };
      // CPU lenta (índice < 1000, a própria Lighthouse avisa) derruba a nota sem culpa do site: TBT de 460 a 2170 ms na mesma página (BRASA, índice 525–751)
      const meta = modo === 'desktop' ? 90 : 75, lenta = lh[modo].cpu && lh[modo].cpu < 1000; if (lh[modo].desempenho < meta) reg(modo, 'WARN', 'lighthouse-desempenho', `desempenho ${lh[modo].desempenho} (meta ${meta})` + (lenta ? `; CPU desta máquina lenta (índice ${lh[modo].cpu} < 1000): nota subestimada, confirme no PageSpeed Insights depois de publicar ou rode com --throttling.cpuSlowdownMultiplier=1` : ''));
      if (lh[modo].acessibilidade < 95) reg(modo, 'FAIL', 'lighthouse-acessibilidade', `acessibilidade ${lh[modo].acessibilidade} (meta 95)`);
    } catch (e) { reg(modo, 'WARN', 'lighthouse', 'não foi possível rodar o Lighthouse: ' + String(e.message).slice(0, 80)); }
  }
}

// ---- relatório ----
const fails = itens.filter(i => i.nivel === 'FAIL'), warns = itens.filter(i => i.nivel === 'WARN');
const agrupa = lista => { const m = new Map(); for (const i of lista) { const k = i.id + '|' + i.msg.replace(/\d+/g, '#'); if (!m.has(k)) m.set(k, { ...i, vps: [i.vp] }); else m.get(k).vps.push(i.vp); } return [...m.values()]; };
const linhas = [`# Verificação — ${url}`, '', `Resultado: **${fails.length ? 'REPROVADO' : 'APROVADO'}** · ${new Set(fails.map(f => f.id)).size} tipo(s) de FAIL (${fails.length} ocorrência(s) somando as telas) · ${new Set(warns.map(f => f.id)).size} tipo(s) de WARN · capturas em ${saida}`, ''];
const d14 = dados['1440']; linhas.push(`Medidas (1440): ${d14.fps !== undefined ? 'rolagem a ' + d14.fps + ' fps, ' : ''}${d14.secoes} seções, ${d14.palavras} palavras, ${d14.imgs} imagens, ${d14.videos} vídeos, ${d14.comMovimento} elementos com movimento, fontes: ${d14.familias.join(', ')}.`, '');
if (d14.kitContagem) linhas.push(`Kit base: ${d14.kitContagem.itens.length} de ${KIT.itens.length} itens (${d14.kitContagem.itens.join(', ') || 'nenhum'})${d14.kitContagem.faltam.length ? `; faltam: ${d14.kitContagem.faltam.join(', ')}` : ''}. Hover: ${(d14.interacao?.hover || []).filter(h => h.muda).length}/${(d14.interacao?.hover || []).length} reagem. Foco: ${(d14.interacao?.foco || []).filter(f => f.visivel).length}/${(d14.interacao?.foco || []).length} visíveis. Escala: h1 ${d14.escala?.h1}px · h2 ${d14.escala?.h2}px · corpo ${d14.escala?.corpo}px (${d14.escala?.tamanhos} tamanhos).`, '');
if (ladoALado) linhas.push(`Folha lado a lado com a referência: ${ladoALado} (olhe acabamento, escala e composição; não copie o conteúdo).`, '');
if (fails.length) { linhas.push('## FAIL (corrigir antes de entregar)'); agrupa(fails).forEach(i => linhas.push(`- **${i.id}** [${i.vps.join(', ')}] ${i.msg}`)); linhas.push(''); }
if (warns.length) { linhas.push('## WARN (verificar e justificar)'); agrupa(warns).forEach(i => linhas.push(`- **${i.id}** [${i.vps.join(', ')}] ${i.msg}`)); linhas.push(''); }
if (Object.keys(lh).length) { linhas.push('## Lighthouse', '', '| | Desempenho | Acessibilidade | Boas práticas | SEO | LCP | TBT | CLS | Índice de CPU |', '|---|---|---|---|---|---|---|---|---|'); for (const [m, v] of Object.entries(lh)) linhas.push(`| ${m} | ${v.desempenho} | ${v.acessibilidade} | ${v.boasPraticas} | ${v.seo} | ${v.lcp} | ${v.tbt} | ${v.cls} | ${v.cpu || '?'}${v.cpu && v.cpu < 1000 ? ' (lenta)' : ''} |`); linhas.push(''); }
linhas.push('## Não verificado por este script', '- Hierarquia, composição, identidade e originalidade: **olhe as capturas** e aplique a rubrica (`references/rubrica.md`).', '- Celular real, redes lentas, outros navegadores, leitor de tela, navegação por teclado completa.');
fs.writeFileSync(path.join(saida, 'relatorio.md'), linhas.join('\n')); fs.writeFileSync(path.join(saida, 'relatorio.json'), JSON.stringify({ url, fails, warns, lighthouse: lh, medidas: dados }, null, 2));
console.log(linhas.join('\n'));
process.exit(fails.length ? 1 : 0);
