// Kit base · texto que se revela ao rolar (data-kit="revela").
// As palavras acendem uma a uma presas à rolagem (scrub). Opacidade mínima .5: texto grande precisa de 3:1 mesmo apagado.
// Ideia: Scroll Reveal (reactbits.dev) e serif-accent-statement (biblioteca local); código próprio com GSAP ScrollTrigger + SplitText.
// Com prefers-reduced-motion o texto fica inteiro e parado. Divide só quando o bloco se aproxima.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

export function iniciarRevela({ seletor = '[data-kit~="revela"]', minimo = .5, inicio = 'top 80%', fim = 'bottom 45%' } = {}) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  gsap.registerPlugin(ScrollTrigger, SplitText);
  const divisoes = [], tweens = [], obs = []; let vivo = true;
  for (const el of document.querySelectorAll(seletor)) {
    const o = new IntersectionObserver(es => {
      if (!es[0].isIntersecting) return; o.disconnect();
      (document.fonts?.ready || Promise.resolve()).then(() => {
        if (!vivo) return;
        const s = SplitText.create(el, { type: 'words', wordsClass: 'kit-palavra' });
        divisoes.push(s);
        tweens.push(gsap.fromTo(s.words, { opacity: minimo }, { opacity: 1, stagger: .05, ease: 'none', scrollTrigger: { trigger: el, start: inicio, end: fim, scrub: true } }));
        ScrollTrigger.refresh();
      });
    }, { rootMargin: '100% 0px 100% 0px' });
    o.observe(el); obs.push(o);
  }
  return () => { vivo = false; obs.forEach(o => o.disconnect()); tweens.forEach(t => { t.scrollTrigger?.kill(); t.kill(); }); divisoes.forEach(s => s.revert()); };
}
