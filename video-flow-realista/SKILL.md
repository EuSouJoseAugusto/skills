---
name: video-flow-realista
description: Cria capas e vídeos verticais curtos (TikTok, Reels, Shorts, 15–40 s) de produto, app ou marca com imagens e clipes ultrarrealistas gerados no Google Flow (MCP flow), narração em pt-BR no ElevenLabs (MCP elevenlabs) e montagem em HyperFrames com paleta de cores gerada e medida (etapa principal), capa/1º quadro que prende, texto cinético, efeitos sonoros, cursor clicando, telas de celular, legendas sincronizadas). Use sempre que o usuário pedir "um vídeo desse", "vídeo pro TikTok/Reels", anúncio em vídeo, vídeo com voz de IA, vídeo com imagens realistas de IA, ou quiser repetir o estilo dos vídeos Outlier/Bastidores, mesmo sem citar Flow, ElevenLabs ou HyperFrames.
---

# Vídeo vertical realista: Flow + ElevenLabs + HyperFrames

Entrega um MP4 1080×1920, 30 fps, com voz, efeitos sonoros e imagens que parecem **foto e filmagem reais**, não ilustração nem render 3D.

Pilha:
- **Google Flow** (MCP `flow`) para imagens (0 créditos) e clipes de vídeo (custam créditos).
- **ElevenLabs** (MCP `elevenlabs`) para a narração (e, opcionalmente, trilha ou efeitos).
- **HyperFrames** (skill `hyperframes`) para montar, checar e renderizar.

## Nível-alvo: padrão fluxo

O acabamento de `assets/exemplos/fluxo` é o nível que o dono da skill considera perfeito, e **todo vídeo feito com ela deve chegar a esse nível**: ritmo de uma transição a cada ~3 s com ≥ 7 famílias e SFX em cada, fundo vivo (nunca chapado), títulos com brilho, UI com cara de produto (números que contam, gráficos que se desenham), cards 3D com panorâmica. Leia `references/padrao-fluxo.md` (checklist, peças com tempos e eases, prompt e armadilhas) antes do briefing. Com mundo físico, some o ultrarrealismo do `gota-v2`. Se o vídeo imita uma referência, **meça os dois com `hyperframes measure`** (`references/medir-referencia.md`) antes de entregar.

## Nível mínimo (piso, não teto)

Todo vídeo desta skill entrega **pelo menos** o nível de `assets/exemplos/outlier-v8` e `bastidores-v8`: narração humana do ElevenLabs, textos na tela sincronizados palavra a palavra, uma transição a cada 3–5 s com SFX, Flow só onde existe mundo físico, paleta medida. A skill deve permitir que qualquer agente, só com um prompt detalhado, faça igual ou melhor. Leia `references/nivel-minimo.md` (piso medido, **prompt modelo** para o usuário e passo a passo da narração) antes do briefing e confira o piso antes de entregar.

## Ultrarrealismo primeiro (o foco de todo vídeo)

O propósito principal de qualquer vídeo desta skill é o **design ultrarrealista: a imagem tem que ficar melhor que a própria realidade**. Código (texto, UI, gráficos) entra **por cima** da filmagem e das fotos reais, nunca no lugar delas. Fundo de cor chapada feito em código só quando a cena é pura tipografia de impacto e não existe mundo físico para mostrar.

Receita medida no `gota-v2` (27 s, 10 transições, **12 créditos no Flow no total**):
1. **Fotos grátis em vez de clipes:** a maioria das cenas é foto do Nano Banana (0 créditos) com movimento em código (push-in/Ken Burns de 1,0→1,08 na cena inteira, `transformOrigin` no rosto ou no objeto). Foto bem iluminada parada vence clipe genérico em movimento.
2. **Mesma pessoa em todas as fotos:** extraia um quadro da pessoa (`ffmpeg -ss 0.4 -i clipe.mp4 -frames:v 1 ref.jpg`) ou gere uma foto dela, e passe como referência em cada imagem (ver passo 4). Repita o bloco fixo da pessoa (idade, cabelo, barba, roupa) em todo prompt.
3. **Mesma luz em todas as cenas:** uma hora e uma direção de luz para o vídeo inteiro (ex.: "golden late-afternoon sunlight from the left"). É o que faz fotos soltas parecerem um filme só.
4. **Clipe pago só onde o movimento é a cena:** água caindo, fumaça, tecido, pessoa bebendo. Um clipe de 4 s, 720p ≈ 12 créditos. Reaproveite clipes de versões anteriores.
5. **UI sobre telas reais:** gere o celular/notebook com a tela lisa de cor sólida, meça a tela com `scripts/medir-tela.mjs` e posicione a UI exatamente ali, dentro do mesmo contêiner da foto (o zoom de câmera leva a UI junto). Deixe o fundo da UI transparente para o entalhe (notch) e o brilho da tela real continuarem aparecendo. Mais em "UI sobre tela real" no passo 6.
6. **Acabamento de cinema por cima:** degradê quente em `mix-blend-mode: soft-light` (iguala clipes frios às fotos douradas), sombreamento em degradê só onde há texto, vinheta radial leve e grão a ~10%.
7. **Em celular real, nada de cursor de mouse:** use um toque de dedo (círculo que cresce e some).

## Regras fixas (não negociáveis)

1. **Autorização:** pergunte literalmente "Posso começar?" antes de usar ferramentas num pedido novo (regra do CLAUDE.md).
2. **Custos sempre confirmados antes:**
   - Clipe de vídeo no Flow: ~15–30 créditos por clipe. Mostre a cotação e passe `max_credits`.
   - Narração no ElevenLabs: créditos ≈ número de caracteres do texto.
   - Música ou efeitos do ElevenLabs também consomem créditos.
   - Antes de gerar, mostre a lista: "X clipes Flow ≈ N créditos; narração ≈ M caracteres". Gere só depois do "sim".
3. **Imagens do Flow** (Nano Banana) custam 0 créditos e podem ser geradas sem perguntar, dentro do escopo aprovado.
4. **Nunca publique** em rede social nem suba vídeo em lugar nenhum sem pedido explícito.
5. **Credenciais nunca no chat.** A chave do ElevenLabs fica na variável de ambiente `ELEVENLABS_API_KEY`, que o usuário configura. O login do Flow é feito pelo usuário no Chrome do Flow.
6. **Realismo acima de tudo (é o foco do vídeo):** toda imagem ou clipe passa pelo checklist de realismo (`references/realismo.md`) antes de entrar no vídeo. Reprovou → gere de novo (imagem é grátis).

## Checagem inicial (1 rodada, em paralelo)

- `flow_status`: deve estar logado, mostrar plano e créditos. Se o MCP der timeout, o Chrome do Flow travou: veja "Erros conhecidos".
- `check_subscription` (elevenlabs): créditos restantes. Se o MCP `elevenlabs` não aparecer ou falhar com `ELEVENLABS_API_KEY environment variable is required`, peça ao usuário para criar a variável (abaixo) e reiniciar o app.
- `npx hyperframes --version` e `ffprobe -version`.

Configurar a chave (o usuário roda; nunca você):
```powershell
[Environment]::SetEnvironmentVariable("ELEVENLABS_API_KEY", "<cole-aqui>", "User")
```

## Fluxo

### 1. Briefing (curto)
Pergunte só o que faltar:
- produto ou marca
- público
- promessa
- CTA (ex.: "Comenta X", "Link na bio")
- duração (padrão 25–30 s)
- voz: masculina ou feminina, tom
- logo ou cores reais da marca

Use o logo e a UI reais do produto. A IA nunca desenha logo nem texto de interface.

### 1b. Direção de arte — PALETA primeiro (etapa mais importante)
Vale para qualquer vídeo, marca ou nicho. As referências da skill são só exemplos.
1. **Paleta** (`references/paletas.md`):
   - gere 3 opções com `node scripts/paleta.mjs gerar <#hex-da-marca | emoção> <modo> <tom>`, uma por modo (ex.: mono, complementar, humano);
   - mostre as opções com os papéis (âncora 60 / dominante 30 / acento 10);
   - **o usuário escolhe**;
   - valide com `checar`.
2. **Estilo visual** (`references/estilos.md`, 2ª decisão mais importante):
   - escolha pelo nicho e público: fashion, urban, divine, nature, automotive, surreal, sports, tipográfico, cinematic, kinetic;
   - o estilo define imagem, tipografia, câmera e ritmo;
   - gere 1 imagem de teste por estilo candidato (0 créditos) e **o usuário escolhe**;
   - o mesmo estilo vale para todas as cenas.
3. **Textura** (`references/texturas.md`): 1 textura por vídeo, nas cores da paleta e com força baixa (fundo, dentro do título, overlay de grão ou transição).
4. **Capa / 1º quadro** (`references/capa-primeiro-quadro.md`): elemento ultrarrealista recolorido na paleta + título gigante + subtítulo cursivo + microtextos, no estilo e na textura escolhidos. Defina-a antes do roteiro: o gancho visual nasce aqui.
5. Tudo vira variáveis do projeto: `--ancora --dominante --clara --acento`. Todo prompt do Flow cita estilo, hex e papel de cada cor.
6. **Antes de gerar o vídeo inteiro**, compare cada imagem com a referência da pasta `assets/` correspondente: paleta (`paleta.mjs extrair`), estilo e textura. As referências existem para reduzir erro: na dúvida, imite a estrutura da referência.

### 1c. Flow ou código? Julgue cena a cena (obrigatório)
O melhor resultado é **híbrido**. Nunca faça tudo no Flow nem tudo em código: na tabela de cenas, marque cada elemento com `FLOW` ou `CÓDIGO`.

| Vai para o **Flow** (imagem ou clipe realista) | Fica em **código** (HTML/CSS/SVG/canvas no HyperFrames) |
|---|---|
| Lugares reais: quarto escuro à noite, academia, mesa, rua, escritório, cidade pela janela | Tipografia, títulos 3D, contadores, chips, microtextos |
| Pessoas, mãos, rostos, corpo em ação, suor, pele | UI de app, telas, cartões, gráficos, dashboards, logo |
| Objetos físicos com material: teclado real, celular na mão, café, equipamento | Formas, ícones, bonequinhos, anéis/gauges, setas, cursor |
| Luz natural ou cinematográfica, profundidade de campo, textura de matéria | Fundos abstratos: ondas de pontos, grid, gradientes, grão |
| O "sujeito" da capa (atleta, animal, produto) | Transições, máscaras, morph, glitch |

Teste rápido: **"isso existe no mundo físico e a câmera filmaria?"** Se sim, vai para o Flow. Se é informação, interface ou abstração, fica em código. Quarto, mesa ou pessoa desenhados em CSS ficam falsos; UI, texto ou gráfico gerados no Flow ficam com erro e borrados. Combine os dois: a foto do Flow fica de fundo (Ken Burns + véu da paleta) e o código vai por cima (tela real com UI em HTML, texto, dados).

### 2. Roteiro + tabela de cenas
- Narração em pt-BR falado, frases curtas.
- Ritmo ≈ **2,6 palavras/s**: 30 s ≈ 75 palavras.
- O gancho vem nos primeiros 1,5 s: número chocante, pergunta direta ou contradição.
- Estrutura padrão: **gancho → dor → virada → prova/mecanismo → oferta → CTA**.
- Tabela por cena, com uma troca visual a cada 1,5–3 s:

| # | tempo | fala | visual (foto / clipe / UI) | texto na tela | SFX |
|---|---|---|---|---|---|

- Marque quais cenas pedem **movimento real** (clipe Flow) e quais bastam com **foto + Ken Burns**. Regra: no máximo 2–4 clipes por vídeo (custo). O resto é foto realista animada.
- Mostre o roteiro e a tabela, e espere aprovação antes de gastar créditos.

### 3. Voz primeiro (ela manda no tempo)
1. Escolha a voz:
   - `search_voices` (vozes da conta) ou `search_voice_library` com `"portuguese brazilian"`.
   - Ofereça 2–3 opções.
   - Para ouvir antes, gere uma frase curta de teste (poucos créditos).
2. Gere com `text_to_speech`:
   - `language: "pt"`
   - modelo multilíngue (`list_models` para ver o atual; prefira o mais natural disponível, ex. `eleven_multilingual_v2` ou `eleven_v3`)
   - `stability 0.4–0.5`, `similarity_boost 0.75`, `style 0.2–0.35`, `speed 1.0–1.1`
   - `output_directory` = `assets/` do projeto
3. Meça a duração com `ffprobe -v error -show_entries format=duration -of csv=p=0 voz.mp3`.
4. Pegue o tempo de cada palavra com `npx hyperframes models install parakeet` (uma vez) e `npx hyperframes transcribe assets/voz.mp3 -e parakeet -l pt --json`:
   - grava `transcript.json` na pasta atual (renomeie antes da próxima); sem Parakeet, use `--model small --language pt` (o padrão traduz para inglês)
   - confira as palavras contra o roteiro (nomes em inglês podem ser ouvidos errado, ex. "Claude" → "Cloud")
   - o passo a passo completo (corte em frases, SFX sob a voz) está em `references/nivel-minimo.md`
5. Reajuste os tempos das cenas para casar com as palavras. Os cortes caem no início das palavras-chave.

### 4. Imagens realistas no Flow (0 créditos)
- Escreva os prompts com a fórmula de `references/realismo.md`: estilo foto, câmera, lente, luz natural e imperfeições.
- Proporção **9:16**.
- Ordem de tentativa:
  1. `flow_agent_images`: lote de até 50 cenas em paralelo, 0 créditos. Use `references`/`scene_references` para manter a mesma pessoa e o mesmo lugar entre as cenas.
  2. `flow_generate` com `type: image`, uma por vez.
  3. Se o MCP falhar com `Flow has no '9:16' option` ou o lote do agente der timeout no botão `9:16` (a UI do Flow mudou), cancele a fila (`flow_cancel`) e use `scripts/flow-cdp.mjs` direto, uma imagem por vez (continua 0 créditos):
     - `shot` para conferir: o seletor já costuma estar em Image · 9:16 · Nano Banana.
     - Sem pessoa: `prompt "<texto>"` → `enviar`.
     - Com a pessoa de referência: `botao "Add ingredients to the prompt box"` → `click` na miniatura da referência na lista → `click` em "Add to prompt" → `prompt "<texto>"` → `enviar`. Repita para cada imagem (a referência sai da caixa a cada envio). Confira com `shot` antes do primeiro `enviar`.
     - Baixe com `flow_assets` (kind image) + `flow_download` pelos nomes que o Flow deu.
- Baixe as imagens com `flow_download` para `assets/img/`.
- Aplique o checklist de realismo. Reprovou → refaça com o defeito nomeado no prompt.
- **Telas de celular, notebook ou TV:** gere a tela lisa e de cor sólida (ex.: "flat solid blue screen, no UI") e sobreponha a UI e o logo reais no HyperFrames (`references/montagem.md`).

### 5. Clipes de vídeo realistas (custam créditos: confirmar)
- **Mesma pessoa e mesmo lugar em todos os clipes** (achado do teste Gota: dois clipes com prompts parecidos saíram com homens e salas diferentes). Gere primeiro uma imagem (0 créditos) da pessoa no lugar e passe como `first_frame`/`reference_images` de cada clipe, ou use `chain_previous`. Repita a descrição completa da pessoa e do lugar em todo prompt.
- Sempre **imagem → vídeo**: use a imagem aprovada como primeiro quadro (`flow_generate` type video, first frame). Isso garante o mesmo rosto e cenário e reduz retrabalho.
- Prompt de movimento curto e físico (`references/realismo.md` → "Movimento"): uma ação, câmera na mão sutil, sem cortes, 4–8 s.
- Passe `max_credits` e informe o custo antes. Gere 1 variante; só gere mais se reprovar no checklist.
- No HyperFrames o clipe entra como `<video muted>`. O som vem dos SFX e da voz.

### 6. Montagem em HyperFrames
- Carregue a skill `hyperframes` e siga o contrato dela.
- Padrões que funcionaram (código em `references/montagem.md`):
  - foto ou clipe de fundo com Ken Burns + véu de cor da marca, para o texto ler bem
  - texto cinético em escala mista
  - chip colorido dentro da frase
  - palavra gigante fantasma ao fundo
  - itens de lista entrando com blur
  - celular real com UI sobreposta
  - cursor clicando no CTA, com anel e o botão mudando de cor
  - legenda tipo "filmado na tela" como prova social
  - **SFX em toda ação visível**
- Áudio:
  - voz em `data-volume="1"`
  - SFX entre 0.35 e 0.7
  - se houver música, de 0.10 a 0.18 abaixo da voz
  - todo `<audio>` tem `id` e `data-duration`
- Legendas da voz:
  - grupos de 2–4 palavras, palavra ativa destacada
  - na faixa segura: acima de 380 px do rodapé e abaixo de 220 px do topo, por causa da UI do TikTok
- Música:
  - Por padrão, sem música: o usuário põe um som em alta no próprio app.
  - Música do ElevenLabs (`compose_music`, `force_instrumental: true`) só com confirmação de custo.

**UI sobre tela real** (foto com tela lisa):
1. `node scripts/medir-tela.mjs assets/img/foto.jpg "#F2F6FF" 540 960` dá `left/top/width/height` da tela no quadro 1080×1920. Se a largura no topo, meio e base variar, o aparelho está inclinado: centralize logo/texto na tela em vez de cobri-la inteira.
2. Monte `<div class="cam"><img class="ph" …><div id="ui" style="left/top/width/height medidos; border-radius ≈ 10% da largura"></div></div>` e anime o `.cam` (zoom de câmera até a tela, ex.: `scale 1 → 1.8` com `transformOrigin` no centro da tela). A UI é escrita no tamanho nativo da tela e cresce com o zoom.
3. Fundo da UI transparente, a partir de ~30 px do topo (entalhe). Notificação e botões ficam dentro da tela.

### 6b. Transições (`references/transicoes.md`)
- Toda troca de cena passa **através de algo** (luz, objeto ou movimento com blur). Corte seco parado e crossfade puro só como exceção.
- **Obrigatório: uma transição a cada 3–5 s** (vídeo ÷ 4 ≈ quantidade; nunca menos de 4), marcadas na tabela de cenas (cena → transição → tempo do pico). Ritmo rápido, só texto e imagem: a cada ~3 s. Explicação narrada: a cada ~4–5 s, no tempo das palavras da voz. Referência medida em 4 vídeos virais: uma troca a cada 2,5–4,8 s. Ex.: 30 s → 7–10; 45 s → 9–15; 60 s → 12–20. Vídeo abaixo desse ritmo não está pronto.
- Escolha **2–4 famílias** pelo clima e estilo do vídeo (tabela na referência) e repita com variação. A transição mais forte vai antes do CTA ou na revelação do produto.
- A transição dura 0,25–0,5 s, com ease `power3`/`expo` (in na saída, out na chegada), blur no pico e a cena B se acomodando (escala de 1,1–1,35 para 1).
- O pico cai no início da palavra-chave ou na batida, sempre com SFX.
- Veja o vídeo da família escolhida em `assets/transicoes/` e copie o bloco de código de `assets/transicoes/demo.html`.
- No snapshot, inclua o quadro do pico de cada transição (`--at` no meio dela).

### 7. Verificar e renderizar
1. `npx hyperframes check`: zere os erros e avalie cada aviso.
2. `npx hyperframes snapshot --at <t1,t2,...>` nos momentos-chave. Olhe cada imagem: realismo, legibilidade, área segura, cursor sem cobrir texto.
3. `npx hyperframes render -o <nome>-v1.mp4`
4. `ffprobe` para confirmar 1080×1920, faixa de áudio e duração.
5. Loudness alvo de ≈ -14 LUFS, pico ≤ -1 dBFS. Meça com `ffmpeg -i x.mp4 -af ebur128=peak=true -f null -`. **O render do HyperFrames costuma sair em ≈ -19 LUFS: normalize sempre depois**, copiando o vídeo e refazendo só o áudio:
   `ffmpeg -i x.mp4 -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11" -c:a aac -b:a 192k x-final.mp4` (medido: -13,5 LUFS, pico -1,4 dBFS).

### 8. Entrega
- Copie para `videos/<nome>-<dur>s.mp4` na pasta da sessão e envie com `SendUserFile`.
- Relatório curto:
  - imagens e clipes usados (onde)
  - **créditos gastos** (Flow e ElevenLabs)
  - voz escolhida
  - pendências
  - "nada publicado"

## Erros conhecidos

| Sintoma | Causa | Solução |
|---|---|---|
| Cliques do `flow-cdp.mjs` erram e prompts se juntam na caixa | A janela do Flow mudou de tamanho | Use `limpar`, `prompt "..."` e `enviar`, que clicam pelo aria-label, nunca por coordenadas |
| `flow_*` dá timeout de CDP | Chrome do Flow aberto há dias e travado | Feche **só** o Chrome do perfil `~/.flow-mcp/chrome-profile` (procure pelo `--user-data-dir` na linha de comando) e chame `flow_status` de novo; se o usuário precisar, ele refaz o login |
| `Flow has no '9:16' option` | A UI do Flow trocou os botões de proporção por um menu (8:1 … 9:16 … 1:1) | `node scripts/flow-cdp.mjs shot` → escolha 9:16 no menu com `click x y` → `prompt "<texto>"` → `click` no botão enviar → `flow_assets`/`flow_download` para baixar |
| `flow_agent_images` falha com `locator.click: Timeout … radio '9:16'` | O painel do agente mudou | `flow_cancel` nos jobs da fila e gere uma a uma pelo `flow-cdp.mjs` (passo 4, item 3) |
| Fundo some e aparece faixa escura na base | Foto deslocada com `y` maior que a sobra do `scale` | Com `transformOrigin` em Y₀, a base fica em `Y₀ + (1920−Y₀)·scale + y`: mantenha ≥ 1920 |
| Jobs com erro presos na fila | Tentativas que falharam | `flow_cancel` neles |
| `multiple_root_compositions` | Sobrou um `.html` extra na raiz do projeto | Mova os backups para fora da pasta do projeto |
| Anel ou cursor aparece antes da hora | `fromTo` posterior renderizando cedo | `immediateRender: false` nos `fromTo` que começam depois |
| Áudio "estica" até o fim | `<audio>` sem `data-duration` | Defina a duração de cada arquivo |
| Transcrição em inglês | `transcribe` sem modelo | `--model small --language pt` |
| `video_nested_in_timed_element` | `<video>` com `data-start` dentro de uma cena que também tem `data-start` | Tire o vídeo da cena: wrapper `.vwrap` no nível raiz com `z-index`, e a cena fica por cima, transparente |
| `gsap_css_transform_conflict` | Elemento com `transform: scaleX(0)` no CSS e animado pelo GSAP | Tire o `transform` do CSS e use `tl.set(el, { scaleX: 0 }, 0)` |
| Voz fraca no vídeo final (≈ -19 LUFS) | O render não normaliza o áudio | `loudnorm` do ffmpeg depois do render (passo 7) |
| MCP elevenlabs `Failed to connect` | Falta `ELEVENLABS_API_KEY` | Usuário cria a variável e reinicia o app |

## Arquivos

- `references/padrao-fluxo.md`: **o nível-alvo de acabamento** (exemplo `assets/exemplos/fluxo`).
- `references/medir-referencia.md`: comparar seu vídeo com a referência por medição (cortes, pausas, contraste), lições e render em notebook fraco.
- `references/nivel-minimo.md`: **o piso de qualidade**, prompt detalhado modelo para o usuário e fluxo da narração sincronizada. `assets/exemplos/`: os vídeos de referência (`gota-v2` é o modelo de ultrarrealismo) (vídeo 540×960, timeline `index.html`, narração em frases).
- `references/paletas.md`: **a etapa principal.** Leis medidas de paletas que "encaixam", papéis de cada cor, modos, como fazer o Flow obedecer, CSS e erros.
- `references/estilos.md`: 10 estilos visuais (nicho → estilo → paleta, tipografia, câmera, ritmo) e prompt modelo.
- `references/texturas.md`: 8 texturas, regras, onde aplicar, como gerar no Flow ou sem IA, como animar.
- `references/capa-primeiro-quadro.md`: as 6 camadas da capa que prende, regras, prompt modelo e versão em camadas animada.
- `scripts/paleta.mjs`: `gerar` (paleta para qualquer cor ou emoção), `checar` (valida as leis), `extrair` (mede a paleta real de uma imagem gerada).
- `assets/capas/` (7), `assets/paletas/` (7 cartelas), `assets/estilos/` (10), `assets/texturas/` (8): exemplos gerados no Flow. **Exemplos, não modelos fixos.**
- `references/transicoes.md`: leis medidas, como escolher e receita (tempos, eases, SFX) das 38 transições. `assets/transicoes/`: um vídeo de 1,5 s por transição, mais `demo.html`, `demo2.html` e `demo3.html` com o código de todas.
- `references/realismo.md`: fórmula de prompt foto-real, vocabulário, negativos, exemplos, prompts de movimento e checklist de realismo.
- `references/montagem.md`: trechos HyperFrames prontos (foto Ken Burns, celular com UI, cursor+clique, chip, palavra fantasma, legendas, SFX com tempos de pico).
- `scripts/flow-cdp.mjs`: controle direto do Flow via CDP (porta 9333) quando o MCP falha.
- `scripts/medir-tela.mjs`: mede a tela lisa de um aparelho numa foto, no quadro do vídeo, para encaixar a UI.
