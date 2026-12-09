# Transições: como a cena A vira a cena B

A transição é o que separa um vídeo "montado" de um vídeo **produzido**. Nos vídeos de referência que analisei (motion design de SaaS, app de apostas, educação e estúdio criativo), quase não há corte seco parado: cada troca de cena acontece **através de algo**. Pode ser luz, um objeto, movimento ou a própria tipografia.

Cada uma das 12 transições abaixo tem um vídeo de 1,5 s em `assets/transicoes/NN-nome.mp4`: 0,5 s de cena A, cerca de 0,5 s de transição e 0,5 s de cena B. O código completo e funcionando de todas está em `assets/transicoes/demo.html`, um projeto HyperFrames de 18 s. Copie o bloco da transição que quiser.

## Leis medidas nas referências

1. **Curta.** A transição em si dura de **0,25 a 0,5 s** e quase nunca passa de 0,6 s. Mais longa que isso vira "efeito" e cansa.
2. **Acelera para sair, desacelera para chegar.** A saída usa `power3.in` / `expo.in`, a chegada `power3.out` / `expo.out`. É isso que dá o "peso". Ease linear denuncia amador.
3. **Atravesse algo.** A cena passa por luz (bloom, íris, feixe), por um objeto (morph, linha, cartões) ou por movimento com blur (whip, push). Crossfade puro (opacidade com opacidade) só como último recurso.
4. **O blur vende a velocidade.** Todo movimento rápido ganha `blur` de 10–20 px no pico e volta a 0 na chegada. Sem blur, o movimento parece "deslizar".
5. **A cena B chega um pouco errada e se acomoda.** Entra com escala de 1,1 a 1,35 (ou blur) e assenta em 1 com `power3.out` em 0,3–0,5 s. Esse assentamento é o que faz parecer câmera.
6. **Família consistente.** Cada vídeo usa **2 a 4 famílias** de transição e repete: o vídeo verde usa whip, cartões e zoom-através; o roxo usa bloom branco; o preto usa corte no beat com punch. Não misture as 12 no mesmo vídeo.
7. **No tempo da fala ou da batida.** O pico (o quadro mais branco, mais borrado ou o corte) cai no início da palavra-chave ou no tempo forte. Com voz, use o tempo da palavra vindo do `transcribe`.
8. **SFX em toda transição:** whoosh no whip, no push e nos cartões; pop ou "bloop" no morph e na íris; impacto ou "hit" no corte com punch; glitch digital no glitch. O pico do SFX cai no pico visual (veja os offsets em `montagem.md`).
9. **Cor de passagem da paleta.** O "branco" do bloom e da íris é a cor clara da paleta (`--clara`), não `#fff` puro. O feixe usa `--dominante`, e o morph passa pelo `--acento`.

## Como escolher

| Clima do vídeo / estilo | Famílias recomendadas |
|---|---|
| SaaS, tech, produto digital (estilo bold-kinetic, cinematic-editorial) | 03 whip, 11 cartões, 04 zoom-através, 12 push |
| Premium, luxo, institucional, educação | 01 bloom, 05 íris, 06 dissolve com desfoque |
| Explicativo, infográfico, dados | 07 morph, 08 saída + linha, 04 zoom-através |
| Urbano, editorial, hype, música | 10 corte + punch, 09 glitch, 03 whip |
| Revelação de marca ou logo | 02 feixe de luz, 05 íris, 07 morph |

**Regra de ouro:** a transição mais forte do vídeo vai **antes do CTA** ou na revelação do produto. As outras ficam discretas.

## As 12 transições

Notação: `t` é o início do trecho da transição na timeline. A cena A ocupa `t` → `t+0,5`, a transição vai de `t+0,45` a `t+1,0` e a cena B vai até `t+1,5`. A está **por cima** de B no HTML.

### 01 · Bloom branco (`01-bloom-branco.mp4`)
A cena estoura em luz e a próxima nasce da luz, com zoom. Vista no vídeo roxo, em todas as trocas.
- A: `scale 1→1.18`, `blur 0→18px`, `brightness 1→2.2`, 0,32 s, `power2.in`.
- Véu claro de opacidade 0→1 em 0,25 s, com pico em `t+0,78`.
- B: `scale 1.2→1`, `blur 20→0`, 0,5 s, `power3.out`. O véu volta a 0 em 0,35 s.
- **Use em:** premium e educação. **SFX:** whoosh suave ou "shimmer".

### 02 · Feixe de luz (`02-feixe-de-luz.mp4`)
Uma linha vertical de luz nasce no centro, engrossa e se abre até virar a próxima cena. No vídeo roxo, aparece em "THEY BUILT STORIES".
- Feixe (gradiente horizontal da `--dominante`): `scaleY 0→1` em 0,2 s, `power3.out`; depois `scaleX 0.02→0.3`.
- B revela com `clip-path: inset(0 540px 0 540px)` → `inset(0)` em 0,32 s, `power3.inOut`, enquanto o feixe abre e some.
- Título da B sobe 60 px com fade.
- **Use em:** revelação de marca ou de título forte. **SFX:** "riser" curto + impacto.

### 03 · Whip com blur (`03-whip-blur.mp4`)
A cena sai rápido para o lado, esticada e borrada, e a próxima entra do lado oposto. É a família principal do vídeo verde, na troca de cartões.
- A: `x 0→-1200`, `scaleX 1→1.25`, `blur 0→16px`, 0,24 s, `power3.in`.
- B: `x 1200→0`, `scaleX 1.3→1`, `blur 18→0`, 0,36 s, `power3.out`, começando 0,18 s depois de A.
- **Use em:** tech e listas de recursos. **SFX:** whoosh rápido.

### 04 · Zoom através (`04-zoom-atraves.mp4`)
Um elemento (título ou cartão) cresce até passar pela câmera e a próxima cena aparece "atrás" dele. Aparece no vídeo verde ("Lifetime Access"), no de educação ("Did You Know?") e no preto ("you absorb").
- Os outros elementos de A somem em 0,15 s.
- Título: `scale 1→14`, 0,42 s, `power3.in`, com origem no centro da letra.
- No meio do zoom, o fundo de A vira transparente e B entra com `scale 1.35→1`, 0,5 s, `power3.out`.
- **Use em:** frase de impacto → próxima ideia. **SFX:** "whoosh" grave que cresce.

### 05 · Íris suave (`05-iris-suave.mp4`)
Um ponto de luz de borda macia se expande até cobrir a tela e já é a próxima cena. No vídeo de apostas, em "Compete → AND EXPERIENCE" e "Pilot → cadastro".
- Círculo com `radial-gradient` de borda macia: `scale 0.05→0.4` em 0,15 s, depois `0.4→16` em 0,38 s, `power2.in`.
- Quando cobre tudo: troca para B, e o título entra com `scale 0.9→1` e `blur 10→0`.
- **Use em:** passar do escuro para o claro, ou para um "momento de virada". **SFX:** "bloop" + whoosh.

### 06 · Dissolve com desfoque (`06-dissolve-desfoque.mp4`)
Uma cena desfoca e some enquanto a outra entra já focando. É o crossfade "certo", e aparece no vídeo de apostas entre frases.
- A: `blur 0→22px`, `opacity 1→0`, `scale 1→0.94`, 0,45 s, `power2.inOut`.
- B: `blur 22→0`, `scale 1.06→1`, 0,5 s, `power2.out`, começando 0,15 s depois.
- **Use em:** trocas calmas e frases em sequência. **SFX:** nenhum ou "air" suave.

### 07 · Morph de forma (`07-morph-forma.mp4`)
A cena encolhe para um círculo na cor de acento, que quica e se expande como a próxima. No vídeo de educação, o cérebro vira bolinha roxa e depois peça de quebra-cabeça.
- A: `clip-path: circle(1300px)` → `circle(70px at centro)`, 0,3 s, `power3.in`. **Defina o `circle()` inicial**: animar de `none` para `circle()` dá salto.
- Círculo de acento: quica entre 90 e 60 px em 0,18 s e passa para a cor `--clara`.
- B: `circle(60px)` → `circle(1200px)`, 0,34 s, `power2.inOut`.
- **Use em:** explicar "isso vira aquilo". **SFX:** pop no quique e whoosh na expansão.

### 08 · Saída de objetos + linha (`08-saida-objetos-linha.mp4`)
Os itens da cena voam girando para fora e sobra uma linha que gira e vira o sublinhado da próxima. No vídeo de apostas, as pílulas "No Deposits" voam e a linha fica.
- Itens: `x +700`, `y +520`, `rotation 55–80°`, 0,32 s, `power3.in`, escalonados a cada 0,05 s.
- Linha de acento: `scaleY 0→1` em 0,18 s, depois `rotation 0→90°` em 0,18 s.
- B: o sublinhado (`scaleX 0.66→1`) e o título (sobe 80 px) entram no lugar da linha.
- **Use em:** fechar uma lista e abrir o próximo tópico. **SFX:** whooshes curtos escalonados.

### 09 · Glitch RGB (`09-glitch-rgb.mp4`)
O título se divide em canais vermelho e ciano, fatia em faixas e corta seco para a próxima. No vídeo de apostas, aparece no logo.
- Duas cópias do título (`#ff3b5c` e `#3dd6ff`, `mix-blend-mode: screen`).
- A cada 0,04 s (`tl.set`, sem tween): deslocamento `x` de ±8 a 30 px e `clip-path: inset()` com faixas diferentes. A cena inteira treme ±10 px.
- Depois de 0,25 s, corte seco para B, que entra com `x -14→0` em `steps(2)`.
- **Use em:** hype, tech e urbano. É forte: no máximo 1 vez por vídeo. **SFX:** glitch digital.

### 10 · Corte no beat + punch (`10-corte-punch.mp4`)
Corte seco com flash claro de 1 quadro, e a nova cena "bate" de perto. É a família do vídeo preto, em quase todas as trocas.
- A: `scale 1→1.06` em 0,25 s, `power2.in` (o "respirar" antes do corte).
- No corte: flash a 85% por 0,04 s.
- B: `scale 1.14→1`, 0,32 s, `power3.out`.
- **Use em:** ritmo rápido, música e listas curtas. **SFX:** impacto ou "hit".

### 11 · Cartões em profundidade (`11-cartoes-profundidade.mp4`)
Cartões de UI voam do fundo em direção à câmera e passam por ela, revelando a próxima cena. No vídeo verde, em "Built For → Track Income".
- 6 cartões: `scale 0.15→3.4`, `x/y` saindo do centro para fora, `blur 8→10px`, 0,55 s, `power2.in`, escalonados a cada 0,04 s.
- A: `scale 0.9`, `blur 8`, some. B: `scale 1.1→1`, 0,5 s, `power3.out`.
- **Use em:** produto digital e "muitas funções". **SFX:** whooshes em camadas.

### 12 · Push vertical (`12-push-vertical.mp4`)
A próxima cena empurra a atual para cima, com blur no pico. No vídeo de educação e no preto, entre frases.
- A: `y 0→-1920`. B: `y 1920→0`. As duas em 0,42 s, `expo.inOut`, ao mesmo tempo.
- Blur `0→14px→0` (yoyo) nas duas, com pico no meio.
- **Use em:** sequência de ideias, estilo feed/rolagem. **SFX:** whoosh vertical.

## Erros comuns

| Erro | Correção |
|---|---|
| Transição longa (> 0,6 s) | Corte para 0,3–0,5 s. O tempo que sobra vai para a cena |
| Ease linear ou `power1` | `power3`/`expo` (in na saída, out na chegada) |
| Movimento rápido sem blur | Blur de 10–20 px no pico |
| 6+ tipos de transição num vídeo | 2–4 famílias, repetidas com variação |
| `clip-path` animado a partir de `none` | Defina o valor inicial no mesmo formato (`circle()`, `inset()`) |
| Flash branco puro estourando | Use `--clara` da paleta e no máximo 85% de opacidade |
| Transição sem som | Todo pico visual tem um SFX |
| Pico fora do tempo da fala | Alinhe ao início da palavra (`transcribe`) |
| Animar `width`/`height`/`top` | Use `scale`, `x`/`y` e `clip-path` (contrato do HyperFrames) |
