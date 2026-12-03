// Detecta na página aberta os componentes do kit base (references/kit-base.md), com os mesmos ids do data-kit:
// preloader-contador, transicao, split, revela, magnetico, cursor, marquee, lista-imagem, grao, grid, rodape.
// Usado pelo verificar-site.mjs (contagem do kit) e pela coleta do acervo (dados.json > componentes, busca por --componente).
// Heurística de DOM + teste de comportamento (mouse) para cursor e botão magnético. Não é prova: é indício medido.
//   const r = await detectarComponentes(page, { preloader })  → { ids: [...], declarados: [...], detalhes: {...} }

// roda dentro da página (serializável): só DOM e CSS
export function medirComponentesDom() {
  const vw = innerWidth, vh = innerHeight, d = {}, cls = e => `${e.id || ''} ${typeof e.className === 'string' ? e.className : e.getAttribute?.('class') || ''}`.toLowerCase();
  const visivel = e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 1 && r.height > 1 && s.display !== 'none' && s.visibility !== 'hidden'; };
  const declarados = [...new Set([...document.querySelectorAll('[data-kit]')].flatMap(e => e.dataset.kit.split(/\s+/)).filter(Boolean))];
  const todos = [...document.querySelectorAll('body *')].slice(0, 5000);
  // marquee: classe, ou animação infinita de translate num elemento mais largo que a janela
  d.marquee = !!document.querySelector('marquee, [class*=marquee], [class*=ticker], [data-kit~="marquee"]') || todos.some(e => {
    if (!e.getAnimations) return false; const r = e.getBoundingClientRect(); if (r.width < vw * 1.2) return false;
    return e.getAnimations().some(a => a.effect?.getTiming?.().iterations === Infinity && JSON.stringify(a.effect.getKeyframes?.() || []).includes('translate'));
  });
  // split: títulos com 3+ filhos de linha/palavra/letra (SplitText, Splitting.js, spans inline-block)
  const divididos = [...document.querySelectorAll('h1, h2, h3, [class*=title], [class*=heading]')].filter(h => { const f = h.querySelectorAll('[class*=line], [class*=word], [class*=char], [class*=split], .kit-linha, [style*="inline-block"]'); return f.length >= 3; });
  d.split = divididos.length >= 1 || !!window.SplitText || !!window.Splitting;
  // revela: parágrafo/frase grande dividido em 8+ palavras com opacidades diferentes (acendem com a rolagem)
  d.revela = [...document.querySelectorAll('p, [class*=manifest], [class*=statement], [data-kit~="revela"]')].some(p => { const ws = [...p.querySelectorAll('[class*=word], .kit-palavra, span')].filter(w => w.children.length === 0 && w.textContent.trim().split(/\s+/).length === 1); if (ws.length < 8) return false; const ops = new Set(ws.map(w => (+getComputedStyle(w).opacity).toFixed(2))); return ops.size > 1 || !!p.closest('[data-kit~="revela"]'); });
  // transição: lib de transição, regra de view-transition ou cortina fixa de tela cheia escondida/escalada
  let vt = false; for (const ss of document.styleSheets) { try { for (const r of ss.cssRules) if (/view-transition/.test(r.cssText.slice(0, 200))) { vt = true; break; } } catch { /* outra origem */ } if (vt) break; }
  d.transicao = !!(window.barba || window.swup || window.taxi || window.Highway || vt || document.querySelector('[data-kit~="transicao"], [class*=page-transition], [class*=pageTransition], [class*=transition-overlay], [class*=curtain]'));
  // grão: imagem de ruído (data:image ou nome) ou feTurbulence, em elemento ou pseudo
  d.grao = !!document.querySelector('feTurbulence, [class*=grain], [class*=noise], [data-kit~="grao"]') || todos.slice(0, 1500).some(e => ['', '::before', '::after'].some(ps => { const b = getComputedStyle(e, ps || null).backgroundImage; return b && b !== 'none' && (/noise|grain|turbulence/i.test(b) || (/data:image\/(png|svg)/.test(b) && +getComputedStyle(e, ps || null).opacity < .3)); }));
  // grid: 4+ filetes verticais de altura quase total, ou classe de grade à vista
  d.grid = !!document.querySelector('[data-kit~="grid"], [class*=grid-lines], [class*=gridlines], [class*=grid-overlay], [class*=columns-overlay]') || todos.filter(e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return (s.position === 'fixed' || s.position === 'absolute') && r.height > vh * .8 && (r.width <= 2 || (parseFloat(s.borderLeftWidth) <= 1.5 && parseFloat(s.borderLeftWidth) > 0 && r.width < vw / 3)); }).length >= 4;
  // rodapé grande: texto do rodapé com 10% ou mais da largura da janela
  const rod = document.querySelector('footer'); d.rodape = !!rod && [...rod.querySelectorAll('*')].some(e => [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && parseFloat(getComputedStyle(e).fontSize) >= vw * .1);
  // lista com imagem: links de lista com caminho de imagem em data-*, ou classe típica
  d['lista-imagem'] = !!document.querySelector('[data-kit~="lista-imagem"], [class*=hover-image], [class*=hover-img], [class*=image-reveal], [class*=img-reveal]') || [...document.querySelectorAll('li a, li > div')].filter(a => [...a.attributes].some(at => at.name.startsWith('data-') && /\.(webp|jpe?g|png|avif|mp4)/i.test(at.value))).length >= 3;
  // contador do preloader: role=progressbar com número, ou camada de carga com número (medido de novo pelo preloader inicial)
  d['preloader-contador'] = !!document.querySelector('[data-kit~="preloader-contador"]') || [...document.querySelectorAll('[role=progressbar], [class*=loader], [class*=preload], [class*=counter]')].some(e => /\d/.test(e.textContent || '') && /load|preload|abertura|progress|counter/.test(cls(e) + (e.getAttribute('role') || '')));
  d.cursorClasse = !!document.querySelector('[class*=cursor]:not(html):not(body)') && [...document.querySelectorAll('[class*=cursor]')].some(e => getComputedStyle(e).position === 'fixed' && visivel(e) !== null);
  return { declarados, d };
}

// cursor que segue o mouse e botão que se mexe com o mouse perto (só testes de comportamento: precisa do page do Playwright)
export async function detectarComponentes(page, { preloader = null } = {}) {
  const { declarados, d } = await page.evaluate(medirComponentesDom).catch(() => ({ declarados: [], d: {} }));
  if (preloader?.comPorcentagem) d['preloader-contador'] = true;
  const det = { ...d };
  try {
    const fine = await page.evaluate(() => matchMedia('(pointer: fine)').matches);
    if (fine) {
      const vp = page.viewportSize() || { width: 1440, height: 900 };
      const pontos = [[vp.width * .3, vp.height * .4], [vp.width * .62, vp.height * .55]];
      const perto = [];
      for (const [x, y] of pontos) {
        await page.mouse.move(x, y, { steps: 6 }); await page.waitForTimeout(450);
        perto.push(await page.evaluate(([x, y]) => [...document.querySelectorAll('body *')].filter(e => { const s = getComputedStyle(e); if (s.position !== 'fixed' || s.pointerEvents !== 'none' && !/cursor/i.test(e.className)) return false; const r = e.getBoundingClientRect(); return r.width > 2 && r.width < 140 && r.height < 140 && Math.hypot(r.left + r.width / 2 - x, r.top + r.height / 2 - y) < 70 && +s.opacity > .05; }).map(e => e.tagName + '.' + (typeof e.className === 'string' ? e.className : '')), [x, y]));
      }
      det.cursor = perto[0].some(a => perto[1].includes(a));
      // magnético: o primeiro botão/link de ação à vista se desloca quando o mouse passa perto da borda dele
      det.magnetico = await (async () => {
        const alvo = await page.evaluateHandle(() => [...document.querySelectorAll('[data-kit~="magnetico"], a[class*=btn], a[class*=button], button, a.botao, [class*=magnet]')].find(e => { const r = e.getBoundingClientRect(); return r.top > 60 && r.bottom < innerHeight - 10 && r.width > 40 && r.height > 24; }) || null);
        const el = alvo.asElement(); if (!el) return false;
        const r0 = await el.boundingBox(); if (!r0) return false;
        await page.mouse.move(r0.x + r0.width * .85, r0.y + r0.height * .85, { steps: 5 }); await page.waitForTimeout(500);
        const t = await el.evaluate(e => [e, ...e.querySelectorAll('*')].map(x => getComputedStyle(x).transform).join('|'));
        await page.mouse.move(5, 5); return /matrix\((?!1, 0, 0, 1, 0, 0\))/.test(t);
      })().catch(() => false);
    } else { det.cursor = false; det.magnetico = false; }
  } catch { /* página fechou ou navegou */ }
  if (!det.cursor && det.cursorClasse) det.cursor = 'classe';
  delete det.cursorClasse;
  const ids = Object.entries(det).filter(([, v]) => v).map(([k]) => k);
  return { ids, declarados, detalhes: det };
}

// para o acervo antigo (sem medida nova): deduz o que der do estrutura.json e do dados.json já gravados
export function componentesDeRegistro(dados = {}, est = {}) {
  if (Array.isArray(dados.componentes)) return dados.componentes;
  const c = new Set(), libs = dados.libs || {};
  if (est.cursorCustom) c.add('cursor');
  if (est.motion?.marquee) c.add('marquee');
  if (libs.splitText) c.add('split');
  if (libs.barba) c.add('transicao');
  if (est.preloader?.comPorcentagem) c.add('preloader-contador');
  if (est.rodape?.maiorTextoPx && est.rodape.maiorTextoPx >= 144) c.add('rodape');
  return [...c];
}
