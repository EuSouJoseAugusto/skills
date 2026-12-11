# Nível mínimo de entrega (o piso, não o teto)

> **Alvo:** o acabamento do `assets/exemplos/fluxo` (`references/padrao-fluxo.md`) é o nível que se espera de todo vídeo. O piso abaixo é o mínimo para entregar; mire no alvo.

Os vídeos `assets/exemplos/outlier-v8` e `assets/exemplos/bastidores-v8` são o **mínimo aceitável** de qualquer vídeo feito com esta skill. A skill existe para que qualquer agente de IA, só com um prompt detalhado, entregue um vídeo **igual ou melhor**. Abaixo disso, o vídeo não está pronto.

## Piso medido (confira antes de entregar)

| Item | Piso |
|---|---|
| Ultrarrealismo | O foco do vídeo: fotos/filmagem reais em quase todas as cenas, mesma pessoa e mesma luz, UI e texto **por cima** (telas medidas). Fundo chapado em código só em cena de tipografia pura. Modelo: `assets/exemplos/gota-v2` |
| Narração | Voz humana de narrador (ElevenLabs, `eleven_v4`, pt-BR), texto escrito pelo agente, sem robô |
| Transições | Uma a cada 3–5 s (30 s → 8–11; 60 s → 15–20), de 3–5 famílias, com SFX em cada. **Alvo fluxo:** ≈ uma a cada 3 s, ≥ 7 famílias |
| Texto na tela | Cada palavra entra no instante em que é falada (tempos do Parakeet, nunca estimados) |
| Flow × código | Cada cena julgada: mundo físico no Flow, texto/UI/gráfico em código (`SKILL.md` 1c) |
| Paleta | Gerada e medida (`scripts/paleta.mjs`), grão, capa que prende |
| Áudio | Voz na frente; SFX a 25–60% do volume; trilha só se pedida; ≈ -14 LUFS |
| Verificação | `hyperframes check` com 0 erros, `snapshot` no pico de cada transição, `ffprobe` com faixa de áudio |

## Prompt detalhado (modelo para o usuário colar em qualquer agente)

```
Faça um vídeo vertical 1080×1920 de [X] segundos para [TikTok/Reels/Shorts] usando a skill video-flow-realista.
Assunto: [produto/app/marca] — [o que faz, para quem].
Ideia central em 1 frase: [gancho].
Tom da narração: [direto / calmo / provocativo]; voz masculina/feminina, pt-BR.
Cenas que precisam parecer reais (Flow): [ex.: academia, pessoa treinando, mão com celular].
Cenas em código: [ex.: telas do app, gráfico de evolução, título].
Paleta/estilo: [cores ou emoção; estilo de estilos.md].
Final (CTA): [ex.: comenta PALAVRA].
Foco: ultrarrealismo (imagem melhor que a realidade). Gaste o essencial no Flow: fotos grátis com a mesma pessoa e a mesma luz, clipe pago só onde o movimento é a cena, UI sobre telas reais medidas.
Exija: narração ElevenLabs, textos na tela sincronizados palavra a palavra, uma transição a cada 3–5 s (liste cena → transição → tempo), SFX em cada transição, nível mínimo de references/nivel-minimo.md.
Mostre antes: roteiro, tabela de cenas e custo (créditos Flow e caracteres da narração). Só gere depois do meu sim. Não publique nada.
```

## Narração sincronizada (passo a passo que funciona)

1. Escreva o texto: ~15 caracteres por segundo de fala; 1 crédito por caractere; o plugin gera 2 versões por chamada (dobra o custo). Nomes em inglês podem sair com pronúncia errada ("Claude" → "Cloud"): confira e, se preciso, escreva em fonética ("Clód").
2. Voz: `creative_list_voices` (pt-BR, narrador); nunca invente `voice_id`. Gere com `creative_generate_speech` (`eleven_v4`). **Uma chamada por texto; nunca repita para "tentar de novo".**
3. Baixe o MP3 pelo `full_res_url`/`preview_url` de `creative_get_generations` (curl). Meça com `ffprobe`.
4. Tempo das palavras: `npx hyperframes models install parakeet` (uma vez), depois `npx hyperframes transcribe voz.mp3 -e parakeet -l pt --json`. Ele grava `transcript.json` na pasta atual (renomeie antes da próxima) com `text`, `start`, `end` por palavra.
5. Corte a voz em frases nos silêncios (`ffmpeg -af silencedetect=n=-34dB:d=0.07`), com fade de 20 ms, e coloque cada trecho como `<audio class="clip" data-start data-duration data-track-index>` na cena que ele descreve.
6. Reaja ao áudio: cada palavra da tela com `tl.fromTo(..., t_da_palavra)`; picos de transição caem na palavra-chave.
7. SFX a 25–60% do volume original para a voz ficar na frente.

## Armadilhas já medidas

- `fromTo` com o elemento oculto: coloque `opacity: 1` também no destino, senão o render encerra invisível (`gsap_cold_seek_hidden_fromto_missing_reveal`).
- `immediateRender: false` em todo `fromTo` que começa depois do instante 0.
- Renders e snapshots disputam o mesmo travamento: rode em sequência e em segundo plano.
- `hyperframes check` pode estourar 30 s por navegação lenta (`Navigation timeout`): rode de novo antes de investigar.
- Volume: o render sai em ≈ -19 LUFS; normalize para -14 com `loudnorm` depois do render (`SKILL.md` passo 7).
- Clipes de pessoa: sem imagem de referência a pessoa e a sala mudam de um clipe para o outro (`SKILL.md` passo 5).
- Vídeo dentro de cena com tempo próprio e `transform` no CSS de elemento animado são erros do `check`; a correção está na tabela de erros do `SKILL.md`.
- Não conte entrada de texto simples como transição; conte as da biblioteca (`references/transicoes.md`).
