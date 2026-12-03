// Abertura obrigatória: barra de carregamento REAL (bytes baixados) -> vídeo de transição surreal -> libera a rolagem.
// HTML: <script>document.documentElement.classList.add('abrindo')</script> no <head> (sem JS, a abertura nunca aparece)
//       .abertura[data-abertura] > .abertura-carga[role=progressbar] (.abertura-barra, .abertura-num) + video.abertura-video[data-src][data-src-movel] + button.abertura-pular
// Fim: <html data-estado-abertura="pronta" class="aberto">, evento 'abertura:fim' no document. Inicie o ScrollTrigger depois desse evento (ou chame ScrollTrigger.refresh()).
// recursos: outros arquivos que a página precisa logo (o vídeo do scroll, por exemplo). Voltam como blob: URL em `blobs` (servidor sem Range funciona).
export function iniciarAbertura({ raiz = document.querySelector('[data-abertura]'), recursos = [], minimo = 700, maximo = 2500, chave = 'abertura-vista' } = {}) {
  const html = document.documentElement;
  const blobs = new Map();
  // ao liberar a rolagem: vai para a âncora do link (#reserva) ou para o topo (o navegador pode ter restaurado a rolagem antiga depois do load)
  const posicionar = () => { const alvo = location.hash && document.querySelector(location.hash); alvo ? alvo.scrollIntoView() : scrollTo(0, 0); };
  const terminar = () => { posicionar(); html.classList.remove('abrindo'); html.classList.add('aberto'); html.dataset.estadoAbertura = 'pronta'; document.dispatchEvent(new CustomEvent('abertura:fim')); };
  if (!raiz) { terminar(); return { pronto: Promise.resolve(), blobs: Promise.resolve(blobs) }; }

  // a abertura começa no topo: sem isso o navegador restaura a rolagem antiga e a pessoa cai no meio da página quando a abertura some
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; scrollTo(0, 0);
  const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let revisita = false; try { revisita = sessionStorage.getItem(chave) === '1'; } catch { /* modo privado */ }
  const video = raiz.querySelector('.abertura-video');
  const carga = raiz.querySelector('[role=progressbar]'), barra = raiz.querySelector('.abertura-barra'), num = raiz.querySelector('.abertura-num'), pular = raiz.querySelector('.abertura-pular');
  // número da carga na escala da marca: data-max (ex.: 2840) e data-sufixo (ex.: " m") no .abertura-num; sem eles, 0–100
  const max = +num?.dataset.max || 100, suf = num?.dataset.sufixo || '', fmt = x => Math.round(x * max).toLocaleString(document.documentElement.lang || 'pt-BR') + suf;
  const tocaVideo = video && !reduzido && !revisita;
  const srcVideo = tocaVideo ? (matchMedia('(max-width: 700px)').matches && video.dataset.srcMovel) || video.dataset.src : null;
  const lista = [...(srcVideo ? [srcVideo] : []), ...recursos];
  const main = document.querySelector('main'); if (main) main.inert = true;

  // progresso real: bytes de cada arquivo (Content-Length) + fontes; arquivo sem tamanho conta por inteiro ao terminar
  const prog = lista.map(() => ({ feito: 0, total: 0 })); let fontes = 0;
  const desenhar = () => {
    const partes = prog.map(p => p.total ? p.feito / p.total : p.feito ? 1 : 0).concat(fontes);
    const v = Math.min(1, partes.reduce((s, x) => s + x, 0) / partes.length);
    raiz.style.setProperty('--p', v.toFixed(3)); if (num) num.textContent = fmt(v);
    carga?.setAttribute('aria-valuenow', Math.round(v * 100));
  };
  const baixar = async (url, i) => {
    try {
      const r = await fetch(url); if (!r.ok || !r.body) { r.body?.cancel?.(); throw 0; } // cancela o corpo: 404 com página grande (Next) deixava a rede "ocupada" e o networkidle do verificador não fechava
      prog[i].total = +r.headers.get('content-length') || 0;
      const leitor = r.body.getReader(), pedacos = [];
      for (;;) { const { done, value } = await leitor.read(); if (done) break; pedacos.push(value); prog[i].feito += value.length; desenhar(); }
      if (!prog[i].total) prog[i].feito = 1;
      blobs.set(url, URL.createObjectURL(new Blob(pedacos, { type: r.headers.get('content-type') || '' })));
    } catch { prog[i].total = 0; prog[i].feito = 1; blobs.set(url, url); } // falhou: usa a URL direta
    desenhar();
  };
  const tudo = Promise.all([...lista.map(baixar), document.fonts.ready.then(() => { fontes = 1; desenhar(); })]);
  const t0 = performance.now();
  const espera = ms => new Promise(r => setTimeout(r, ms));

  const pronto = (async () => {
    // a barra some quando tudo baixou (no mínimo `minimo` ms, para não piscar) ou no teto `maximo`: o resto continua baixando por trás
    await Promise.race([Promise.all([tudo, espera(revisita ? 0 : minimo)]), espera(maximo)]);
    raiz.style.setProperty('--p', 1); if (num) num.textContent = fmt(1);
    if (tocaVideo && blobs.has(srcVideo)) {
      video.src = blobs.get(srcVideo); video.muted = true; video.playsInline = true;
      try {
        await video.play(); raiz.classList.add('tocando'); pular?.removeAttribute('hidden'); pular?.focus({ preventScroll: true });
        await Promise.race([new Promise(r => video.addEventListener('ended', r, { once: true })), new Promise(r => pular?.addEventListener('click', r, { once: true })), espera(((video.duration || 6) + 1) * 1000)]);
      } catch { /* autoplay bloqueado: segue sem o vídeo */ }
    }
    raiz.classList.add('saindo');
    if (main) main.inert = false;
    terminar();
    try { sessionStorage.setItem(chave, '1'); } catch { /* modo privado */ }
    // a limpeza da camada acontece depois, sem atrasar `pronto`: quem anima o hero em pronto.then começa junto com o fade (sem pulo)
    setTimeout(() => { raiz.hidden = true; if (video) { video.pause(); video.removeAttribute('src'); video.load(); } }, reduzido ? 0 : 700);
    console.debug?.(`abertura: ${Math.round(performance.now() - t0)} ms`);
  })();
  return { pronto, blobs: tudo.then(() => blobs) };
}
