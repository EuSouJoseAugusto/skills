# Vídeo de IA ligado à rolagem (caminho padrão dos sites imersivos)

Em 13 sites imersivos analisados (2026-11), 12 usam vídeo ou imagem de IA e 8 ligam o vídeo à rolagem. Só 1 usa 3D em tempo real. Este arquivo é a receita completa, testada no BRASA (2026-11, hambúrguer que se separa em camadas).

## 1. Três formatos
| Formato | Exemplo | Peças |
|---|---|---|
| **Objeto que se separa ou se transforma** | hambúrguer em camadas; metal líquido que vira volante, motor e carro | 1 clipe (quadro inicial → final), ≤ 8 s |
| **Viagem de câmera por cenas encadeadas** | fachada → porta → cozinha → prato; nuvens → torre → capítulos | 3 a 6 clipes; o **último quadro de um é o primeiro do seguinte** |
| **Capítulos em tela cheia** | Residências / Relojoaria / Iates / Aviação | 1 clipe por capítulo, com transição entre eles |

Interações à parte (tour com pontos clicáveis, provador): módulos `08-tour-pontos` e `09-configurador`.

## 2. Roteiro em quadros-chave (antes de qualquer vídeo)
1. Escreva o roteiro: uma linha por quadro-chave (o que se vê, enquadramento, fundo, posição em % da rolagem) e marque as **áreas livres** para os textos de cada formato (desktop e celular).
2. Gere os quadros-chave como **imagem** primeiro (Nano Banana no Flow custa 0 crédito; pergunte ao usuário outra plataforma se preferir). Aprove os quadros com o usuário **antes** do vídeo: corrigir imagem é barato, corrigir vídeo não.
3. Consistência: mesmo objeto, mesma lente, mesmo fundo em todos os quadros. Use o quadro aprovado como referência do seguinte. Se a referência fizer o gerador **copiar** demais (variações iguais ao original), gere sem referência e descreva o objeto por texto.
3b. **Versão 9:16 a partir da 16:9 aprovada:** gere cada quadro vertical com o quadro 16:9 aprovado em `reference_images` e "same building, same design, vertical reframing". Gerados à parte, o objeto muda de desenho entre desktop e celular (teste Alto Neblina, 2026-11-30: torre no desktop, casa térrea no celular).
3c. **Tempo morto:** o vídeo de IA costuma terminar com 1–3 s quase parado. Corte só em vídeo que **não** encadeia com outro; nos encadeados, veja §6b.
4. Fundo liso e escuro (ex.: `#020202`) e câmera estável: comprime muito melhor e o site usa a mesma cor, então a borda do vídeo some.
5. Prompts em inglês, escritos com a skill `prompt-creator`.

## 3. Vídeo de cada transição
- **Quadro inicial + quadro final** (modo "frames to video"). Duração: Omni 1.2 Flash, de 3 a 15 s à escolha (padrão do Flow desde 2026-11-21); Veo 3.1, 8 s fixos. Use 6–8 s para a abertura e 8–10 s para o scroll (até 10 s o preço por segundo é o menor).
- **Custo:** informe antes de cada geração e espere o "sim". Tabela do Flow em 2026-11: **Omni 1.2 Flash 720p = 3 créditos/s até 10 s** (6 s = 18; 8 s = 24; 10 s = 30), depois 6/s; 360p = um terço (rascunho); Veo 3.1 Lite = 10; Veo 3.1 Fast (20) e Quality (100) saem em 5/12. Imagem (Nano Banana) = 0. Confira com `flow_status`, que traz a tabela atual. Uma geração por aprovação; não refaça sem pedir.
- No prompt: "the object stays fully inside the frame with generous margin at all times", "locked camera" (ou o movimento exato), "no text, no logo", "no new objects appear", "background stays pure #020202". Peça movimento **contínuo e uniforme**: o scroll controla o tempo, e pausas viram trechos mortos de rolagem.
- Gere sempre desktop (16:9) e celular (9:16), o celular a partir do quadro 16:9 aprovado (§2, item 3b). **Recortar o 16:9 é exceção**, só sem orçamento para o segundo vídeo: recorte com folga, teste no celular, avise o usuário e registre em `design/DECISOES.md` ([video-fundo.md](video-fundo.md) §1).

## 4. Revisão quadro a quadro (obrigatória)
```bash
# folha 6x2 com 12 quadros espalhados pelo clipe (uma imagem para olhar)
ffmpeg -v error -i clipe.mp4 -vf "fps=12/8,scale=320:-1,tile=6x2" -frames:v 1 folha.jpg
```
Defeitos típicos e o que fazer:
| Defeito | Correção sem gerar de novo | Se não der |
|---|---|---|
| Parte do objeto sai do quadro (ex.: o pão subiu para fora entre 3 e 6 s) | máscara que esfuma as bordas (`mask-image: linear-gradient(transparent, #000 14%, #000 86%, transparent)`) | gerar com "generous margin" |
| Fundo muda de cor ou tem vinheta | amostre a cor (`ffmpeg ... -vf crop=4:4:0:0 -frames:v 1 -f rawvideo -pix_fmt rgb24 -`) e use no site | corrigir com `colorlevels`/`eq` |
| Número errado de peças, ingrediente que se transforma | cortar o trecho (`-ss`/`-to`) | gerar de novo com o quadro corrigido |
| Pausa no começo ou no fim | cortar | — |
| Texto, logo ou objeto novo | — | gerar de novo |

Não diga que o vídeo está bom sem olhar a folha. Compare com o anterior antes de trocar (uma 2ª geração pode sair pior: mantenha a melhor).

## 5. Emendar cenas encadeadas
```bash
# mesma resolução e fps em todos; corte seco quando o último quadro = primeiro do seguinte
printf "file 'c1.mp4'\nfile 'c2.mp4'\nfile 'c3.mp4'\n" > lista.txt
ffmpeg -f concat -safe 0 -i lista.txt -c copy viagem.mp4
# se a emenda pular, cruze 0,3 s
ffmpeg -i c1.mp4 -i c2.mp4 -filter_complex "xfade=transition=fade:duration=0.3:offset=7.7" c12.mp4
```
Viagem longa (30–40 s) **não** vai num arquivo só: um arquivo por capítulo, cada um ≤ 2 MB (seção 7).

## 6. Codificar para scrub
Para o navegador pular para qualquer instante (ir e voltar), **todo quadro tem de estar perto de um keyframe**:
```bash
# desktop: resolução nativa do gerador, sem áudio (crf inicial; ajuste pelo VMAF, item 3 abaixo)
ffmpeg -i viagem.mp4 -an -c:v libx264 -preset veryslow -crf 26 -g 4 -bf 0 -pix_fmt yuv420p -movflags +faststart burger-desktop.mp4
# celular: o clipe 9:16 próprio, também na resolução nativa
ffmpeg -i viagem-9x16.mp4 -an -c:v libx264 -preset veryslow -crf 26 -g 4 -bf 0 -pix_fmt yuv420p -movflags +faststart burger-mobile.mp4
# só na exceção sem segundo clipe (registrada em DECISOES.md): recorte do 16:9, sem reduzir a altura
# ffmpeg -i viagem.mp4 -an -vf "crop=ih*9/16:ih" -c:v libx264 -preset veryslow -crf 26 -g 4 -bf 0 -pix_fmt yuv420p -movflags +faststart burger-mobile.mp4
# pôster (primeiro quadro)
ffmpeg -i burger-desktop.mp4 -frames:v 1 -q:v 3 poster.jpg
```
**Tamanho: reduza sem mexer na qualidade.** A qualidade é o portão, o peso é a meta. Nunca o contrário.
1. **Resolução original, sempre:** não reduza largura nem altura do que a IA gerou.
2. Parta do original (ou de um mestre sem perdas, `-qp 0`), nunca de um arquivo já comprimido.
3. `-preset veryslow`, comece em `-crf 28` e desça de 2 em 2 até passar em `node <skill>/scripts/revisar-video.mjs qualidade <mestre> <final>` (**VMAF ≥ 95**).
4. Para pesar menos sem perder qualidade: preset mais lento, `-an`, cortar só o trecho final parado (se o vídeo não encadeia), um arquivo por capítulo, carregar o capítulo seguinte depois. **Proibido:** subir o `crf` até reprovar, baixar a resolução ou a nota para caber na meta.
5. Referência com VMAF ≥ 95: 1,3 a 2 MB por trecho de 5 a 7 s em 720p (névoa e rocha pesam mais que fundo liso). Se passar disso, informe o peso ao usuário; não degrade. Não aumente `-g`.

## 6b. Homogêneo, linear e encaixado (obrigatório)
Todos os vídeos do site formam **um plano só**: nenhuma passagem pode ser percebida.
- **Mesmo objeto e mesmo mundo** em todos os quadros, vídeos, fotos de seção e nas duas versões (16:9 e 9:16): arquitetura, materiais, luz, hora do dia, lente e cor. Objeto que muda de desenho reprova.
- **Encadeamento:** último quadro de um = primeiro do seguinte = imagem de capa (pôster) = foto da seção onde a câmera chega. Extraia pôster e foto **do vídeo final codificado**, não do quadro-chave. Portão: `revisar-video.mjs emenda` com **SSIM ≥ 0,95** em cada emenda.
- **Nunca corte o fim de um vídeo que encadeia:** o encontro com o próximo quadro costuma estar nos últimos 0,2 s (teste Alto Neblina: cortar a abertura derrubou a emenda de 0,97 para 0,73). Para encurtar, **acelere por igual** (`setpts`) e, se faltar encaixe, funda os últimos 0,6 s no 1º quadro do seguinte (`xfade`).
- **Linear:** vídeo de IA acelera e freia. No vídeo ligado à rolagem, rode `revisar-video.mjs ritmo scroll.mp4 --saida src/ritmo.json` e use a tabela, `video.currentTime = duração * interpolar(lut, progresso)`, em vez de tween direto no `currentTime`. No vídeo que roda sozinho, movimento aos trancos pede nova geração.
- **Ultrarrealista:** revisão quadro a quadro (§4) em todo vídeo, inclusive no meio dos movimentos; deformação, objeto que surge ou luz que salta reprova.
- **Texto sobre a cena:** confira cada capítulo em cada trecho, desktop e celular. A cena muda atrás do texto: use o mesmo tratamento em todos os capítulos (mesma cor e a mesma sombra suave atrás). O verificador não mede contraste sobre vídeo.

## 7. Código
```html
<section class="hero"><div class="hero__palco">            <!-- .hero { height: 420vh } .hero__palco { position: sticky; top: 0; height: 100svh } -->
  <video class="hero__video" muted playsinline preload="auto" poster="poster.jpg" aria-hidden="true"></video>
</div></section>
```
```js
const video = document.querySelector('.hero__video');
const reduzir = matchMedia('(prefers-reduced-motion: reduce)').matches;
const arquivo = matchMedia('(max-width: 700px)').matches ? 'burger-mobile.mp4' : 'burger-desktop.mp4';
// Carrega inteiro (blob): pular no tempo funciona em qualquer servidor, mesmo sem suporte a Range.
fetch(arquivo).then(r => r.blob()).then(b => { video.src = URL.createObjectURL(b); }).catch(() => { video.src = arquivo; });
video.addEventListener('loadedmetadata', () => {
  if (reduzir) { video.currentTime = video.duration - 0.3; return; }   // estado final, sem scrub
  gsap.registerPlugin(ScrollTrigger);
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom bottom', scrub: 0.6 } })
    .to(video, { currentTime: video.duration - 0.3, duration: 1 }, 0);  // textos e rótulos entram na mesma timeline, por fração (0 a 1)
}, { once: true });
```
- `scrub: 0.6` suaviza a busca de quadro; `scrub: true` dá tranco em máquina lenta.
- **Capítulos**: um `<video>` por capítulo; carregue o blob do capítulo seguinte quando o atual passar de 50% (`ScrollTrigger` `onUpdate`) e libere o anterior (`URL.revokeObjectURL`).
- Texto sobre o vídeo só nas áreas livres; o vídeo pode ir para um lado (ex.: `left: 66%`) e os textos para a coluna oposta.
- Título gigante atrás do objeto: título por cima do vídeo com `mix-blend-mode: lighten` **no título** (nunca no vídeo, ver efeitos caros em [scroll-avancado.md](scroll-avancado.md)).

### Alternativa: sequência de quadros em `<canvas>`
Mais precisa e sem depender do decodificador de vídeo, porém mais bytes. Use quando o scrub de vídeo engasgar (Safari antigo) ou para 60–120 quadros pequenos:
```bash
ffmpeg -i clipe.mp4 -vf "fps=15,scale=1280:-2" -c:v libwebp -quality 70 quadros/q%03d.webp
```
Pré-carregue todos (`new Image()` + `decode()`), desenhe com `drawImage` pelo índice `Math.round(progresso * (n - 1))` dentro de `requestAnimationFrame`. Base pronta: módulo `01-giro-3d-quadros`.

## 8. Gerar pelo Flow MCP (opção A, o agente faz)
- Login é do usuário. O Chrome do Flow expõe a sessão por uma porta de depuração (ex.: 9333): **feche-o ao terminar**.
- Antes de cada geração que gaste créditos: modelo, custo e saldo, e espere o "sim".
- Baixe por **título exato** e confira a imagem baixada: o baixador pode trazer arquivo de outro item do projeto ou sem extensão.
- **`flow_wait` sempre com `job_ids`** dos jobs desta rodada: sem eles a resposta traz todos os jobs antigos do projeto (milhares de tokens por chamada). O Flow gera um item por vez com pausa de 25–70 s: enfileire tudo numa chamada e escreva o site enquanto espera.
- Abra ou crie o projeto antes (`flow_new_project`, grátis): sem projeto aberto, `flow_status` avisa e nada gera.
- Guarde os originais (`assets/img/`, `assets/video-original.mp4`) e trabalhe em cópias otimizadas (`assets/opt/`).

## 9. Conferência antes de entregar
- [ ] Folha de quadros olhada; nenhum defeito sem correção ou sem aviso ao usuário.
- [ ] Scrub vai e volta sem travar (role para baixo e para cima no navegador embutido, desktop e 390 px).
- [ ] `currentTime` muda ao rolar (`document.querySelector('video').currentTime` no console).
- [ ] Pôster presente; movimento reduzido mostra o estado final; textos legíveis em todos os pontos.
- [ ] Pesos dentro das metas; nenhum blend ou filtro sobre o vídeo inteiro.
