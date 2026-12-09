# Transições: como a cena A vira a cena B

A transição é o que separa um vídeo "montado" de um vídeo **produzido**. Nos vídeos de referência que analisei (motion design de SaaS, app de apostas, educação e estúdio criativo), quase não há corte seco parado: cada troca de cena acontece **através de algo**. Pode ser luz, um objeto, movimento ou a própria tipografia.

Cada uma das 38 transições abaixo tem um vídeo de 1,5 s em `assets/transicoes/NN-nome.mp4`: 0,5 s de cena A, cerca de 0,5 s de transição e 0,5 s de cena B. O código completo e funcionando está em `assets/transicoes/demo.html` (01–12, 18 s) `assets/transicoes/demo2.html` (13–26, 21 s) e `assets/transicoes/demo3.html` (27–38, 18 s), projetos HyperFrames. Copie o bloco da transição que quiser.

## Leis medidas nas referências

1. **Curta.** A transição em si dura de **0,25 a 0,5 s** e quase nunca passa de 0,6 s. Mais longa que isso vira "efeito" e cansa.
2. **Acelera para sair, desacelera para chegar.** A saída usa `power3.in` / `expo.in`, a chegada `power3.out` / `expo.out`. É isso que dá o "peso". Ease linear denuncia amador.
3. **Atravesse algo.** A cena passa por luz (bloom, íris, feixe), por um objeto (morph, linha, cartões) ou por movimento com blur (whip, push). Crossfade puro (opacidade com opacidade) só como último recurso.
4. **O blur vende a velocidade.** Todo movimento rápido ganha `blur` de 10–20 px no pico e volta a 0 na chegada. Sem blur, o movimento parece "deslizar".
5. **A cena B chega um pouco errada e se acomoda.** Entra com escala de 1,1 a 1,35 (ou blur) e assenta em 1 com `power3.out` em 0,3–0,5 s. Esse assentamento é o que faz parecer câmera.
6. **Uma transição a cada 3–5 s** (regra fixa da skill; nunca menos de 4): ~3 s no ritmo rápido, ~4–5 s em vídeo narrado. Misture 3–5 famílias, e conte também as de texto (palavra a palavra, letras caem, marca-texto).
7. **Família consistente.** Cada vídeo usa **2 a 4 famílias** de transição e repete: o vídeo verde usa whip, cartões e zoom-através; o roxo usa bloom branco; o preto usa corte no beat com punch. Não misture as 38 no mesmo vídeo.
8. **No tempo da fala ou da batida.** O pico (o quadro mais branco, mais borrado ou o corte) cai no início da palavra-chave ou no tempo forte. Com voz, use o tempo da palavra vindo do `transcribe`.
9. **SFX em toda transição:** whoosh no whip, no push e nos cartões; pop ou "bloop" no morph e na íris; impacto ou "hit" no corte com punch; glitch digital no glitch. O pico do SFX cai no pico visual (veja os offsets em `montagem.md`).
10. **Cor de passagem da paleta.** O "branco" do bloom e da íris é a cor clara da paleta (`--clara`), não `#fff` puro. O feixe usa `--dominante`, e o morph passa pelo `--acento`.

## Como escolher

| Clima do vídeo / estilo | Famílias recomendadas |
|---|---|
| SaaS, tech, produto digital (estilo bold-kinetic, cinematic-editorial) | 03 whip, 11 cartões, 04 zoom-através, 12 push |
| Premium, luxo, institucional, educação | 01 bloom, 05 íris, 06 dissolve com desfoque |
| Explicativo, infográfico, dados | 07 morph, 08 saída + linha, 04 zoom-através |
| Urbano, editorial, hype, música | 10 corte + punch, 09 glitch, 03 whip |
| Revelação de marca ou logo | 02 feixe de luz, 05 íris, 07 morph, 20 arco swoosh, 26 match cut |
| Produto digital com UI | 17 elemento persistente, 18 zoom para o cartão, 22 montagem por elementos |
| Luxo, editorial calmo | 13 subida de objeto, 14 fundo fixo, 15 branco + traço |
| Dados, educação | 23 morph de ícone, 24 crescimento de dados, 21 esteira de texto |
| Cinema, retrato, hype | 25 texto atrás do sujeito, 16 pan 3D, 19 flash + pop |
| Editorial com papel e colagem | 31 polaroid em pêndulo, 30 marca-texto, 28 pop de cartão |
| Tutorial, lista de dicas ("#1, #2...") | 32 estrela que varre, 34 letras caem, 33 subida escalonada |
| Explicação narrada, legenda forte | 35 palavra a palavra, 37 conector desenhado, 38 barra de progresso |
| Marca e logo 3D, mascote | 27 giro 3D de saída, 36 queda com quique, 29 portal circular |

**Regra de ouro:** a transição mais forte do vídeo vai **antes do CTA** ou na revelação do produto. As outras ficam discretas.

## As 38 transições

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

### 13 · Subida de objeto + tracking (`13-subida-objeto.mp4`)
A cena lava para o claro; o título chega largo e desfocado e se fecha, enquanto um objeto sobe de baixo. Vídeo roxo, abertura ("STRATEGY" + peças de xadrez).
- A: `opacity 1→0`, `blur 10`, 0,3 s; véu claro a 90% por 0,25 s.
- Título B: `scaleX 1.35→1`, `blur 16→0`, 0,55 s, `power3.out`. Objeto: `y +900→0`, 0,55 s, `power3.out`, 0,1 s depois.
- **Use em:** abertura premium, revelação de produto. **SFX:** "shimmer" + whoosh grave.

### 14 · Fundo fixo, troca de texto (`14-fundo-fixo-troca-texto.mp4`)
O fundo (foto ou clipe) fica; só a palavra troca, saindo e entrando com blur. Vídeo roxo ("STORIES" → "SAVE" sobre a multidão).
- Texto A: `y -40`, `opacity 0`, `blur 14`, 0,3 s, `power2.in`. Fundo continua com zoom lento.
- Texto B: `y 40→0`, `blur 14→0`, 0,4 s, `power3.out`, escalonado 0,06 s.
- **Use em:** frases em sequência sobre a mesma imagem do Flow. **SFX:** "air" suave.

### 15 · Branco + traço desenhado (`15-branco-e-traco.mp4`)
Lava para branco e um traço se desenha, abrindo a próxima cena. Vídeo roxo ("LIFELINE" → gráfico).
- Véu branco `0→1` em 0,25 s; A some no pico; véu volta em 0,35 s.
- Traço SVG com `pathLength=100`: `stroke-dashoffset 100→0`, 0,5 s, `power2.inOut`. Título B sobe 50 px.
- **Use em:** dados, crescimento, "conexão". **SFX:** "swipe" de caneta.

### 16 · Pan de câmera 3D (`16-camera-pan-3d.mp4`)
A cena inclina em perspectiva e cai; a próxima chega do alto se endireitando. Vídeo verde (fundo 3D "Expenses").
- A: `rotationX 0→38`, `y +1100`, `scale .85`, `blur 10`, `transformPerspective 1400`, 0,42 s, `power3.in`.
- B: `rotationX -30→0`, `y -1100→0`, `blur 10→0`, 0,5 s, `power3.out`.
- **Use em:** tech, mundo 3D. **SFX:** whoosh grave.

### 17 · Elemento persistente (`17-elemento-persistente.mp4`)
Um elemento (cartão, celular, logo) fica no lugar enquanto o mundo troca em volta. Vídeo verde (logo sai, dashboard fica).
- Fundo/conteúdo de A: `x -1200`, `blur 14`, 0,3 s, `power3.in`. Elemento: dá um "solavanco" (`scale .8`, `rotation -4`) e assenta com `back.out(1.6)`.
- **Use em:** produto (o app é o fio condutor). **SFX:** whoosh + "tick".

### 18 · Zoom para o cartão (`18-zoom-para-cartao.mp4`)
A câmera mergulha no cartão do centro de um grupo, e ele vira a próxima cena. Vídeo verde (cartões convergem).
- Cena + cartões num wrapper: `scale 1→7`, origem no cartão, 0,45 s, `power3.in`.
- B: `scale 1.15→1`, `blur 10→0`, 0,45 s, `power3.out`.
- **Use em:** "vamos olhar de perto". **SFX:** whoosh que cresce.

### 19 · Flash + pop + partículas (`19-flash-pop-particulas.mp4`)
Flash claro, o título estoura com `back.out` e solta partículas. Vídeo verde ("Completely FREE!!" com emojis).
- Flash `0→1` em 0,12 s e volta em 0,3 s. Título: `scale .2→1`, 0,45 s, `back.out(2.6)`.
- 12 partículas em círculo (`cos/sin × 380–560 px`), `rotation 180`, 0,6 s, `power3.out`; somem em 0,2 s.
- **Use em:** oferta, "grátis", conquista. Forte: no máximo 1 vez. **SFX:** pop + "confete".

### 20 · Arco swoosh (`20-arco-swoosh.mp4`)
Um arco de luz gira e se desenha; o círculo cresce e revela a próxima cena. Vídeo verde (arcos amarelos em "Still Managing").
- Círculo SVG: `stroke-dashoffset 100→0` + `rotation -90→200` (`svgOrigin`), 0,4 s, `power2.inOut`.
- B por cima: `clip-path circle(0)→circle(1300px)`, 0,45 s, `power3.in`; o arco escala ×4 e some.
- **Use em:** revelação de marca, "virada". **SFX:** "swish" circular.

### 21 · Esteira de texto (`21-esteira-de-texto.mp4`)
As palavras correm para a esquerda e as novas entram pela direita, como uma esteira; só o texto se move. Vídeo verde ("too at no monthly").
- Itens de A: `x -1300`, 0,42 s, `power2.in`, escalonado 0,04 s. Fundo dissolve em 0,35 s.
- Itens de B: `x 1300→0`, 0,45 s, `power3.out`, escalonado 0,06 s.
- **Use em:** frase longa quebrada em partes, ritmo de fala. **SFX:** "tick" por palavra.

### 22 · Montagem por elementos (`22-montagem-elementos.mp4`)
Lava para o claro e as peças da próxima cena voam das bordas e se encaixam. Vídeo verde ("Lifetime Access").
- Véu `0→1` em 0,2 s. Título de cima (`y -700→0`), chip da direita, cartões dos cantos girando ±25°.
- Todos `back.out(1.4)`, 0,45 s, escalonados 0,04–0,06 s.
- **Use em:** "tudo em um só lugar", lista de recursos. **SFX:** pops em sequência.

### 23 · Morph de ícone (`23-morph-de-icone.mp4`)
Um ícone vira outro no mesmo lugar (forma, cor, rotação), enquanto o fundo troca. Vídeo educação (cérebro → peça de quebra-cabeça).
- Ícone: `borderRadius → círculo`, `scale .6` em 0,2 s; depois `rotation 225`, `scale 1.1`, cor nova, 0,35 s, `back.out(2)`.
- Fundo A some em 0,3 s; título B entra com blur.
- **Use em:** "isso vira aquilo" em escala menor que o 07. **SFX:** "bloop".

### 24 · Crescimento de dados (`24-crescimento-dados.mp4`)
O fundo troca e as barras crescem da base, uma a uma. Vídeo educação ("Your decisions become").
- Itens de A sobem e somem (0,25 s, escalonado). Barras: `scaleY 0→1`, origem na base, 0,4 s, `power3.out`, escalonadas 0,06 s.
- **Use em:** prova com números, resultado. **SFX:** "ticks" ascendentes.

### 25 · Texto atrás do sujeito (`25-texto-atras-sujeito.mp4`)
Corte seco para o sujeito com uma palavra gigante (só contorno) correndo **atrás** dele. Vídeo preto ("memorizing" atrás do astronauta).
- No corte: palavra em `-webkit-text-stroke`, `x 0→-900` linear durante a cena; sujeito `scale 1.1→1`, 0,4 s.
- Com foto do Flow: recorte do sujeito (`chromakey` ou `remove-background`) por cima do texto.
- **Use em:** retrato, atleta, produto em destaque. **SFX:** impacto grave.

### 26 · Match cut na forma (`26-match-cut-forma.mp4`)
Uma forma fica parada no mesmo lugar e o mundo corta em volta dela. Vídeo preto (o círculo vermelho fica, a foto troca).
- Forma entra (`scale 0→1`, `back.out(1.8)`). No corte: A some num quadro, forma dá punch `1.08→1`, itens de B sobem.
- **Use em:** comparação (antes/depois, ele/você), continuidade de marca. **SFX:** "hit" seco.

### 27 · Giro 3D de saída (`27-giro-3d-saida.mp4`)
O título (ou logo 3D) gira em perspectiva e voa para fora pelo canto; o novo volta girando do lado oposto. Vídeo IA preto e branco (logo do ChatGPT).
- A: `rotationY 70`, `rotationX 25`, `x +600`, `y -700`, `scale 1.6`, `blur 8`, `transformPerspective 1200`, 0,42 s, `power3.in`.
- B: `rotationY -60→0`, `x -320→0`, 0,5 s, `power3.out`.
- **Use em:** saída de logo ou objeto 3D. **SFX:** whoosh grave.

### 28 · Pop de cartão (`28-pop-de-cartao.mp4`)
O texto sai de lado e um cartão de foto/vídeo estoura do centro com sobra. Vídeo IA preto e branco (cartões com gato e vídeos).
- Texto de A: `x -260`, `blur 10`, 0,25 s, escalonado. Cartão: `scale .25→1`, `rotation -8→0`, 0,5 s, `back.out(1.8)`, sombra grande.
- **Use em:** mostrar exemplo, print ou clipe do Flow. **SFX:** pop.

### 29 · Portal circular (`29-portal-circular.mp4`)
Um círculo se abre com a cena nova **dentro**, segura um instante e cresce até cobrir tudo. Vídeo IA preto e branco (janela redonda com a pessoa no computador).
- B por cima: `clip-path circle(0)→circle(260px)` em 0,28 s `back.out(1.6)`; segura 0,1 s; `→circle(1300px)` em 0,35 s `power3.in`.
- Diferença da 05 (íris): aqui o círculo já mostra a cena nova e pausa antes de abrir.
- **Use em:** "olhe por esta janela", foto do Flow em destaque. **SFX:** "bloop" + whoosh.

### 30 · Marca-texto (`30-marca-texto.mp4`)
Uma barra sólida corre por trás da palavra-chave e a palavra nasce dentro dela, em contraste. Vídeo IA preto e branco ("changing so fast", "be replaced").
- Barra: `scaleX 0→1`, origem à esquerda, 0,3 s, `power3.inOut`. Palavra clara: `clip-path inset(0 100% 0 0)→inset(0)`, 0,3 s, começando 0,1 s depois.
- **Use em:** destacar a palavra da fala. Com voz, no tempo exato da palavra. **SFX:** "swipe" de marcador.

### 31 · Polaroid em pêndulo (`31-polaroid-pendulo.mp4`)
Um varal se desenha e a foto cai presa no pino, balançando até parar. Vídeo IA preto e branco ("3 types of people").
- Varal: `scaleX 0→1`, 0,3 s. Foto: `y -1100→0` em 0,35 s `power3.in`, origem no topo; depois `rotation 22→0` com `elastic.out(1.2, .35)` em 0,6 s.
- **Use em:** listas com fotos, "tipos de pessoa", antes/depois. **SFX:** "clack" de pregador + "swing".

### 32 · Estrela que varre (`32-estrela-varredura.mp4`)
Uma estrela pontuda entra girando do canto, cresce até cobrir a tela e sai pelo canto oposto levando a cena junto. Vídeo das dicas do Claude (estrela preta entre "#1", "#2"...).
- Estrela (SVG, cor de acento): `x -600, y +900, scale .3 → centro, scale 7, rotation 140`, 0,36 s, `power3.in`; troca A→B no pico; sai `x +900, y -1300`, 0,36 s, `power3.out`.
- **Use em:** separar itens numerados. Repita a cada item, como no vídeo de referência. **SFX:** whoosh rápido.

### 33 · Subida escalonada (`33-subida-escalonada.mp4`)
Tudo sobe e sai em cascata, e as telas novas sobem do pé da tela, uma após a outra. Vídeo das dicas do Claude (prints que sobem).
- Itens de A: `y -1200`, 0,38 s, `power3.in`, escalonado 0,04 s. Telas de B: `y +1000→0`, 0,45 s, `power3.out`, escalonado 0,06 s, levemente giradas (±4°).
- **Use em:** mostrar várias telas do app ou prints. **SFX:** whooshes curtos em sequência.

### 34 · Letras caem (`34-letras-caem.mp4`)
O título novo chega letra por letra, de cima, desfocado, com um pequeno quique. Vídeo das dicas do Claude ("FLUFF", "END").
- Cada letra em `<span>`: `y -260→0`, `blur 12→0`, 0,4 s, `back.out(2)`, escalonado 0,05 s.
- **Use em:** palavra de impacto curta. **SFX:** "ticks" por letra ou um impacto no fim.

### 35 · Palavra a palavra (`35-palavra-a-palavra.mp4`)
A frase nova acende uma palavra de cada vez, em cinza, e a palavra-chave chega escura, maior e assenta. É o motor de quase todo o vídeo do Chatbox e do Glasser.
- Cada palavra: `y 30→0`, `blur 10→0`, 0,22 s, `power3.out`, escalonado 0,12 s (ou no tempo de cada palavra da voz).
- Palavra-chave: cor escura + peso 900, `scale 1.25→1` com `back.out(2)`.
- **Use em:** vídeo narrado, como legenda que faz parte do design. **SFX:** nenhum; a voz conduz.

### 36 · Queda com quique (`36-queda-com-quique.mp4`)
Um objeto ou mascote cai do alto, amassa no chão e volta ao formato. Vídeo do Glasser (o robozinho).
- `y -1300→0` em 0,38 s `power2.in`; no impacto `scaleY .72`, `scaleX 1.2` em 0,08 s; volta a 1 subindo 60 px; assenta com `bounce.out`. Origem na base.
- **Use em:** mascote, produto, ícone que "chega". **SFX:** "boing" ou impacto leve.

### 37 · Conector desenhado (`37-conector-desenhado.mp4`)
A cena troca e uma linha desce de um elemento até um nó que estoura, ligando ideias. Vídeo do Glasser (robô → globo).
- Linha: `scaleY 0→1`, origem no topo, 0,3 s, `power2.inOut`. Nó: `scale 0→1`, 0,35 s, `back.out(2.4)`, com halo.
- **Use em:** causa → efeito, fluxo, "isso se conecta a aquilo". **SFX:** "tick" + pop.

### 38 · Barra de progresso (`38-barra-de-progresso.mp4`)
A cena some e sobra uma barra que enche; cheia, ela se recolhe e a próxima cena sobe. Vídeo do Chatbox ("watch till the end").
- Barra: `scaleX 0→1`, 0,4 s, `power2.inOut`; recolhe `scaleX→0` pela direita em 0,2 s `power3.in`. Título B sobe 80 px.
- **Use em:** "assista até o fim", etapas, carregamento. **SFX:** "riser" curto + "ding".

## Erros comuns

| Erro | Correção |
|---|---|
| Transição longa (> 0,6 s) | Corte para 0,3–0,5 s. O tempo que sobra vai para a cena |
| Ease linear ou `power1` | `power3`/`expo` (in na saída, out na chegada) |
| Movimento rápido sem blur | Blur de 10–20 px no pico |
| 6+ tipos de transição num vídeo | 2–4 famílias, repetidas com variação |
| Revelar a cena B com `clip-path` com A por cima | Ponha B acima (`zIndex`) no momento da revelação |
| Girar ou escalar SVG com `transformOrigin` em px | Use `svgOrigin: "x y"` |
| Animar letra a letra num texto inteiro | Quebre cada letra ou palavra em `<span>` com `display: inline-block` |
| `clip-path` animado a partir de `none` | Defina o valor inicial no mesmo formato (`circle()`, `inset()`) |
| Flash branco puro estourando | Use `--clara` da paleta e no máximo 85% de opacidade |
| Transição sem som | Todo pico visual tem um SFX |
| Pico fora do tempo da fala | Alinhe ao início da palavra (`transcribe`) |
| Animar `width`/`height`/`top` | Use `scale`, `x`/`y` e `clip-path` (contrato do HyperFrames) |
