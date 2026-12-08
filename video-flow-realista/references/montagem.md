# Montagem em HyperFrames: trechos prontos

Base: projeto 1080×1920, 30 fps, um `index.html` com timeline GSAP pausada registrada em `window.__timelines["main"]`. Siga o contrato da skill `hyperframes`. Os trechos abaixo saíram do vídeo Outlier v3, aprovado pelo usuário.

## Áreas seguras (TikTok/Reels)

- Topo: nada importante acima de **220 px** (barra de busca e abas).
- Rodapé: nada acima de **380 px** do fim (legenda do post, botões). Lateral direita: evite x > **900** entre y 900–1600 (curtir, comentar).
- Texto-chave dentro de 80% (title-safe). Use `data-layout-allow-safe-zone` só para elementos decorativos.

## Foto realista de fundo + Ken Burns + véu

```html
<div class="photo" id="c1-photo"><img id="c1-img" src="assets/img/cena1.jpg" alt=""><div id="c1-tint"></div></div>
```
```css
.photo { position:absolute; inset:0; overflow:hidden; }
.photo img { width:100%; height:100%; object-fit:cover; }
#c1-tint { position:absolute; inset:0; background:linear-gradient(180deg, rgba(61,123,255,.92), rgba(61,123,255,.80) 55%, rgba(11,21,51,.55)); }
```
```js
tl.fromTo("#c1-img", { scale: 1.12 }, { scale: 1.0, duration: 3.1, ease: "none" }, 0);
```
- O véu da cor da marca deixa o texto legível. Para cenas de "dor", use um véu escuro (`rgba(7,10,20,.6)`).
- Recorte as imagens do Flow (1536×2752) para 1080×1920: `ffmpeg -i in.png -vf "scale=1080:-1,crop=1080:1920" -q:v 3 out.jpg`.

## Clipe realista (Flow) como fundo

```html
<video id="c3-vid" class="clip" src="assets/vid/cena3.mp4" muted playsinline data-start="6.0" data-duration="5.0" data-track-index="3"></video>
```
- Sempre `muted`: o som vem da voz e dos SFX. Não dê `play()` nem seek. Para cortar o início do clipe, apare com ffmpeg antes.
- Para cor, grão ou vinheta use `npx hyperframes media-treatment`, não filtros CSS.

## Celular real com UI e logo sobrepostos

Gere no Flow uma mão segurando um celular com **tela lisa azul**. Meça o retângulo da tela na imagem 1080×1920 e sobreponha:
```html
<div id="c8-photo" class="photo"><div id="c8-zoom">
  <img src="assets/img/celular.jpg" alt="">
  <div id="pscreen"><div id="p-icon"><!-- SVG do logo real --></div><div id="p-word">MARCA</div></div>
</div></div>
```
```css
#c8-zoom { position:absolute; inset:0; }
#pscreen { position:absolute; left:347px; top:542px; width:400px; height:882px; border-radius:46px; overflow:hidden;
           background:linear-gradient(180deg,#5B8FFF,#3D7BFF 50%,#E9EEFF); }
```
```js
tl.fromTo("#c8-photo", { opacity: 0 }, { opacity: 1, duration: 0.35 }, 26.0);
tl.fromTo("#c8-zoom", { scale: 1.1 }, { scale: 1.0, duration: 4.0, ease: "power2.out", transformOrigin: "50% 50%" }, 26.0);
```
Anime o **wrapper** (`#c8-zoom`) e não a imagem: assim a UI fica grudada na tela durante o zoom.

## Texto cinético: escala mista, chip e palavra fantasma

```html
<div id="c1-small">dos que começam academia,</div>
<div id="c1-big"><span class="w">70%</span> <span class="w">desistem</span></div>
<div id="c2-b">É treinar<br><span class="w chip">no escuro.</span></div>
<div class="ghost" id="g1" aria-hidden="true">70%</div>
```
```css
.chip  { display:inline-block; background:var(--blue); color:#fff; padding:0 26px 8px; border-radius:26px; }
.ghost { position:absolute; left:-60px; white-space:nowrap; font-weight:900; letter-spacing:-.06em; line-height:1; pointer-events:none; }
#g1 { font-size:640px; color:rgba(255,255,255,.13); }
```
```js
tl.fromTo(A("#c2-b .w:not(.chip)"), { opacity: 0, filter: "blur(8px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.14, stagger: 0.08 }, 4.9);
tl.fromTo("#c2-b .chip", { scaleX: 0.2, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.45, ease: "expo.out" }, 5.1);
```
Fantasma com alfa abaixo de 0.1 dispara `text_not_painted` no check: suba para 0.12–0.15.

## Cursor clicando no CTA

```html
<svg id="cursor" viewBox="0 0 24 30"><path d="M2 2 L2 24 L8 18 L12 27 L16 25 L12 16 L20 16 Z" fill="#fff" stroke="#0B1533" stroke-width="1.6"/></svg>
<div id="ring"></div>
```
```css
#cursor { position:absolute; left:0; top:0; width:72px; height:88px; }
#ring   { position:absolute; left:0; top:0; width:160px; height:160px; border-radius:50%; border:5px solid var(--blue); }
```
```js
tl.fromTo("#cursor", { opacity: 0, x: 900, y: 1500 }, { opacity: 1, x: 560, y: 380, duration: 0.8, ease: "power3.out" }, 27.0);
tl.to("#cursor", { scale: 0.85, duration: 0.07, transformOrigin: "10% 5%" }, 27.86);
tl.to("#cursor", { scale: 1, duration: 0.15 }, 27.93);
tl.to("#btn", { scale: 0.94, duration: 0.07 }, 27.86);
tl.to("#btn", { scale: 1, backgroundColor: "#3D7BFF", duration: 0.3, ease: "back.out(2.4)" }, 27.93);
tl.fromTo("#ring", { opacity: 0.9, x: 482, y: 308, scale: 0.2 },
  { opacity: 0, scale: 1.6, duration: 0.6, ease: "power2.out", immediateRender: false }, 27.9);
tl.to("#cursor", { x: 700, y: 560, opacity: 0, duration: 0.6, ease: "power2.in" }, 28.8);
```
Ponha a ponta do cursor na **borda direita do texto** do botão, não no meio, para não cobrir a palavra-chave.

## Legendas sincronizadas com a voz

1. `npx hyperframes transcribe assets/voz.mp3 --model small --language pt --json` gera `assets/transcript.json`.
2. Agrupe 2–4 palavras e quebre em fim de frase ou em pausas ≥ 150 ms.
3. Um host de legendas (`data-track-kind="captions"`) com um grupo `.clip` por trecho. A palavra ativa troca de cor (cor da marca) no `start` dela.
4. Posição: y ≈ 1250–1450 (acima da área do rodapé), fonte 64–76 px, peso 800, contorno/sombra para ler sobre foto.
5. Não duplique: se a cena já tem o texto grande na tela, esconda a legenda nesse trecho.

Detalhes: `~/.claude/skills/hyperframes/references/captions.md`.

## Voz e SFX

```html
<audio id="voz" class="clip" src="assets/voz.mp3" data-start="0" data-duration="28.4" data-track-index="10" data-volume="1"></audio>
<audio id="sfx0" class="clip" src="assets/sfx/whoosh.mp3" data-start="2.68" data-duration="0.57" data-track-index="20" data-volume="0.5"></audio>
```
- SFX prontos e sem atribuição: `~/.claude/skills/media-use/audio/assets/sfx/` (copie os usados para `assets/sfx/`).
- Todo `<audio>` com `id` + `data-duration` igual à duração real (`ffprobe`), senão estica até o fim.
- Comece o SFX **antes** da ação, descontando o pico: whoosh ≈ 0,156 s · pop ≈ 0,096 s · click ≈ 0,026 s · impact-bass-2 ≈ 0,36 s.
- Volumes: whoosh 0.35–0.5 · pop 0.35–0.5 · click 0.6–0.8 · impact 0.55–0.6 · chime/sparkle 0.35–0.4. Com voz, baixe todos ~20%.
- Mapa de uso:
  - troca de cena = whoosh
  - palavra ou chip entrando = pop
  - clique = click
  - revelação ou número grande = impact-bass
  - sucesso = chime ou ping
  - erro ou dor = error, baixo

## Fechamento

- Logo → foto do celular com UI → botão CTA → cursor clica → segura 1,5 s no quadro final.
- Último quadro limpo e legível: vira thumbnail.
