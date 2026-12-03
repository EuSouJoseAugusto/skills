# Revisão criteriosa final (obrigatória)

Rode **sempre** que terminar o site e de novo depois de cada correção. Só diga "pronto" com a lista fechada. O que reprovar, corrija antes de entregar; o que não der para corrigir sem custo ou aprovação, diga ao usuário com clareza.

## 1. Vídeos (medido)
```bash
node <skill>/scripts/revisar-video.mjs qualidade <mestre> public/video/<cada>.mp4   # VMAF >= 95, resolução original
node <skill>/scripts/revisar-video.mjs emenda public/video/abertura.mp4 public/img/<poster>.webp
node <skill>/scripts/revisar-video.mjs emenda public/video/abertura.mp4 public/video/scroll.mp4   # SSIM >= 0,95
node <skill>/scripts/revisar-video.mjs emenda public/video/scroll.mp4 public/img/<foto-da-seção-de-chegada>.webp
node <skill>/scripts/revisar-video.mjs ritmo public/video/scroll.mp4 --saida src/ritmo.json
```
Faça para as duas versões (desktop e celular). O mestre é o original do gerador ou o intermediário sem perdas (`-qp 0`).

## 2. Vídeos (olhado)
- Folha de quadros de cada vídeo: deformação, objeto que surge ou some, luz que salta, texto fantasma.
- **Um mundo só:** compare lado a lado desktop, celular e fotos das seções. Mesmo objeto, mesma arquitetura, mesma luz.

## 2b. Continuidade de cada cena de rolagem (obrigatória, antes de entregar)
O verificador não vê emenda, objeto que surge do nada nem corte. Rode, **para o vídeo de desktop e para o de celular**, a medida e olhe a tira:
```bash
node <skill>/scripts/continuidade-video.mjs public/video/scroll.mp4 --saida ./revisao --nome cena1-d      # ffmpeg: cortes, picos e saltos de luz + tira de 16 quadros
node <skill>/scripts/continuidade-video.mjs public/video/scroll-m.mp4 --saida ./revisao --nome cena1-m
```
- **Corte brusco (score ≥ 0,20):** reprova. Um vídeo de rolagem é **um plano só**; regere ou reencaixe o trecho.
- **Pico local ou salto de luz:** não reprova sozinho. Abra a tira no quadro indicado: é o objeto girando de propósito ou algo **surgindo do nada** (janela, porta, objeto novo, câmera entrando num lugar que não existia)? Surgindo do nada reprova.
- **Tira lado a lado, desktop e celular:** mesmo objeto, mesma arquitetura, mesma luz do primeiro ao último quadro e entre os dois arquivos.
- **Ritmo do site depois da abertura:** cada seção tem um gesto (cena, revelação, lista com imagem, trecho fixo) ou é só texto, informação e formulário? Seção só de texto vira correção. Pergunta final: **é um site ou uma experiência?**
- Para ver o que o visitante vê (com texto e componentes por cima), rode `juiz.mjs` e abra `tiras/d-cenaN.jpg` e `tiras/m-cenaN.jpg`. O juiz (opcional, [juiz.md](juiz.md)) usa as mesmas tiras e dá nota de Coerência da experiência; esta etapa do builder **não é opcional** e vale mesmo sem juiz.

## 3. No navegador, desktop e celular, com a sessão limpa
- Abertura inteira: carga → transição → hero sem pulo; revisita; "Pular abertura"; recarregar no meio da página (volta ao topo ou à âncora).
- Scroll em **pelo menos 5 pontos** da cena e um passe contínuo: sem trava, sem salto, mesmo ritmo; cada capítulo legível sobre o quadro que está atrás; nada tapado pelo menu.
- Cada seção, cada interação (menu, tour, configurador, formulário) e o console sem erro.
- **Movimento reduzido:** nenhuma área vazia onde havia cena presa (coluna ou tela em branco reprova); olhe a captura de página inteira do verificador.
- **Fluidez:** role a cena presa com o gravador de desempenho ou meça os quadros por segundo; máscara animada em tela cheia e sombra gigante derrubam para 1 a 8 fps sem aviso.
- Texto que muda com a rolagem em sincronia com a imagem; no celular, a imagem certa (confira `srcset` em canvas).
- Captura atrasada pode mostrar a camada anterior: confirme o estado por script antes de concluir que há defeito (ou que não há).

## 4. Portões
Verificador com 0 FAIL, cada WARN justificado, capturas de página inteira olhadas. Lighthouse uma vez, na entrega.

## 5. Relatório
Tabela do que foi medido (com os números), defeitos achados e corrigidos, o que **não** foi testado e o que ficou pendente.
