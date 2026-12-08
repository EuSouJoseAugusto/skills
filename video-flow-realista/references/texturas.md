# Texturas: profundidade sem poluir

A textura é a 3ª decisão (depois da paleta e do estilo). Ela tira a cara de "fundo chapado de IA" e dá sensação de material real. Uma por vídeo, sempre **na paleta escolhida** e sempre **atrás ou por cima com pouca força**.

Exemplos gerados no Flow em `assets/texturas/` (são exemplos: troque as cores pelos hex da paleta do vídeo):

| Arquivo | Textura | Sensação | Combina com o estilo |
|---|---|---|---|
| `01-halftone-degrade.jpg` | Halftone degradê (pontos de impressão) | retrô, pop, gráfico | bold kinetic, urban, tipográfico |
| `02-degrade-granulado.jpg` | Degradê granulado (fumaça + grão) | analógico, intenso, quente | fashion, sports, capas escuras |
| `03-ondas-de-pontos.jpg` | Ondas de pontos (point wave) | tech, dados, futuro | SaaS, IA, surreal |
| `04-marmore-liquido.jpg` | Mármore líquido | luxo, limpeza, calma | beleza, joias, divine, editorial |
| `05-grunge-monocromatico.jpg` | Grunge P&B (riscos, tinta) | urbano, cru, rebelde | streetwear, música, urban |
| `06-pele-chita.jpg` | Pele animal (chita) | selvagem, moda, ousado | fashion, nature wild |
| `07-degrade-grao-violeta.jpg` | Degradê com grão (seda) | sensual, premium, noturno | fashion, divine, cinematic |
| `08-meio-tom-tecido.jpg` | Meio-tom sobre tecido | editorial, jornal, nostalgia | cinematic editorial, tipográfico |

## Regras

1. **A textura veste a paleta.** Gere já com os hex (âncora no escuro, dominante nos tons médios) ou gere em P&B e tinja com `mix-blend-mode`. Uma textura com cores fora da paleta destrói o "encaixe".
2. **Força baixa.** Como fundo: 100% só se o fundo for a própria textura e não houver texto em cima. Com texto por cima: opacidade 0.15–0.35 ou um véu da âncora por cima.
3. **Uma textura por vídeo.** Pode variar a **intensidade** entre cenas, não o tipo.
4. **Contraste do texto primeiro.** Depois de aplicar, o título ainda precisa de ≥ 4,5:1 (ou ser gigante). Meça com `paleta.mjs checar`.
5. **Escala certa para 9:16.** Pontos de halftone ou grão grandes demais viram ruído no celular. Grão: fino. Halftone: ~6–10 px por ponto em 1080 px.
6. **Textura não compete com o elemento.** Fica no fundo, nas letras (textura dentro do título) ou num overlay de grão bem leve.

## Onde aplicar

| Lugar | Como | Exemplo |
|---|---|---|
| Fundo inteiro | Imagem da textura + véu da âncora 40–70% | capa com degradê granulado vermelho atrás do tigre |
| Dentro do título | `background-clip: text` com a imagem da textura | título "TEXTURA" preenchido com pele de chita |
| Overlay de grão | Camada de grão por cima de tudo, 0.06–0.12 | unifica fotos do Flow diferentes |
| Faixas/blocos | Recorte retangular com cantos arredondados | cards, telas, transições |
| Transição | Textura cobre a tela por 0,3 s entre cenas | wipe de halftone ou de mármore |

## Como gerar no Flow (prompt modelo)

```
Seamless abstract background texture, full frame, vertical. [NOME DA TEXTURA]: [forma] in [#HEX dominante] and [#HEX clara]
on [#HEX âncora], [detalhe do material: fine film grain / halftone dot screen / glossy liquid veins / dry brush scratches],
no objects, no text, no border.
```
- Pele/material real: `Seamless realistic texture, close-up macro photograph of [material], soft natural light, ultra-realistic, no text`.
- Peça sempre **"seamless"** e **"no text, no border"**.
- Meça com `node scripts/paleta.mjs extrair textura.jpg 5`: a cor de maior área deve ser a âncora ou a dominante da paleta.

## Como fazer sem IA (HyperFrames / ffmpeg)

- **Grão:** `npx hyperframes media-treatment` (grain) na mídia, ou uma camada PNG de ruído gerada uma vez:
  `ffmpeg -f lavfi -i "color=c=gray:s=1080x1920,noise=alls=40:allf=t" -frames:v 1 assets/grao.png` e use com `mix-blend-mode: overlay; opacity: .08`.
- **Halftone em CSS:** `background: radial-gradient(circle, var(--dominante) 35%, transparent 36%) 0 0 / 9px 9px;` sobre um degradê, com `mask-image` em degradê para os pontos crescerem/sumirem.
- **Tingir uma textura P&B:** a textura com `mix-blend-mode: multiply` (fundo claro) ou `screen` (fundo escuro) sobre a cor da paleta.

## Animar no vídeo

- Fundo de textura com deriva lenta: `x: -40 → 0` ou `scale 1.08 → 1` ao longo da cena (nunca rápido).
- Grão parado (o grão do próprio render já "vive"). Não use `repeat: -1`.
- Halftone ou pontos aparecendo junto com o título (opacidade 0 → 0.3 em 0,4 s) e SFX leve.

## Erros comuns

- Textura colorida fora da paleta (ex.: chita laranja num vídeo azul sem tingir).
- Duas texturas no mesmo quadro (mármore + grunge).
- Grão forte demais: o vídeo parece comprimido/defeituoso.
- Textura atrás de legendas sem véu: perde a leitura.
