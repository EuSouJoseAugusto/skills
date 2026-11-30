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
