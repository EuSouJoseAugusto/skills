// Kit base · textura de grão (data-kit="grao").
// Gera UMA vez um ladrilho de ruído de 128 px num canvas e aplica como camada ABSOLUTA (não fixa) sobre o alvo (padrão: <body>).
// Por que não fixa: camada fixa de tela cheia com imagem custou ~2 s de bloqueio no celular (BRASA, 2026-11; o verificador avisa).
// Sem animação, sem mix-blend (blend sobre vídeo trava). Intensidade: --kit-grao-opacidade (padrão .07). Ideia: Noise (reactbits.dev).
export function iniciarGrao({ alvo = document.body, tamanho = 128, alfa = 38 } = {}) {
  if (!alvo) return () => {};
  const c = document.createElement('canvas'); c.width = c.height = tamanho;
  const g = c.getContext('2d'); if (!g) return () => {};
  const d = g.createImageData(tamanho, tamanho);
  for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255 | 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = alfa; }
  g.putImageData(d, 0, 0);
  const url = c.toDataURL('image/png');
  document.documentElement.style.setProperty('--kit-grao', `url("${url}")`);
  const tinha = (alvo.dataset.kit || '').split(/\s+/).includes('grao');
  if (!tinha) alvo.dataset.kit = ((alvo.dataset.kit || '') + ' grao').trim();
  alvo.classList.add('kit-grao');
  return () => {
    alvo.classList.remove('kit-grao'); document.documentElement.style.removeProperty('--kit-grao');
    if (!tinha) { const r = (alvo.dataset.kit || '').split(/\s+/).filter(t => t && t !== 'grao').join(' '); if (r) alvo.dataset.kit = r; else delete alvo.dataset.kit; }
  };
}
