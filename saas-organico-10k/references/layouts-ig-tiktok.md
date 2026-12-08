# Layouts e roteiros para Instagram e TikTok

## 1. Grade semanal padrão (solo founder, ~6 h por semana)

| Dia | Peça | Molde (ver `virais-22-canais.md`) | Funil |
|---|---|---|---|
| Seg | Reel | Build in public com número (MRR, clientes, erro da semana) | meio |
| Ter | Reel | Curiosidade tech/IA + tutorial de 1 passo + "comenta PALAVRA" | topo |
| Qua | Carrossel | Lista numerada ou "níveis" (do pior ao melhor) | topo/meio |
| Qui | Reel | Demo nativa do produto resolvendo uma dor (UGC ou tela) | fundo |
| Sex | Reel | Breakdown de case ("roube a lição") | meio |
| Sáb | Reel curto | Parede de texto 7–10 s (divulgação discreta) [DZ8Gj] | topo |
| Dom | Stories + enquete | Bastidor, pergunta, pré-venda | fundo |

Mais um segundo Reel diário assim que a rotina se estabilizar (meta do Bruno: 2 por dia). Mantenha **5 vídeos de reserva** prontos. Reddit e X: repostar a ideia da semana em texto, em inglês, para alcance global.

## 2. Roteiro de Reel (template)

```
TÍTULO INTERNO: [código r-MMDD-x] · molde · funil
DURAÇÃO: 25–45 s (curiosidade/lista) | 45–75 s (build in public/case)

0–2 s   GANCHO (fala + texto na tela, máx. 7 palavras)
        Tipos: número chocante | "isto parece impossível" | contraintuitivo | pergunta da plateia
2–8 s   CONTEXTO: por que importa para quem assiste
8–35 s  CORPO: 3 pontos OU passo a passo OU antes→depois (1 ideia por corte de 2–3 s)
35–40 s PAYOFF: resultado com número
40–45 s CTA: "Comenta [PALAVRA] que eu te mando [o link/o modelo]"
TEXTO NA TELA: [frases curtas, uma por corte]
B-ROLL: [tela do produto, gráfico, rosto]
LEGENDA: ver item 5
```

**Teste de gancho:** grave 3 ganchos para o mesmo corpo e publique como Reels de teste; o vencedor vai para o feed depois de ~8 h [DXW4U]. Se o vídeo tem engajamento alto e poucas views, o assunto é bom e o gancho é ruim: regrave [DV8wY].

## 3. Carrossel (1080×1350, 4:5)

| Slide | Conteúdo | Layout |
|---|---|---|
| 1 Capa | Promessa + número ("5 canais de aquisição sem gastar 1 real") | Título 90–110 px, 2–3 linhas; imagem do Flow ao fundo com véu escuro; seta "deslize" |
| 2 | Problema / por que importa | 1 frase grande + 1 de apoio |
| 3–7 | 1 ideia por slide: número grande, título, 2 linhas de explicação, ícone ou print | Grid de 8 px, margem de 96 px, numeração no canto |
| 8 | Resumo em checklist | Fundo de cor de destaque |
| 9 CTA | "Salve e comente [PALAVRA]" + @ | Botão desenhado |

Identidade padrão (troque pela do usuário): fundo `#06060a`, texto `#f4f4f0`, destaque lime `#b6ff3c`, Inter Black nos títulos e JetBrains Mono nos números e rótulos. Contraste mínimo de 4,5:1. Exporte em PNG.

Como produzir: monte em HTML/CSS (1 arquivo, 1 `<section>` por slide, 1080×1350) e exporte cada slide com Playwright (`page.screenshot` por elemento). Assim o modelo fica reutilizável e editável por variável.

## 4. Zona segura (medida no 9:16, 1080×1920)

- **Topo:** nada importante acima de y ≈ 290 (barra do Shorts e do Reels).
- **Base:** nada abaixo de y ≈ 1240 (legenda, nome e música).
- **Direita:** texto até x ≈ 790 abaixo de y 800 (trilho de botões do TikTok); até ≈ 880 acima disso.
- **Esquerda:** começar em x ≥ 130.
- Capa do Reel: título no terço do meio (o grid do perfil corta para 3:4).

## 5. Legenda e CTA

```
[Linha 1 = gancho reescrito, até 125 caracteres]

[2–4 linhas de valor: o ponto principal em texto]

Comenta [PALAVRA] que eu te mando [o quê] 👇
[3–5 hashtags do nicho, não genéricas]
```

A **DM automática** (ManyChat ou similar) responde a PALAVRA com o link UTM: `utm_source=instagram&utm_medium=dm&utm_campaign=<molde-mes>&utm_content=<codigo>`.

## 6. Imagens do Google Flow (0 crédito para imagem)

Use imagem gerada para capa de carrossel, fundo de Reel e b-roll. Fluxo:
1. Escreva o prompt (para prompts entregues ao usuário, use a skill `prompt-creator`).
2. Gere no Flow (MCP `mcp__flow__*` se estiver funcionando; senão, o usuário gera no navegador, ou use a aba aberta do Gemini).
3. Baixe só com autorização e salve em `assets/img/`.

Molde de prompt de imagem (inglês funciona melhor):
```
[subject], [setting], [composition: vertical 9:16 | 4:5, subject in lower third, empty dark negative space on top for headline],
[lighting: low-key, single rim light, lime green #b6ff3c accent glow], [style: photorealistic 3D render | editorial photo],
no text, no logos, no watermark, high detail
```
Exemplos de assunto: "isometric dark keyboard keys with neon lime edges", "laptop on desk showing rising revenue chart, cinematic", "hand holding phone with notification 'new subscriber'".

Nunca gere rostos de pessoas reais nem marcas de terceiros.
