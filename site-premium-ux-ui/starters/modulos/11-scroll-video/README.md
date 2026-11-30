# 11 · Vídeo ligado à rolagem (ritmo constante)

## Quando usar
Cena principal do scroll imersivo ([abertura.md](../../../references/abertura.md), ato 4): objeto que se separa, viagem de câmera.

## Como funciona
- Palco preso (`sticky`); a rolagem conduz `video.currentTime`. O vídeo é carregado como blob (funciona em servidor sem `Range`).
- **Ritmo constante:** vídeo de IA acelera e freia. Gere a tabela e passe em `lut` e `lutMovel`:
```bash
node <skill>/scripts/revisar-video.mjs ritmo public/video/scroll.mp4 --saida src/ritmo.json
```
- Capítulos com `data-de` e `data-ate` (0 a 1 do progresso), todos com o mesmo tratamento de texto.

## Uso (depois da abertura)
```js
const { pronto, blobs } = iniciarAbertura({ recursos: [srcDoAparelho] }); // o mesmo caminho do data-src ou data-src-movel
pronto.then(async () => iniciarScrollVideo({ gsap, ScrollTrigger, lut, lutMovel, blobs: await blobs }));
```

## Parâmetros
`--sv-telas` (duração da cena em telas), `--sv-texto`, `--sv-sombra` (três números RGB).

## Armadilhas
- Codifique com `-g 4 -bf 0`, na resolução original, com VMAF ≥ 95 ([video-ia-scroll.md](../../../references/video-ia-scroll.md) §6).
- Pôster tirado do vídeo final; a foto da seção seguinte é o último quadro do vídeo.
- O verificador não mede contraste sobre vídeo: olhe cada capítulo, no desktop e no celular.

## Exemplo
`exemplo/`: vídeo do projeto BRASA (gerado por IA para o usuário). Porta 3111.
