// Kit base · marquee (data-kit="marquee").
// Faixa que corre sem fim: o JS clona o conteúdo até cobrir 2 telas (clones com aria-hidden e links fora do Tab) e calcula a duração
// pela velocidade em px/s (data-velocidade, padrão 60). Para no hover, no foco e fora da tela; botão "Pausar" aparece no foco (WCAG 2.2.2).
// Com prefers-reduced-motion fica parada e quebra em linhas. Ideia: Scroll Velocity / Logo Loop (reactbits.dev); código próprio, sem dependências.
export function iniciarMarquee({ seletor = '[data-kit~="marquee"]', rotuloPausar = 'Pausar faixa', rotuloTocar = 'Tocar faixa' } = {}) {
  const limpar = [];
  const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (const el of document.querySelectorAll(seletor)) {
    const faixa = el.querySelector('.kit-marquee-faixa'); if (!faixa) continue;
    const original = [...faixa.children];
    el.classList.add('kit-marquee-pronta');
    if (reduzido) { limpar.push(() => el.classList.remove('kit-marquee-pronta')); continue; }
    const clones = [];
    const montar = () => {
      clones.splice(0).forEach(c => c.remove());
      const larg = original.reduce((s, c) => s + c.getBoundingClientRect().width, 0) || 1;
      const vezes = Math.max(1, Math.ceil((innerWidth * 2) / larg)) * 2 - 1; // conteúdo dobrado: a animação anda -50%
      for (let k = 0; k < vezes; k++) for (const c of original) {
        const n = c.cloneNode(true); n.setAttribute('aria-hidden', 'true'); n.querySelectorAll('a, button, [tabindex]').forEach(x => x.setAttribute('tabindex', '-1'));
        faixa.append(n); clones.push(n);
      }
      const v = +el.dataset.velocidade || 60;
      el.style.setProperty('--kit-marquee-dur', `${((faixa.scrollWidth / 2) / v).toFixed(2)}s`);
    };
    (document.fonts?.ready || Promise.resolve()).then(montar);
    let w = innerWidth; const ro = new ResizeObserver(() => { if (Math.abs(innerWidth - w) > 40) { w = innerWidth; montar(); } }); ro.observe(el);
    const io = new IntersectionObserver(([e]) => el.classList.toggle('kit-marquee-fora', !e.isIntersecting)); io.observe(el);
    const botao = document.createElement('button'); botao.type = 'button'; botao.className = 'kit-marquee-pausa'; botao.textContent = rotuloPausar; botao.setAttribute('aria-pressed', 'false');
    const alternar = () => { const p = el.classList.toggle('kit-marquee-pausada'); botao.setAttribute('aria-pressed', String(p)); botao.textContent = p ? rotuloTocar : rotuloPausar; };
    botao.addEventListener('click', alternar); el.append(botao);
    limpar.push(() => { ro.disconnect(); io.disconnect(); botao.remove(); clones.forEach(c => c.remove()); el.classList.remove('kit-marquee-pronta', 'kit-marquee-pausada', 'kit-marquee-fora'); });
  }
  return () => limpar.forEach(f => f());
}
