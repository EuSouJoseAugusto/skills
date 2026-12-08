# Capa e 1º quadro que prendem

O primeiro quadro decide se a pessoa fica 5 s. Ele é também a capa do vídeo. Monte-o como pôster: **elemento ultrarrealista + título gigante + subtítulo cursivo + microtextos**, tudo numa paleta homogênea.

Exemplos gerados no Flow em `assets/capas/` (recriações do padrão com texto próprio):

| Arquivo | Padrão | Paleta |
|---|---|---|
| `capa-01-lilas-tigre.jpg` | Tigre branco com estampa floral roxa e colar, título em degradê | lilás + roxo + branco |
| `capa-02-contraste-busto.jpg` | Busto de mármore em violeta, barras verticais, borboletas desfocadas | branco + violeta |
| `capa-03-abelha-macro.jpg` | Macro de abelha em flor, título cromado, texto pequeno espaçado no topo | índigo + magenta + laranja |
| `capa-04-impacto-tigre.jpg` | Tigre laranja sobre preto, pinceladas | preto + laranja |
| `capa-05-cores-cobra.jpg` | Píton roxa e branca enrolada na frente do título | roxo saturado + branco |
| `capa-06-textura-pantera.jpg` | Pantera P&B com colar, título sans + serif itálico | monocromático |
| `capa-07-azul-tigre.jpg` | Tigre branco sobre azul gelo | azul gelo + azul royal |

## As 6 camadas (de trás para frente)

### 1. Fundo
- Cor sólida ou degradê suave da paleta. Claro (lilás, gelo, off-white) ou escuro (preto, índigo, roxo).
- Textura **sutil**: arabesco em relevo, faixas diagonais, ruído, pétalas desfocadas, pinceladas da cor de destaque.
- Nunca concorre com o elemento: contraste baixo dentro do próprio fundo.

### 2. Título gigante
- Fonte **condensada, grossa, caixa alta** (Anton, Bebas Neue, Oswald 700, League Gothic). 1–2 palavras.
- Ocupa 90–100% da largura, no terço superior (9:16: entre y 260 e 760).
- Cor da paleta: sólida, ou degradê vertical claro→escuro, ou cromado claro em fundo escuro. Brilho leve (`text-shadow` da mesma cor) em fundo claro.

### 3. Elemento ultrarrealista (o que faz parar)
- Animal, estátua, inseto, flor, produto. **Ação intensa**: rugido de boca aberta, olhar fixo na câmera, macro extremo, bote.
- Ocupa 50–70% do quadro; rosto ou boca perto do centro.
- **Sobrepõe a parte de baixo do título**: as letras ficam atrás da cabeça. Isso cria profundidade e é a assinatura do estilo.
- Recolorido na paleta (listras roxas no tigre, cobra roxa, busto violeta) ou natural, em contraste com o fundo.
- Luxo/estranheza opcional: colar de diamantes, estampa floral na pele, pólen brilhante.

### 4. Subtítulo cursivo
- Script fino e elegante (Great Vibes, Allura, Pinyon Script) ou serif itálico, **branco**, levemente inclinado.
- Sobreposto ao topo do título (cruza as letras). Contraste de fonte = tom descontraído.
- Variante: título sans grosso + segunda linha em serif itálico fino ("Textura / *que vende*").

### 5. Microtextos (dão cara de "design de verdade")
- Fonte mono ou grotesk, 18–26 px em 1080×1920, espaçamento largo, cor da paleta ou branco 70%.
- Espelhados esquerda/direita na altura do meio: "VOL. 01 / STYLES" ↔ "TENDENCY / 2026".
- Régua/escala vertical fina ao lado, fileira de ícones ☒☒☒ + logo no topo, numeração "01 02 03", "1/7", "#3", selo pequeno ("AVISO / VICIANTE").
- Nunca dentro da área de UI do TikTok (lateral direita y 900–1600, rodapé 380 px).

### 6. Extras e CTA
- Profundidade: 1 objeto nítido + 1–2 grandes e desfocados na borda (borboletas, pétalas).
- CTA pequeno: "Arraste para conferir" sublinhado, seta num círculo, "Assista até o fim".

## Regras de ouro
- **Paleta homogênea**: 1 matiz dominante + branco ou preto + no máximo 1 acento. Elemento, título e fundo da mesma família.
- **Escala extrema**: título enorme × microtexto minúsculo. Nada de tamanho médio.
- Ordem de leitura: elemento → título → subtítulo → microtextos.
- Texto principal ≤ 3 palavras. A promessa do vídeo cabe no título + subtítulo.

## Como produzir

### Opção A — capa inteira no Flow (rápido, para estudo e thumbnail)
Prompt modelo (`flow_agent_images`, `aspect_ratio: "9:16"`):
```
Vertical social media cover poster, ultra-photorealistic. [fundo + cor hex + textura sutil].
Huge condensed bold sans-serif uppercase title '[TÍTULO]' in [cor/degradê hex] spanning the full width in the upper third.
Over the top of the title, a thin white elegant handwritten script word '[subtítulo]', slightly tilted.
[Elemento + ação intensa + recoloração na paleta + detalhe de luxo], its head overlapping and covering the lower part of the title letters.
Tiny monospace side labels: left '[A / B]' with a small vertical ruler, right '[C / D]' with a thin vertical measuring scale.
Tiny boxed icons row in the top-left corner. Studio lighting, sharp detail. No other text.
```
Confira a grafia de cada palavra: a IA erra acento e letra. Errou → refaça (0 créditos) ou use a opção B.

### Opção B — em camadas (para o vídeo; texto perfeito e animável)
1. Flow gera **só o elemento** sobre fundo sólido da paleta, sem texto: `studio photo of [elemento], [ação], isolated on a solid flat #HEX background, no text`.
2. Recorte o fundo (`npx hyperframes media-treatment` ou chroma key do ffmpeg, já que o fundo é sólido): PNG com transparência.
3. Monte no HyperFrames: fundo → título (HTML) → PNG do elemento → script → microtextos. Fontes reais via `@font-face` em `assets/fonts/`.
4. Animação de abertura (0–1,5 s):
   - título entra `scale 1.15→1` + `blur 12px→0` (0,5 s, `expo.out`) + SFX impact
   - elemento sobe `y +120→0` com leve push-in `scale 1.06→1` (0,7 s) + whoosh
   - script aparece por máscara da esquerda para a direita (efeito escrita, 0,6 s)
   - microtextos "digitam" (stagger 0,03 s por caractere) + clicks bem baixos
   - depois: Ken Burns lento no elemento enquanto a narração começa
5. O quadro em t ≈ 1,6 s, com tudo montado, é a capa: exporte com `npx hyperframes snapshot --at 1.6`.
