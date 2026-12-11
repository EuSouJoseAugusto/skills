# Medir contra a referência (antes de entregar)

Quando o vídeo imita o estilo de uma referência (anúncio, vídeo do usuário), **meça os dois** com `npx hyperframes measure` em vez de comparar a olho. Foi assim que se achou, no fluxo × finqube, o que o olho não via: o original nunca fica parado.

## Comandos (ambos os vídeos, um por vez)

```
npx hyperframes measure probe  video.mp4   # tamanho, fps, duração, áudio
npx hyperframes measure cuts   video.mp4   # cortes bruscos e planos entre eles
npx hyperframes measure events video.mp4   # cortes, mudanças sutis, pausas (hold)
npx hyperframes measure look   video.mp4   # brilho, contraste, saturação, calor
```

Saída em JSON (`> arq.json`). Em notebook fraco (8 GB) cada comando leva 1–3 min por vídeo: rode em segundo plano, em sequência, e copie os vídeos para uma pasta de trabalho (nomes sem espaço). Python que lê os JSON: `python -I` e `PYTHONIOENCODING=utf-8`.

## O que comparar e o que significa

| Medida | Onde | Leitura |
|---|---|---|
| Cortes por segundo | `cuts` | Ritmo. Meta: igual ou maior que a referência |
| Força dos cortes (`change`) | `cuts` | > 100 = virada seca (claro↔escuro, flash); 10–40 = transição suave. Referência com muitos > 100 pede viradas secas |
| Pausas (`holds.count`, `median_s`, `longest_s`) | `events` | Tela parada. Referência viva: ≤ 2 pausas. Mais de ~8 pausas de ≥ 0,5 s = vídeo "duro" |
| Mudanças sutis (`counts.change`) | `events` | Movimento contínuo (texto flutuando, fundo andando). Referência viva tem dezenas |
| Brilho (`luma`), contraste, calor (`warmth`) | `look` | Contraste baixo = lavado; calor alto = amarelado. Ajuste cor e fundos |

Meça a referência e o seu vídeo, tabele lado a lado e corrija o que destoa. Meça de novo depois do ajuste: **só diga que melhorou se o número mudou**.

## O que já se aprendeu (fluxo × finqube)

- Zoom lento de 3–5% nas cenas inteiras **não mexe a medição** (pausas foram de 19 para 21) e pesa no render. Não use sozinho.
- Movimento que a medição percebe é forte: textos e cards flutuando continuamente (±20–40 px, 2–3 s, `sine.inOut`), manchas de fundo cruzando a tela em 8–10 s, elementos entrando em sequência sem vazio entre eles.
- Fundo escuro mais profundo mexe pouco no contraste médio (+1). Para subir contraste, mude cores de fundo e títulos inteiros (claro mais claro, escuro mais escuro, acento mais frio), não só um tom.
- Lima amarelado (`#B8F25B`) deixa o calor alto (≈ 11 contra 3 da referência verde-fria): teste um verde mais frio.
- Alguns cortes secos (virada claro↔escuro em 1–2 quadros) elevam a força dos cortes; só suaves não bastam.

## Render em notebook fraco

- `Page.captureScreenshot timed out`: rode `npx hyperframes render -w 2 --protocol-timeout 900000 -o saida.mp4`, em segundo plano. Evite animar `scale` em containers de cena inteira (pesa muito).
- Mantenha apenas um `index.html` raiz por pasta: um backup `index.v1.html` ao lado dispara `multiple_root_compositions`. Guarde backups fora da pasta.
- Meça depois de normalizar (`loudnorm`) e comprimir o vídeo para ≤ 30 MB se for enviar.
