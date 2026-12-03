// Kit base · preloader com contador (data-kit="preloader-contador").
// Mostra 000–100 em dígitos que giram como odômetro. Lê o progresso REAL da barra da abertura (módulo 10: aria-valuenow);
// sem abertura, mede imagens e fontes da página. Ideia: odometer-counter-preloader da biblioteca local (reimplementação própria).
// Sem dependências. Devolve destruir().
export function iniciarPreloaderContador({ raiz = document.querySelector('[data-kit~="preloader-contador"]'), digitos = 3 } = {}) {
  if (!raiz) return () => {};
  const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  raiz.classList.add('kit-contador'); raiz.setAttribute('aria-hidden', 'true'); // o número falado é o aria-valuenow da barra
  if (reduzido) raiz.classList.add('kit-contador-reduzido');
  raiz.innerHTML = Array.from({ length: digitos }, () => `<span class="kit-contador-casa"><span class="kit-contador-rolo">${[...'0123456789'].map(n => `<span>${n}</span>`).join('')}</span></span>`).join('');
  const rolos = [...raiz.querySelectorAll('.kit-contador-rolo')];
  let ultimo = -1;
  const pintar = v => {
    const n = Math.max(0, Math.min(100, Math.round(v))); if (n === ultimo) return; ultimo = n;
    const s = String(n).padStart(digitos, '0').slice(-digitos);
    rolos.forEach((r, i) => { r.style.transform = `translateY(${-Number(s[i]) * 10}%)`; });
    if (n >= 100) raiz.classList.add('kit-contador-fim');
  };
  pintar(0);
  const barra = raiz.closest('[data-abertura]')?.querySelector('[role=progressbar]') || document.querySelector('[data-abertura] [role=progressbar]');
  const limpar = [];
  if (barra) {
    const ler = () => pintar(+barra.getAttribute('aria-valuenow') || 0);
    const mo = new MutationObserver(ler); mo.observe(barra, { attributes: true, attributeFilter: ['aria-valuenow'] }); ler();
    const fim = () => pintar(100); document.addEventListener('abertura:fim', fim);
    limpar.push(() => mo.disconnect(), () => document.removeEventListener('abertura:fim', fim));
  } else {
    // sem abertura: progresso = imagens prontas + fontes; termina no load
    const imgs = [...document.images]; let fontes = 0;
    const ler = () => pintar(((imgs.filter(i => i.complete).length + fontes) / (imgs.length + 1)) * 100);
    imgs.forEach(i => i.addEventListener('load', ler, { once: true }));
    document.fonts?.ready.then(() => { fontes = 1; ler(); });
    const fim = () => pintar(100); if (document.readyState === 'complete') fim(); else addEventListener('load', fim, { once: true });
    ler(); limpar.push(() => { imgs.forEach(i => i.removeEventListener('load', ler)); removeEventListener('load', fim); });
  }
  return () => { limpar.forEach(f => f()); raiz.innerHTML = ''; raiz.classList.remove('kit-contador', 'kit-contador-fim', 'kit-contador-reduzido'); };
}
