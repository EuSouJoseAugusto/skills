// Kit base · transição entre páginas (data-kit="transicao").
// Cortina em colunas que cobre a tela ao clicar num link interno para OUTRA página e se abre na página nova.
// Ideia: glyph-tile-wipe (biblioteca local, 09-transicao-de-pagina), em versão leve só com transform. Sem dependências.
// HTML: navega com location.href. Next: passe navegar = url => router.push(url) e chame .revelar() quando o pathname mudar.
// Com prefers-reduced-motion ou link de âncora/externo/nova aba/download/tecla modificadora, não intercepta.
export function iniciarTransicao({ colunas = 5, duracao = 650, navegar = url => { location.href = url; }, chave = 'kit-transicao' } = {}) {
  const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let el = document.querySelector('.kit-transicao');
  const criado = !el;
  if (!el) {
    el = document.createElement('div'); el.className = 'kit-transicao'; el.setAttribute('aria-hidden', 'true'); el.dataset.kit = 'transicao';
    el.innerHTML = Array.from({ length: colunas }, (_, i) => `<i style="--i:${i}"></i>`).join('');
    document.body.append(el);
  }
  el.style.setProperty('--kit-transicao-dur', duracao + 'ms');
  let timer = 0;
  const revelar = () => { clearTimeout(timer); try { sessionStorage.removeItem(chave); } catch { /* */ } el.classList.add('kit-transicao-coberta'); el.classList.remove('kit-transicao-cobrindo'); void el.offsetWidth; el.classList.remove('kit-transicao-coberta'); el.classList.add('kit-transicao-revelando'); timer = setTimeout(() => el.classList.remove('kit-transicao-revelando'), duracao + colunas * 60); };
  // chegou por uma transição: começa coberta e abre
  let veio = false; try { veio = sessionStorage.getItem(chave) === '1'; sessionStorage.removeItem(chave); } catch { /* modo privado */ }
  if (veio && !reduzido) revelar();
  const aoClicar = e => {
    if (reduzido || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest?.('a[href]'); if (!a || a.target && a.target !== '_self' || a.hasAttribute('download') || a.dataset.semTransicao !== undefined) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || (url.pathname === location.pathname && url.search === location.search)) return; // âncora ou externo
    e.preventDefault();
    el.classList.remove('kit-transicao-revelando'); el.classList.add('kit-transicao-cobrindo');
    try { sessionStorage.setItem(chave, '1'); } catch { /* modo privado */ }
    clearTimeout(timer); timer = setTimeout(() => navegar(url.pathname + url.search + url.hash), duracao + colunas * 60);
  };
  // voltar pelo histórico com a página em cache: não deixar a cortina fechada
  const aoMostrar = ev => { if (ev.persisted) { el.classList.remove('kit-transicao-cobrindo'); try { sessionStorage.removeItem(chave); } catch { /* */ } } };
  document.addEventListener('click', aoClicar, true); addEventListener('pageshow', aoMostrar);
  const destruir = () => { clearTimeout(timer); document.removeEventListener('click', aoClicar, true); removeEventListener('pageshow', aoMostrar); if (criado) el.remove(); };
  destruir.revelar = revelar;
  return destruir;
}
