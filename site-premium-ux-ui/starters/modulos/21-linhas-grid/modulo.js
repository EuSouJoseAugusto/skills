// Kit base · linhas de grid e de medição (data-kit="grid").
// Desenha as colunas do layout como filetes finos sobre a página (só bordas, sem imagem: barato) e uma régua de medição
// na borda com a posição da rolagem (000–100). As linhas "se desenham" na entrada; com prefers-reduced-motion aparecem prontas.
// Ideia: indexed-section-frame (biblioteca local) e as grades à vista de estúdios premiados; código próprio, sem dependências.
export function iniciarLinhasGrid({ colunas = 12, colunasCelular = 4, regua = true } = {}) {
  const el = document.createElement('div'); el.className = 'kit-grade'; el.dataset.kit = 'grid'; el.setAttribute('aria-hidden', 'true');
  const montar = () => { const n = matchMedia('(max-width: 700px)').matches ? colunasCelular : colunas; el.style.setProperty('--kit-grade-n', n); el.querySelector('.kit-grade-colunas').innerHTML = Array.from({ length: n }, (_, i) => `<i style="--i:${i}"></i>`).join(''); };
  el.innerHTML = '<div class="kit-grade-colunas"></div>' + (regua ? '<div class="kit-grade-regua"><span class="kit-grade-num">000</span></div>' : '');
  document.body.append(el); montar();
  const mq = matchMedia('(max-width: 700px)'); mq.addEventListener('change', montar);
  const num = el.querySelector('.kit-grade-num'); let raf = 0;
  const medir = () => { raf = 0; const max = document.documentElement.scrollHeight - innerHeight; const p = max > 0 ? scrollY / max : 0; el.style.setProperty('--kit-grade-p', p.toFixed(4)); if (num) num.textContent = String(Math.round(p * 100)).padStart(3, '0'); };
  const aoRolar = () => { if (!raf) raf = requestAnimationFrame(medir); };
  if (regua) { addEventListener('scroll', aoRolar, { passive: true }); medir(); }
  requestAnimationFrame(() => el.classList.add('kit-grade-pronta'));
  return () => { cancelAnimationFrame(raf); mq.removeEventListener('change', montar); removeEventListener('scroll', aoRolar); el.remove(); };
}
