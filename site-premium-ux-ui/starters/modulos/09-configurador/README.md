# 09 · Configurador / provador

## Quando usar
A pessoa escolhe opções e vê o resultado na hora: provador de roupa (modelo × peça), cor e acabamento de produto, montagem de pedido. Visto nos sites imersivos de 2026-11 (provador com modelos gerados por IA e peças ao lado). Não usa 3D: **uma imagem pré-gerada por opção** (ou por combinação), trocada com fade.

## Como funciona
- Opções são `input[type=radio]` reais dentro de `fieldset` + `legend`: funciona no teclado e no leitor de tela sem código extra. A pílula é o `span` ao lado do input; o input fica invisível **por cima** dela (não use `display: none`, que tira do teclado).
- `data-preco` em cada opção: o total é a soma das marcadas, formatado em reais (`Intl.NumberFormat`).
- A imagem vem do input marcado no fieldset com `data-muda-imagem` (`data-imagem` e `data-alt`). Para combinações (modelo × cor), use no `.config` um mapa `data-imagens='{"classico|preto": "img/a.webp"}'` com a chave formada pelos valores dos fieldsets `data-muda-imagem`, unidos por `|`.
- Duas camadas de imagem com fade; a nova só aparece depois do `decode()` (sem piscar). As outras imagens são pré-carregadas quando o navegador fica livre.
- Sem GSAP. No celular a imagem fica fixa no topo enquanto a pessoa escolhe.

## Gerar as imagens
Mesma câmera, luz, fundo e enquadramento em todas, senão a troca parece outra foto e não a mesma peça mudando. Gere a primeira, aprove e use-a como referência das outras ([video-ia-scroll.md](../../../references/video-ia-scroll.md) §2). Combinações crescem rápido (3 modelos × 4 cores = 12 imagens): só ponha no mapa o que muda a imagem; o resto muda só preço e resumo.

## Parâmetros
- Cores: `--cfg-fundo`, `--cfg-superficie`, `--cfg-texto`, `--cfg-suave`, `--cfg-acento`.
- `iniciarConfigurador(document, { moeda: 'BRL', local: 'pt-BR' })`.
- Proporção do palco: `.config-palco { aspect-ratio: 4/3 }`.

## Armadilhas
- Imagens de proporções diferentes: o palco usa `object-fit: cover`; gere todas na mesma proporção.
- O total é só exibição: preço que vale é o do servidor ou do pedido (WhatsApp, checkout).
- `aria-live` no total e no resumo anuncia a mudança; não anuncie também a imagem.

## Exemplo
`exemplo/`: 3 burgers (troca a imagem) + acompanhamento e bebida (só preço). Imagens do projeto BRASA (geradas por IA para o usuário).
