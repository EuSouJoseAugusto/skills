# 10 · Abertura (carga real + transição)

## Quando usar
Em **todo** site da skill (roteiro obrigatório em [abertura.md](../../../references/abertura.md)): atos 1 e 2, a barra de carregamento e o vídeo de transição surreal que termina no quadro do hero.

## Como funciona
- Um script de uma linha no `<head>` põe `html.abrindo`. Sem JS, a abertura não aparece.
- A barra mede **bytes reais** (`fetch` + `ReadableStream`) do vídeo de abertura, dos `recursos` passados e das fontes. Teto de `maximo` ms (2,5 s); mínimo de `minimo` ms para não piscar.
- Depois toca o vídeo (blob já baixado, sem travar). Ao terminar, ou com "Pular", ou se o autoplay falhar: fade, `html.aberto`, `data-estado-abertura="pronta"` e evento `abertura:fim`.
- Revisita na mesma sessão e `prefers-reduced-motion`: sem vídeo.
- O `main` fica `inert` enquanto abre; "Pular abertura" recebe o foco.

## Uso
```js
import { iniciarAbertura } from './modulo.js';
const { pronto, blobs } = iniciarAbertura({ recursos: ['video/scroll.mp4'], minimo: 700, maximo: 2500 });
pronto.then(() => { /* entra o título do hero; crie aqui o ScrollTrigger */ });
blobs.then(m => { video.src = m.get('video/scroll.mp4'); }); // o vídeo do scroll já baixado vira blob (servidor sem Range funciona)
```

## Parâmetros
- Escala do número: `data-max="2840" data-sufixo=" m"` no `.abertura-num` (altitude, ano, graus...) troca o 0–100%: a carga vira gesto da marca.
- Cores: `--ab-fundo`, `--ab-texto`, `--ab-acento`. **Mude também a forma** (número, linha, logo que preenche): a carga faz parte da identidade.
- `data-src` (desktop) e `data-src-movel` (celular, até 700 px) no `<video>`. Sem `poster`: o vídeo só aparece tocando, e um pôster único mostraria o quadro do desktop no celular.

## Armadilhas
- O estado vai em `data-estado-abertura` no `<html>`, **não** em `data-abertura` (esse marca a camada; o mesmo nome faria o seletor achar o `<html>`).
- Vídeo pesado trava a barra no teto: mantenha ≤ 1,5 MB no desktop.
- Não ponha o título do hero dentro da abertura: o `h1` fica no `main`, visível quando a abertura sai.

## Exemplo
`exemplo/`: 3 s do vídeo do projeto BRASA (gerado por IA para o usuário) terminando no quadro do hero. Porta 3110.
