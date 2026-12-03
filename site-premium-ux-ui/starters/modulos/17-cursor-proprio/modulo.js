// Kit base · cursor próprio (data-kit="cursor").
// Ponto que segue o mouse na hora + anel que segue com atraso; o anel cresce sobre links/botões e mostra rótulo com data-cursor="Ver".
// SÓ com pointer: fine + hover: hover e sem prefers-reduced-motion (toque e teclado não ganham nada, e nada se perde).
// O cursor do sistema continua visível por padrão (esconderNativo: false): acessível e sem atraso percebido.
// Versão leve do módulo 06 (sem GSAP). Ideia: cursor-label-bubble (biblioteca local) e Target Cursor (reactbits.dev).
export function iniciarCursorProprio({ atraso = .16, esconderNativo = false, seletorLink = 'a, button, [role="button"], summary, label, input, select, textarea' } = {}) {
  if (!matchMedia('(pointer: fine) and (hover: hover)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const el = document.createElement('div');
  el.className = 'kit-cursor'; el.dataset.kit = 'cursor'; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<span class="kit-cursor-ponto"></span><span class="kit-cursor-anel"><span class="kit-cursor-rotulo"></span></span>';
  document.body.append(el);
  const html = document.documentElement; html.classList.add('kit-tem-cursor'); if (esconderNativo) html.classList.add('kit-cursor-sem-nativo');
  const ponto = el.firstElementChild, anel = el.lastElementChild, rotulo = anel.firstElementChild;
  let mx = -100, my = -100, ax = -100, ay = -100, raf = 0, primeiro = true;
  const passo = () => {
    ax += (mx - ax) * atraso * 1.6; ay += (my - ay) * atraso * 1.6;
    anel.style.transform = `translate3d(${ax.toFixed(1)}px, ${ay.toFixed(1)}px, 0)`;
    raf = Math.abs(mx - ax) + Math.abs(my - ay) > .2 ? requestAnimationFrame(passo) : 0;
  };
  const mover = e => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    mx = e.clientX; my = e.clientY; if (primeiro) { ax = mx; ay = my; primeiro = false; }
    ponto.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
    if (!raf) raf = requestAnimationFrame(passo);
    el.classList.add('visivel');
    const alvo = e.target.closest?.('[data-cursor]'), texto = alvo?.dataset.cursor;
    el.classList.toggle('escondido', texto === 'ocultar');
    el.classList.toggle('com-rotulo', !!texto && texto !== 'ocultar');
    if (texto && texto !== 'ocultar' && rotulo.textContent !== texto) rotulo.textContent = texto;
    el.classList.toggle('sobre-link', !texto && !!e.target.closest?.(seletorLink));
  };
  const sair = () => el.classList.remove('visivel');
  const baixar = () => el.classList.add('clicando'), subir = () => el.classList.remove('clicando');
  addEventListener('pointermove', mover, { passive: true }); document.documentElement.addEventListener('pointerleave', sair);
  addEventListener('pointerdown', baixar); addEventListener('pointerup', subir);
  return () => {
    cancelAnimationFrame(raf); removeEventListener('pointermove', mover); document.documentElement.removeEventListener('pointerleave', sair);
    removeEventListener('pointerdown', baixar); removeEventListener('pointerup', subir);
    html.classList.remove('kit-tem-cursor', 'kit-cursor-sem-nativo'); el.remove();
  };
}
