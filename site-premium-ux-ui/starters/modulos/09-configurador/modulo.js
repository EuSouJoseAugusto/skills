// Configurador / provador: opções (radio) trocam a imagem pré-gerada com fade, somam o preço e escrevem o resumo.
// HTML: .config[data-config] > .config-palco > img.config-img  +  form > fieldset[data-grupo] > input[type=radio][data-preco][data-imagem]
// A imagem vem do input marcado no último fieldset com data-muda-imagem. Para combinações (ex.: modelo × cor),
// ponha no .config  data-imagens='{"classico|bacon": "img/x.webp", ...}' : a chave é o valor de cada fieldset[data-muda-imagem], unidos por "|".
export function iniciarConfigurador(raiz = document, { moeda = 'BRL', local = 'pt-BR' } = {}) {
  const fmt = new Intl.NumberFormat(local, { style: 'currency', currency: moeda, maximumFractionDigits: 0 });
  raiz.querySelectorAll('[data-config]').forEach(cfg => {
    const form = cfg.querySelector('form');
    const palco = cfg.querySelector('.config-palco');
    let visivel = palco.querySelector('.config-img');
    // segunda camada para o fade
    let reserva = visivel.cloneNode(); reserva.classList.remove('ativa'); reserva.alt = ''; palco.append(reserva); // mesma imagem, invisível: sem src daria imagem quebrada
    const mapa = cfg.dataset.imagens ? JSON.parse(cfg.dataset.imagens) : null;
    const precoEl = cfg.querySelector('.config-preco'), resumoEl = cfg.querySelector('.config-resumo');

    const marcados = () => [...form.querySelectorAll('fieldset[data-grupo]')].map(f => ({ f, i: f.querySelector('input:checked') })).filter(x => x.i);

    const imagemAtual = () => {
      const muda = marcados().filter(x => x.f.hasAttribute('data-muda-imagem'));
      if (mapa) { const k = muda.map(x => x.i.value).join('|'); if (mapa[k]) return { src: mapa[k], alt: muda.map(x => x.i.dataset.alt || x.i.value).join(', ') }; }
      const ult = muda.at(-1)?.i; return ult?.dataset.imagem ? { src: ult.dataset.imagem, alt: ult.dataset.alt || '' } : null;
    };

    let pedido = 0;
    const trocar = async () => {
      const img = imagemAtual(); if (!img || visivel.getAttribute('src') === img.src) return;
      const meu = ++pedido;
      reserva.src = img.src; reserva.alt = img.alt;
      try { await reserva.decode(); } catch { /* mostra mesmo assim */ }
      if (meu !== pedido) return; // o usuário já escolheu outra opção
      reserva.classList.add('ativa'); visivel.classList.remove('ativa'); visivel.alt = '';
      [visivel, reserva] = [reserva, visivel];
    };

    const atualizar = () => {
      const m = marcados();
      if (precoEl) precoEl.textContent = fmt.format(m.reduce((s, x) => s + (+x.i.dataset.preco || 0), 0));
      if (resumoEl) resumoEl.textContent = m.map(x => x.i.nextElementSibling?.firstChild?.textContent.trim() || x.i.value).join(' · ');
      trocar();
    };

    form.addEventListener('change', atualizar);
    form.addEventListener('submit', e => e.preventDefault());
    atualizar();
    // pré-carrega as outras imagens quando o navegador estiver livre
    const todas = new Set([...form.querySelectorAll('[data-imagem]')].map(i => i.dataset.imagem).concat(mapa ? Object.values(mapa) : []));
    (window.requestIdleCallback || setTimeout)(() => todas.forEach(src => { const i = new Image(); i.src = src; }));
  });
}
