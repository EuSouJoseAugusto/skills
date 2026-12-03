// Kit base · lista com imagem que aparece no hover (data-kit="lista-imagem").
// Cada linha é um link com data-imagem="caminho.webp". Com mouse, a imagem flutua junto do ponteiro (com atraso);
// com teclado, aparece ao lado da linha em foco; no toque (hover: none) a lista fica limpa e a imagem vai na página de destino.
// A imagem é decorativa (alt="" e aria-hidden): o texto do link já diz o que é. Pré-carrega as imagens na primeira aproximação.
// Ideia: Flowing Menu / Image Trail (reactbits.dev) e listas de projetos dos portfólios premiados; código próprio, sem dependências.
export function iniciarListaImagem({ seletor = '[data-kit~="lista-imagem"]', suavidade = .14 } = {}) {
  const limpar = [];
  const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const comHover = matchMedia('(hover: hover)').matches;
  for (const lista of document.querySelectorAll(seletor)) {
    const linhas = [...lista.querySelectorAll('[data-imagem]')]; if (!linhas.length) continue;
    const fig = document.createElement('figure'); fig.className = 'kit-lista-flutua'; fig.setAttribute('aria-hidden', 'true');
    const img = document.createElement('img'); img.alt = ''; img.decoding = 'async'; document.body.append(fig); // img sem src entra só na primeira vez (sem src o navegador a conta como quebrada)
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0, carregou = false;
    const passo = () => {
      x += (tx - x) * (reduzido ? 1 : suavidade); y += (ty - y) * (reduzido ? 1 : suavidade);
      fig.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > .3 ? requestAnimationFrame(passo) : 0;
    };
    const ir = (nx, ny, pular) => { tx = nx; ty = ny; if (pular) { x = nx; y = ny; } if (!raf) raf = requestAnimationFrame(passo); };
    const preCarregar = () => { if (carregou) return; carregou = true; linhas.forEach(l => { const i = new Image(); i.src = l.dataset.imagem; }); };
    const mostrar = (linha, nx, ny, pular) => { preCarregar(); if (img.getAttribute('src') !== linha.dataset.imagem) img.src = linha.dataset.imagem; if (!img.isConnected) fig.append(img); fig.classList.add('visivel'); lista.classList.add('kit-lista-ativa'); linhas.forEach(l => l.classList.toggle('kit-lista-atual', l === linha)); ir(nx, ny, pular); };
    const esconder = () => { fig.classList.remove('visivel'); lista.classList.remove('kit-lista-ativa'); linhas.forEach(l => l.classList.remove('kit-lista-atual')); };
    let dentro = false;
    const mover = e => { if (e.pointerType !== 'mouse') return; const linha = e.target.closest('[data-imagem]'); if (!linha || !lista.contains(linha)) return esconder(); mostrar(linha, e.clientX, e.clientY, !dentro); dentro = true; };
    const sair = () => { dentro = false; esconder(); };
    const focar = e => { const linha = e.target.closest('[data-imagem]'); if (!linha) return; const r = linha.getBoundingClientRect(); mostrar(linha, Math.min(innerWidth - 160, r.left + r.width * .72), r.top + r.height / 2, true); };
    const desfocar = e => { if (!lista.contains(e.relatedTarget)) esconder(); };
    if (comHover) { lista.addEventListener('pointermove', mover); lista.addEventListener('pointerleave', sair); }
    lista.addEventListener('focusin', focar); lista.addEventListener('focusout', desfocar);
    const aoRolar = () => { if (fig.classList.contains('visivel') && !dentro) esconder(); }; addEventListener('scroll', aoRolar, { passive: true });
    limpar.push(() => { cancelAnimationFrame(raf); lista.removeEventListener('pointermove', mover); lista.removeEventListener('pointerleave', sair); lista.removeEventListener('focusin', focar); lista.removeEventListener('focusout', desfocar); removeEventListener('scroll', aoRolar); fig.remove(); esconder(); });
  }
  return () => limpar.forEach(f => f());
}
