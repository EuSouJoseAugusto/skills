# 08 · Tour com pontos clicáveis

## Quando usar
Visita guiada por uma cena: produto com as partes explicadas, ambiente sala por sala (galeria, imóvel, loja), planta com detalhe de cada cômodo. Visto nos sites imersivos de 2026-11 (galeria de interiores com botões sobre cada ambiente; apartamento com cartão de detalhe). A cena pode ser imagem ou **vídeo em loop** gerado por IA ([video-ia-scroll.md](../../../references/video-ia-scroll.md)).

## Como funciona
- Cada ponto é um `<button>` de 44 px com `aria-expanded` e `aria-controls`, posicionado por `style="--x: 62%; --y: 8%"` (porcentagem da cena).
- Um cartão aberto por vez; ele abre do lado com mais espaço. `Esc` ou clique fora fecha.
- Setas, `←` `→` e arraste horizontal trocam de cena com fade; as cenas escondidas ficam `inert` (sem foco). Vídeo da cena que sai pausa; o da que entra toca.
- Sem GSAP. CSS ~3 KB, JS ~1,7 KB minificados.

## Parâmetros
- Cores: `--tour-acento`, `--tour-fundo-cartao`, `--tour-texto`.
- Proporção: `.tour { aspect-ratio: 16/9 }` (4/5 no celular). Se a mídia tiver outra proporção, ajuste os dois para os pontos não saírem do lugar (`object-fit: cover` corta as bordas).
- `data-nome` em cada cena vira o rótulo da navegação.

## Armadilhas
- **Ponto fora do lugar no celular:** com `object-fit: cover` e proporção diferente, a imagem é cortada nas laterais. Ou mantenha a mesma proporção, ou use uma imagem 4:5 própria com outros `--x/--y` (duplique a cena com `hidden` por media query).
- O nome do ponto vai em `aria-label` (o círculo não tem texto). Não use `font-size: 0`: o verificador conta como texto pequeno.
- Poucos pontos por cena (3 a 6). Mais que isso vira poluição.
- Movimento reduzido: sem pulso e sem fade.

## Exemplo
`exemplo/`: duas cenas (camadas do hambúrguer e combo) com 6 e 3 pontos. Imagens do projeto BRASA (geradas por IA para o usuário).
