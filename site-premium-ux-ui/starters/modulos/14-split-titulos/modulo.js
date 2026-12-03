// Kit base · split-text nos títulos (data-kit="split").
// Divide o título em linhas com máscara (GSAP SplitText, grátis desde o GSAP 3.13) e faz cada linha subir quando o título entra na tela.
// Divide só quando o título se aproxima (lição de desempenho do starter) e depois das fontes. Leitor de tela lê o texto inteiro (aria auto).
// Com prefers-reduced-motion não divide nem anima. Não use junto de data-entrada (CSS) no mesmo elemento: ponha data-entrada="nenhuma".
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';

export function iniciarSplit({ seletor = '[data-kit~="split"]', distancia = 105, duracao = 1.1, intervalo = .1 } = {}) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  gsap.registerPlugin(SplitText);
  const divisoes = [], tweens = [], obs = []; let vivo = true;
  for (const el of document.querySelectorAll(seletor)) {
    const o = new IntersectionObserver(es => {
      if (!es[0].isIntersecting) return; o.disconnect();
      (document.fonts?.ready || Promise.resolve()).then(() => {
        if (!vivo) return;
        const s = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'kit-linha' });
        divisoes.push(s);
        tweens.push(gsap.from(s.lines, { yPercent: distancia, duration: duracao, ease: 'power4.out', stagger: intervalo }));
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    o.observe(el); obs.push(o);
  }
  return () => { vivo = false; obs.forEach(o => o.disconnect()); tweens.forEach(t => t.kill()); divisoes.forEach(s => s.revert()); };
}
