# Vídeos motion graphics (estilo dos canais de edit de SaaS no TikTok)

Pipeline já provado nesta skill: **clipe curto de IA (Gemini/Flow) + motion em código no HyperFrames + trilha gerada por script**. Custo por vídeo: ~0 crédito. Template pronto em `assets/template-video-9x16/`: o vídeo "SaaS 10k sem anúncio", 20,3 s, com 5 cenas.

Antes de mexer em HyperFrames, carregue a skill `hyperframes` (contrato de render) e, para comandos, `hyperframes-cli`.

## 1. Fluxo (cada etapa tem portão)

1. **Briefing:** tema, molde (`virais-22-canais.md`), duração (15–25 s), CTA, texto e números.
2. **Referência (opcional):** se o usuário mandar um vídeo, descreva ritmo, transições, paleta e tipo de movimento, com palavras próprias.
3. **Storyboard:** gancho (0–4 s) → 2 a 4 cenas de 3–5 s → final com CTA (4–5 s). Liste para cada cena: texto, elementos, movimento e SFX. **O usuário aprova antes de construir.**
4. **Mídia de IA:** no máximo 1 clipe por vídeo, só se agregar (fundo do gancho). Ordem: Gemini (cota do plano Pro: "Criar vídeo", retrato 9:16, 10 s, 720×1280) → Flow com orçamento aprovado. Imagens do Flow: 0 crédito.
5. **Construção:** copie o template para uma pasta nova e troque textos, números e cenas.
6. **Trilha:** `scripts/trilha.py` (numpy, determinístico, 120 BPM, SFX tick/pop/pluck/bell/whoosh/boom). Ajuste `D`, `end_music` e os tempos dos SFX conforme os cortes.
7. **Portão de qualidade:** `npx --yes hyperframes@0.10.23 check --json` com zero erro → `snapshot --at ...` nos momentos-chave → olhe os PNGs → `render -q delivery -o renders/<nome>.mp4 --quiet` (em background) → `ffprobe` para conferir 1080×1920, duração e áudio.

## 2. Orçamento para 30 vídeos por dia (plano Google AI Pro)

- Flow: 1.000 créditos por mês + 50 por dia. Veo 3.1 Lite = 10 créditos; Omni = 3 por segundo (720p) ou 1 por segundo (360p); imagem = 0.
- Para 30 vídeos por dia, sobra ~1,5 crédito por vídeo. Por isso **o padrão é motion em código + imagens grátis**, e clipe de IA só como destaque (1 a cada ~10 vídeos), ou reaproveitando o mesmo clipe de fundo em vários vídeos.
- Nunca compre créditos. Se a cota acabar, avise e siga só com código.

## 3. Padrões de cena que já funcionam (estão no template)

| Cena | O que faz | Arquivo |
|---|---|---|
| Gancho com contador | Clipe de IA de fundo + véu; rótulo troca ("Gasto em anúncios" → "Receita por mês"); contador 0 → 10.000 que vira verde e dá um "soco" | `compositions/gancho.html` |
| Card que vira mundo | Bloco lime que faz morph por `clip-path` e vira o elemento da próxima cena (transição sem corte) | `gancho.html` → `regra1.html` |
| UI de chat ou busca | Campo com digitação + caret, cursor SVG que clica no botão, balões de chat entrando, selo de resultado | `compositions/regra1.html` |
| Grade de dias | 30 quadrados acendendo um por dia + contador de views | `compositions/regra2.html` |
| Barras de funil | Visitas → testes → clientes com tags GA4/UTM; inundação de cor como transição | `compositions/regra3.html` |
| Revelação em notebook 3D | Notebook em CSS 3D com gráfico SVG desenhando; número final + CTA | `compositions/final.html` |

## 4. Regras técnicas aprendidas (evitam retrabalho)

- **Root:** `index.html` só com os scene hosts (`data-composition-src`, `data-start`, `data-duration`, `data-composition-id` = id = chave do timeline), fundo e `<audio id="trilha">`.
- **Cenas:** dentro de `<template>`, raiz `#root`, um timeline pausado em `window.__timelines["id"]`.
- **Estado inicial escondido no CSS**, não com `tl.set` no tempo 0. Em `fromTo` repetidos no mesmo elemento, use `immediateRender:false`.
- **Contadores e digitação** via `tl.eventCallback("onUpdate")`, calculados a partir de `tl.time()` (funciona com seek). Nada de `Math.random`, `Date.now` ou timers.
- **Morph** por `clip-path: inset(...)`; anime transform, nunca left/top/width/height.
- **Vídeo de IA:** `<video muted playsinline data-media-start>`, com timing no próprio vídeo. Clipe do Gemini tem GOP longo: se o preview ficar lento, reencode com `-g 30`.
- **Zona segura:** ver `layouts-ig-tiktok.md` §4. O check acusa texto fora dela.
- **Leitura:** cada frase fica ≥ 1,2 s parada depois de entrar; contraste ≥ 4,5:1 (números cinza em fundo escuro: `#6c6c7a` ou mais claro).
- Em caminho com acento (`José`), a folha de contato do `snapshot` falha, mas os PNGs individuais funcionam; monte a folha com ffmpeg `hstack`/`vstack`.

## 5. Modo lote (vários vídeos do mesmo molde)

1. Defina as variáveis do molde (texto do gancho, números, 3 regras, CTA).
2. Para cada variação: copie o projeto, substitua os textos e números nos `.html` (script de substituição), ajuste a trilha se a duração mudar, rode o check e renderize em série (um render por vez para não saturar a máquina).
3. Gere legenda e link UTM de cada vídeo com `layouts-ig-tiktok.md` §5 e `scripts/utm.mjs`.
