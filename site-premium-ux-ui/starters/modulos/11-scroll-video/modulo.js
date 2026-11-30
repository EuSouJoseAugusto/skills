// Vídeo ligado à rolagem com ritmo constante. A cena fica presa (sticky) e a rolagem conduz o currentTime.
// HTML: section.sv[data-scroll-cena] > .sv-palco > img.sv-poster + video.sv-video[data-src][data-src-movel] + .sv-capitulo[data-de][data-ate] (0 a 1)
// lut / lutMovel: tabelas de `revisar-video.mjs ritmo video.mp4 --saida ritmo.json`; sem elas o mapeamento é reto.
// Chame depois da abertura (pronto.then): a rolagem fica travada durante ela. blobs: Map da abertura (vídeo já baixado).
export async function iniciarScrollVideo({ raiz = document.querySelector('.sv'), gsap, ScrollTrigger, lut = null, lutMovel = null, blobs = null } = {}) {
  // movimento reduzido: fica o pôster, e o CSS mostra os capítulos
  if (!raiz || matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
  gsap.registerPlugin(ScrollTrigger);
  const video = raiz.querySelector('.sv-video'), movel = matchMedia('(max-width: 700px)').matches;
  const src = (movel && video.dataset.srcMovel) || video.dataset.src;
  const tabela = (movel ? lutMovel : lut) || [0, 1];
  let url = blobs?.get(src);
  // blob: em servidor sem Range, só assim o navegador pula no tempo
  if (!url) { try { const r = await fetch(src); if (!r.ok) throw new Error(r.status); url = URL.createObjectURL(await r.blob()); } catch { return null; } }
  video.muted = true; video.playsInline = true; video.preload = 'auto'; video.src = url;
  await new Promise(r => video.readyState >= 2 ? r() : video.addEventListener('loadeddata', r, { once: true }));
  raiz.classList.add('sv-pronto');
  // progresso da rolagem -> tempo do vídeo, interpolando a tabela
  const tempo = p => { const x = Math.min(1, Math.max(0, p)) * (tabela.length - 1), k = Math.min(tabela.length - 2, Math.floor(x)); return (tabela[k] + (tabela[k + 1] - tabela[k]) * (x - k)) * (video.duration - .05); };
  const cena = { p: 0 };
  const tl = gsap.timeline({ scrollTrigger: { trigger: raiz, start: 'top top', end: 'bottom bottom', scrub: .6 } });
  tl.to(cena, { p: 1, ease: 'none', duration: 1, onUpdate: () => { video.currentTime = tempo(cena.p); } }, 0);
  raiz.querySelectorAll('.sv-capitulo').forEach(c => {
    const de = +c.dataset.de || 0, ate = +c.dataset.ate || 1, f = Math.min(.1, (ate - de) / 3);
    if (de > 0) tl.fromTo(c, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: f }, de);
    if (ate < 1) tl.to(c, { autoAlpha: 0, y: -30, duration: f }, ate - f);
  });
  ScrollTrigger.refresh();
  return tl;
}
