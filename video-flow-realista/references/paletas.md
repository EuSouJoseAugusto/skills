# Paleta: a etapa mais importante

A paleta vem **antes** do roteiro visual, dos prompts do Flow e da montagem. Ela decide:
- a cor do fundo
- a cor do título
- como o elemento é recolorido
- a cor dos efeitos e do CTA

Paleta errada = vídeo genérico, por melhor que seja a imagem.

As cartelas em `assets/paletas/` e as capas em `assets/capas/` são **só exemplos** (quase todos roxos) usados para descobrir as leis. As leis valem para **qualquer matiz, marca ou nicho**: cada vídeo novo ganha uma paleta própria, gerada e medida com o método abaixo.

## Atalho: gerar uma paleta para qualquer vídeo

```bash
node scripts/paleta.mjs gerar <#hex-da-marca | emoção> [modo] [tom]
#   modo: mono | analogo | complementar | humano | choque   (padrão complementar)
#   tom:  neon | vivo | premium | realista                   (padrão vivo)
#   emoções: luxo, criatividade, misterio, tecnologia, confianca, saude, dinheiro, natureza,
#            energia, fome, urgencia, paixao, jovem, calma, fitness, beleza
node scripts/paleta.mjs gerar "#1E5BB8" humano premium   # marca azul, vídeo com pessoas
node scripts/paleta.mjs gerar fome complementar vivo       # delivery/comida
```
O script aplica as 7 leis: âncora tingida, escada de L, família dominante, acento com o mesmo L da clara, modo e saturação pelo tom. Ele devolve os papéis e as variáveis CSS. É um **ponto de partida**: ajuste à mão, rode `checar` de novo e gere **3 opções** (modos diferentes) para o usuário escolher. Escolher a paleta é decisão do usuário.

## O que as paletas "perfeitas" têm em comum (medido)

Convertidas para HSL (matiz/saturação/luminosidade):

| Cartela | Cores (H/S/L) | Leitura |
|---|---|---|
| 01 roxo neon | `#000000` 0/0/0 · `#1C0054` 260/100/16 · `#9D16F9` 276/95/53 · `#BE36EF` 284/85/57 | Mono: 1 matiz (260–284), escada escuro → vivo → brilho |
| 02 azul→magenta | `#000000` · `#0015AB` 233/100/34 · `#852DDF` 270/74/53 · `#E34FF3` 294/87/63 | Análoga: matizes vizinhos em 60°, ficando mais claros conforme esquentam |
| 03 bolhas | `#92C2D3` 196/42/70 · `#3F2453` 274/39/23 · `#B00278` 319/98/35 · `#D395A9` 341/41/71 | Complementar suave: céu frio de fundo × magenta, com o mesmo L (~70) no fundo e no meio-tom |
| 04 pele neon | `#141318` 252/12/8 · `#40249E` 254/63/38 · `#DB93E5` 293/61/74 · `#E6BAA5` 19/57/77 | Roxo + acento quente (pele) com a **mesma luminosidade** do roxo claro |
| 05 âmbar | `#18162B` 246/32/13 · `#BF95DF` 274/54/73 · `#BBC0E8` 233/49/82 · `#F6BB63` 36/89/68 | Lavanda dessaturada + 1 acento âmbar saturado (o único S alto) |
| 06 choque | `#020403` · `#44037B` 273/95/25 · `#BB51E7` 282/76/61 · `#0FF701` 117/99/49 | Choque: complementar de área grande (verde), sujeito escuro roxo no meio |
| 07 realista | `#001811` 163/100/5 · `#38386E` 240/33/33 · `#7D4698` 280/37/44 · `#631F18` 6/61/24 | Realista: tudo dessaturado (S 33–61) e escuro, acento vinho |

### As 7 leis que saem disso

1. **Toda paleta tem uma âncora escura** (L ≤ 16) e ela quase nunca é preto puro. É **tingida** do matiz da paleta: `#18162B` (roxo), `#141318`, `#001811` (verde), `#1C0054`. Preto tingido = premium; `#000000` = chapado.
2. **Uma família de matiz manda.** 2 a 3 das 4 cores ficam a até ~40° do matiz dominante (aqui, roxo de 254 a 294).
3. **Escada de luminosidade.** As cores sobem em degraus: escuro (L 5–25) → médio (L 33–57) → claro (L 60–82). Sem degraus, nada se separa. O contraste do mais claro sobre o mais escuro fica entre 5:1 e 14:1.
4. **No máximo 1 acento fora da família**, em um destes papéis:
   - **complementar** (do outro lado da roda, ~120–180°: âmbar 36 contra roxo 274; verde 117 contra roxo 282) para dar energia;
   - **quente humano** (pele 19, vinho 6) para dar emoção e realismo.
5. **O acento pega a luminosidade emprestada** de uma cor da família: pele L77 ≈ lilás L74; âmbar L68 ≈ lavanda L73. É isso que faz "encaixar": muda o matiz, mas não o peso.
6. **Saturação define o tom:**
   - S 85–100: neon, energia, gamer, tech.
   - S 35–60: elegante, realista, cinema.
   - Misturar exige método: base dessaturada + **um** ponto saturado (o acento ou o brilho).
7. **Proporção 60-30-10** (área na tela):
   - 60% âncora ou fundo
   - 30% dominante (elemento + título)
   - 10% luz ou acento (olho, colar, CTA, contorno de luz)
   - Exceção consciente: o modo "choque" põe o complementar como fundo (≈50%) e o sujeito escuro na frente.

## Papéis: onde cada cor vai na capa e no vídeo

| Papel | Uso na capa | Uso no vídeo |
|---|---|---|
| **Âncora** (L ≤ 16, tingida) | Fundo escuro ou sombras do elemento; texto sobre fundo claro | Fundo das cenas de texto, véu escuro sobre fotos (60–80%), sombra do texto |
| **Dominante** (L 35–57) | Título gigante (sólido ou degradê para o claro); recoloração do elemento | Chips, barras, palavra fantasma, cor das legendas ativas |
| **Clara/brilho** (L 60–82) | Fundo claro (lilás, gelo) ou destaque do degradê do título; luz de contorno | Fundo de cena "leve", brilho/glow, flash de transição |
| **Acento** (fora da família) | 5–10%: olho, joia, pólen, 1 palavra, seta do CTA | CTA, número-chave, cursor/anel do clique, 1 SFX visual por cena |
| **Branco** | Subtítulo cursivo, microtextos | Legendas, texto principal sobre âncora |

## Como escolher uma paleta (passo a passo)

1. **Emoção do vídeo → matiz dominante.**
   - Roxo: criatividade, luxo, mistério.
   - Azul: confiança, tecnologia, frio.
   - Laranja: energia, fome, urgência.
   - Verde: dinheiro, saúde.
   - Vermelho: paixão, perigo.
   - Rosa/magenta: jovem, ousado.
   - **Se a marca tem cor, a dominante é a cor da marca.**
2. **Tom → faixa de saturação.**
   - Energia: S 85–100.
   - Premium/realista: S 35–60.
3. **Monte a escada da dominante** (mesmo H, ±15°):
   - âncora: H, S 30–100, L 8–16
   - dominante: H, S alvo, L 35–55
   - clara: H+10 a +20, S −20, L 70–82
4. **Escolha o modo:**

   | Modo | Acento | Quando |
   |---|---|---|
   | Mono | nenhum, só a escada | Mais elegante, mais seguro |
   | Análogo | cor vizinha de H±40–60 na clara, mais quente | Degradês ricos (azul → roxo → magenta) |
   | Complementar | H+150–180, com o mesmo L da clara, em 5–10% | Mais "clicável": o olho vai direto ao acento |
   | Quente humano | pele/vinho/âmbar, H 5–40 | Fotos com pessoas, realismo |
   | Choque | complementar como fundo, saturado | Só para gancho agressivo |

5. **Cheque:** `node scripts/paleta.mjs checar "#âncora,#dominante,#clara,#acento"`. Ele mostra HSL, papéis, contraste e alertas (preto puro, escada curta, acentos demais).
6. **Teste no pior caso:** título dominante sobre o fundo, e branco sobre a dominante. Os dois precisam de ≥ 4,5:1 ou de muita área e peso (título gigante tolera ~3:1).

## Como fazer a imagem obedecer à paleta (Flow)

- **Diga os hex no prompt** e o papel de cada um: `background #18162B deep indigo-black, subject recolored in #7A3FC2 violet with #E0D6F4 pale lilac highlights, single amber #F6BB63 accent on the eyes`.
- **Recolorir o elemento** é o que mais une a capa: `white tiger with deep purple stripes`, `marble bust tinted violet`, `python with white and purple bands`.
- **Luz colorida** em vez de pintar tudo: `rim light in #BE36EF`, `violet neon light from the left, warm peach light on the face` (cartela 04).
- Fundo de estúdio sólido facilita o recorte: `isolated on a solid flat #5B0FA8 background`.
- Depois de gerar, **meça**: `node scripts/paleta.mjs extrair imagem.jpg 5`. Se aparecer uma cor estranha com > 10% de área, refaça (imagem é grátis) ou corrija no HyperFrames com o véu da cor âncora.

## Como aplicar no HyperFrames

```css
:root {
  --ancora:   #18162B;  /* 60%: fundos, véus, sombras */
  --dominante:#7A3FC2;  /* 30%: título, chips, palavra fantasma */
  --clara:    #E0D6F4;  /* brilho, fundo leve, degradê do título */
  --acento:   #F6BB63;  /* 10%: CTA, número-chave, anel do clique */
  --texto:    #FFFFFF;
}
.titulo { background: linear-gradient(180deg, var(--clara), var(--dominante)); -webkit-background-clip: text; color: transparent; }
.veu    { background: linear-gradient(180deg, color-mix(in srgb, var(--ancora) 30%, transparent), var(--ancora)); }
```
- Coloque as 4 variáveis como `data-var` / variáveis do projeto: trocar a paleta vira trocar 4 valores.
- O vídeo inteiro usa a **mesma** paleta da capa. Mudar de paleta no meio só numa virada narrativa (dor → solução), e de forma explícita.
- Legendas: branco, palavra ativa na dominante clara ou no acento.

## Erros que matam a paleta

- Preto puro com roxo neon e branco = cara de template. Tinja a âncora.
- 2+ acentos de matizes diferentes (laranja **e** verde **e** rosa) = confusão.
- Todas as cores com a mesma luminosidade = nada se destaca (escada!).
- Fundo e título da mesma luminosidade = título some.
- Acento ocupando área grande sem intenção = o acento vira a dominante e briga com ela.
- Foto com cores próprias fortes (céu azul, grama verde) que não estão na paleta: recolora no prompt ou cubra com o véu.
