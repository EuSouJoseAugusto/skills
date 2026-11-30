// Tour com pontos clicáveis: abre um cartão por ponto (um aberto por vez) e troca de cena com as setas, o teclado ou arraste.
// HTML: .tour[data-tour] > .tour-cena[data-nome] (a 1ª com .ativa) > .tour-midia + .tour-ponto[aria-controls] + .tour-cartao[id][hidden]
// Pontos: posição em % da cena por style="--x: 62%; --y: 8%". Com vídeo como mídia, use <video muted loop playsinline autoplay>.
export function iniciarTour(raiz = document) {
  raiz.querySelectorAll('[data-tour]').forEach(tour => {
    const cenas = [...tour.querySelectorAll('.tour-cena')];
    const rotulo = tour.querySelector('.tour-rotulo');
    let atual = Math.max(0, cenas.findIndex(c => c.classList.contains('ativa')));

    const fecharTodos = () => tour.querySelectorAll('.tour-ponto[aria-expanded="true"]').forEach(p => {
      p.setAttribute('aria-expanded', 'false'); document.getElementById(p.getAttribute('aria-controls')).hidden = true;
    });

    const abrir = ponto => {
      const cartao = document.getElementById(ponto.getAttribute('aria-controls'));
      const aberto = ponto.getAttribute('aria-expanded') === 'true';
      fecharTodos(); if (aberto) return;
      // cartão do lado com mais espaço, alinhado ao ponto
      const x = parseFloat(ponto.style.getPropertyValue('--x')), y = parseFloat(ponto.style.getPropertyValue('--y'));
      cartao.style.setProperty('--cx', x > 55 ? `calc(${x}% - min(18rem, 70vw) - 28px)` : `calc(${x}% + 28px)`);
      cartao.style.setProperty('--cy', `clamp(1rem, calc(${y}% - 2rem), calc(100% - 9rem))`);
      cartao.hidden = false; ponto.setAttribute('aria-expanded', 'true');
    };

    const ir = passo => {
      fecharTodos();
      const antes = cenas[atual]; atual = (atual + passo + cenas.length) % cenas.length; const depois = cenas[atual];
      antes.classList.remove('ativa'); depois.classList.add('ativa');
      antes.querySelector('video')?.pause(); depois.querySelector('video')?.play().catch(() => {});
      if (rotulo) rotulo.textContent = depois.dataset.nome || `${atual + 1} / ${cenas.length}`;
    };

    tour.addEventListener('click', e => {
      const ponto = e.target.closest('.tour-ponto'); if (ponto) return abrir(ponto);
      const seta = e.target.closest('.tour-seta'); if (seta) return ir(+seta.dataset.passo);
      if (!e.target.closest('.tour-cartao')) fecharTodos();
    });
    tour.addEventListener('keydown', e => {
      if (e.key === 'Escape') fecharTodos();
      if (e.key === 'ArrowRight' && !e.target.closest('input')) ir(1);
      if (e.key === 'ArrowLeft' && !e.target.closest('input')) ir(-1);
    });
    // arraste/deslize na horizontal troca de cena (celular)
    let x0 = null;
    tour.addEventListener('pointerdown', e => { x0 = e.clientX; });
    tour.addEventListener('pointerup', e => { if (x0 !== null && Math.abs(e.clientX - x0) > 60) ir(e.clientX < x0 ? 1 : -1); x0 = null; });
    // cenas escondidas não recebem foco
    const marcar = () => cenas.forEach(c => c.toggleAttribute('inert', !c.classList.contains('ativa')));
    new MutationObserver(marcar).observe(tour, { subtree: true, attributeFilter: ['class'] }); marcar();
  });
}
