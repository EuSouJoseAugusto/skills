# Realismo: prompts e checklist

Objetivo: a imagem deve passar por **foto de celular ou câmera real**, nunca por "arte de IA". Escreva os prompts em inglês (o Flow entende melhor) e o texto do vídeo em pt-BR.

## Fórmula de prompt (imagem)

```
[tipo de foto], [sujeito + ação concreta], [lugar específico e real], [luz natural com direção e hora],
[câmera + lente + abertura], [enquadramento 9:16], [textura e imperfeições], [cor/grade], [o que NÃO pode ter]
```

Exemplo:
```
Candid smartphone photo, a 28-year-old Brazilian man in a sweaty grey t-shirt resting between sets,
sitting on a weight bench in a crowded neighborhood gym in São Paulo, late-afternoon window light from the left,
shot on iPhone 15 Pro main camera 24mm f/1.8, vertical 9:16, natural skin texture with pores and sweat,
slight motion blur on people in the background, mild sensor noise, true-to-life colors, no text, no logos,
no watermark, not illustration, not 3D render, not CGI
```

## Vocabulário que puxa realismo

- **Tipo:** `candid photo`, `documentary photo`, `smartphone photo`, `street photography`, `editorial photo`, `behind-the-scenes photo`, `RAW photo`
- **Câmera e lente:**
  - `shot on iPhone 15 Pro`, `Sony A7 IV 35mm f/1.8`, `Canon R5 50mm f/1.2`, `85mm portrait lens`
  - `shallow depth of field` só onde fizer sentido
- **Luz:**
  - `overcast daylight`, `window light from the left`, `golden hour backlight`
  - `fluorescent gym lighting`, `mixed tungsten and daylight`, `phone screen glow on face`
- **Imperfeições (o que mais vende realismo):**
  - `natural skin texture with pores`, `flyaway hair`, `slightly wrinkled clothes`, `fingerprints on glass`
  - `scuffed floor`, `cluttered background`, `mild sensor noise`, `slight lens flare`, `imperfect framing`
- **Cor:** `true-to-life colors`, `neutral white balance`, `subtle film grain`
  - Evite `vibrant`, `hyper-detailed`, `8k`, `masterpiece` e `cinematic lighting` (geram cara de IA).
- **Pessoas:**
  - idade, etnia, roupa comum, ação concreta (`tying shoelaces`, `looking at phone`, `wiping sweat`)
  - prefira pessoas olhando para algo, não posando para a câmera

## Negativos (sempre no fim)

`no text, no letters, no logos, no watermark, no UI, not illustration, not 3D render, not CGI, not plastic skin, no extra fingers`

## Telas (celular, notebook, TV)

Gere a tela **lisa** e sobreponha a UI real depois:
```
... holding a modern smartphone facing the camera, screen is a flat solid #3D7BFF blue with no content, no UI, no reflections on the screen ...
```
Anote o retângulo da tela (x, y, w, h, raio) na imagem final para posicionar a UI no HyperFrames.

## Consistência entre cenas

- Mesma pessoa ou lugar: `flow_agent_images` com `references` (foto de referência da pessoa ou lugar) + `scene_references`.
- Ou descreva sempre com o **mesmo bloco fixo** (idade, cabelo, roupa, lugar) copiado idêntico em todos os prompts.
- Mantenha a mesma hora do dia e a mesma luz no vídeo inteiro, salvo virada narrativa (ex.: academia escura → clara).

## Movimento (clipes imagem→vídeo no Flow)

Uma ação física, câmera humana, sem cortes:
```
Handheld smartphone footage, subtle natural camera shake, the man exhales and wipes sweat from his forehead,
people moving softly in the background, real-time speed, no cuts, no zoom, no text
```
- Bons movimentos:
  - `slow push-in`
  - `handheld follow`
  - `rack focus from X to Y`
  - `hand taps the phone screen`
  - `steam rising`
  - `hair moving in light wind`
- Evite:
  - multidões interagindo
  - mãos fazendo tarefas finas
  - texto aparecendo
  - câmera girando em volta
  - mais de uma ação

## Checklist de realismo (aprovar ou refazer)

Olhe a imagem ou um quadro do clipe ampliado:
- [ ] Mãos: 5 dedos, articulações certas, segurando o objeto de verdade
- [ ] Rosto e olhos: simétricos na medida certa, íris redondas, dentes normais, pele com textura (não plástica)
- [ ] Nenhum texto, letra, placa ou logo inventado (se tiver, refaça ou corte)
- [ ] Física: sombras batem com a luz, reflexos coerentes, objetos apoiados de verdade
- [ ] Fundo: pessoas sem deformação, nada derretido ou duplicado
- [ ] Não parece render: sem brilho excessivo, sem bokeh exagerado, sem cor saturada demais
- [ ] Clipe: sem morphing de rosto, sem membros surgindo, movimento em velocidade real
- [ ] Combina com as outras cenas (luz, cor, pessoa)

Reprovou → refaça nomeando o defeito no prompt (`hands holding the phone naturally, correct five fingers`) ou recorte a área ruim. Imagem custa 0 créditos: refaça sem dó. Clipe custa: refaça só com confirmação.

## Pós-tratamento leve (no HyperFrames)

- Véu de cor da marca por cima (0.5–0.9 de opacidade) quando houver texto sobre a foto.
- Ken Burns lento (escala 1.0 → 1.08 em 3–5 s) dá vida a fotos estáticas.
- Grão e vinheta via `npx hyperframes media-treatment`, nunca filtro CSS.
