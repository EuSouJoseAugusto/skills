// Kit base · rodapé grande (data-kit="rodape").
// A palavra da marca (.kit-rodape-palavra) ocupa a largura inteira do rodapé (o tamanho da fonte é calculado, não chutado)
// e as letras sobem uma a uma quando o rodapé entra na tela. Leitor de tela lê a palavra inteira (aria-label); as letras são aria-hidden.
// Com prefers-reduced-motion a palavra aparece pronta. Ideia: notched-panel-footer (biblioteca local) e rodapés tipográficos premiados.
// Código próprio, sem dependências.
export function iniciarRodapeGrande({ seletor = '[data-kit~="rodape"]', folga = .995 } = {}) {
  const limpar = [];
  const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (const rod of document.querySelectorAll(seletor)) {
    const p = rod.querySelector('.kit-rodape-palavra'); if (!p) continue;
    const texto = p.textContent.trim(); const html0 = p.innerHTML;
    if (!reduzido) { p.setAttribute('aria-label', texto); p.innerHTML = [...texto].map((c, i) => `<span class="kit-rodape-letra" aria-hidden="true" style="--i:${i}">${c === ' ' ? '&nbsp;' : c}</span>`).join(''); }
    const ajustar = () => {
      p.style.fontSize = '100px';
      const caixa = rod.clientWidth - parseFloat(getComputedStyle(rod).paddingLeft) - parseFloat(getComputedStyle(rod).paddingRight);
      const w = p.scrollWidth || 1; p.style.fontSize = `${Math.max(24, (100 * caixa / w) * folga).toFixed(2)}px`;
    };
    let w0 = 0; const ro = new ResizeObserver(() => { if (rod.clientWidth !== w0) { w0 = rod.clientWidth; ajustar(); } }); ro.observe(rod);
    document.fonts?.ready.then(ajustar);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { rod.classList.add('kit-rodape-visivel'); io.disconnect(); } }, { rootMargin: '0px 0px -10% 0px' }); io.observe(rod);
    limpar.push(() => { ro.disconnect(); io.disconnect(); p.innerHTML = html0; p.removeAttribute('aria-label'); p.style.fontSize = ''; rod.classList.remove('kit-rodape-visivel'); });
  }
  return () => limpar.forEach(f => f());
}
