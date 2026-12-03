// Kit base · botão magnético (data-kit="magnetico").
// O botão é puxado na direção do ponteiro e o texto dele (.kit-magnetico-texto, se houver) anda um pouco mais (paralaxe).
// Só com mouse (pointer: fine) e sem prefers-reduced-motion; teclado e toque não mudam. O laço de quadros só roda enquanto há movimento.
// Ideia: Magnet (reactbits.dev); código próprio, sem dependências.
export function iniciarMagnetico({ seletor = '[data-kit~="magnetico"]', forca = .3, suavidade = .18 } = {}) {
  if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const limpar = [];
  for (const el of document.querySelectorAll(seletor)) {
    const texto = el.querySelector('.kit-magnetico-texto');
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
    const passo = () => {
      x += (tx - x) * suavidade; y += (ty - y) * suavidade;
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      if (texto) texto.style.transform = `translate3d(${(x * .5).toFixed(2)}px, ${(y * .5).toFixed(2)}px, 0)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > .1 ? requestAnimationFrame(passo) : 0;
      if (!raf && !tx && !ty) { el.style.transform = ''; if (texto) texto.style.transform = ''; }
    };
    const ligar = () => { if (!raf) raf = requestAnimationFrame(passo); };
    const mover = e => { const r = el.getBoundingClientRect(); tx = (e.clientX - r.left - r.width / 2) * forca; ty = (e.clientY - r.top - r.height / 2) * forca; ligar(); };
    const sair = () => { tx = 0; ty = 0; ligar(); };
    el.addEventListener('pointermove', mover); el.addEventListener('pointerleave', sair);
    limpar.push(() => { cancelAnimationFrame(raf); el.removeEventListener('pointermove', mover); el.removeEventListener('pointerleave', sair); el.style.transform = ''; if (texto) texto.style.transform = ''; });
  }
  return () => limpar.forEach(f => f());
}
