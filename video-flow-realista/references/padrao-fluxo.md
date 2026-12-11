# Padrão fluxo: o nível-alvo de acabamento

`assets/exemplos/fluxo` (30 s, 11 transições, 0 créditos de Flow e de ElevenLabs, feito 100% em código) é o **nível que o dono da skill considera perfeito**. Todo vídeo desta skill deve chegar a esse acabamento: ritmo, densidade de movimento, brilho dos títulos, UI com cara de produto real e transições variadas, cada uma com som. Quando o vídeo tiver mundo físico (pessoas, objetos, lugares), some a isso o ultrarrealismo do `gota-v2` (fotos e clipes do Flow); o acabamento continua o do fluxo.

O estilo vem do estudo de um anúncio de app fintech: reproduza a **técnica e a linguagem visual**, nunca a marca, o logo, os textos ou as telas de terceiros. A marca do exemplo (fluxo) é fictícia.

## O que define o nível (confira antes de entregar)

| Item | Padrão fluxo |
|---|---|
| Ritmo | ≈ uma transição a cada 2,5–3 s (30 s → 10–11). Nunca mais de 1 s com tudo parado |
| Variedade | Pelo menos 7 famílias diferentes no filme (troca de palavra, whip, queda com quique, zoom através, virada 3D, clareia e desliza, empurra para cima, explosão de órbita, panorâmica de cards, punch, painel de vidro) |
| Fundo | Nunca chapado: camada clara e camada escura de degradê com 2–3 manchas (`radial-gradient` de 1500 px) derivando o filme inteiro; crossfade de 0,4–0,5 s nas viradas claro↔escuro |
| Título | Peso 800–900, tracking −0,04 a −0,05 em, destaque na cor de acento com brilho (`text-shadow: 0 0 36px` na cor + 2 px nítido). Palavras-chave entram deslizando com desfoque |
| UI | Cards e painéis que parecem produto: dados plausíveis em pt-BR (R$, nomes fictícios), números que contam, gráfico que se desenha, rosca que enche, selo que estoura |
| Profundidade | Cards com leve inclinação 3D e câmera que passa de um a outro, minicards ao fundo em paralaxe (60% da velocidade) |
| Ícones | Feitos em CSS/SVG com brilho, sombra e quique (ex.: ícone de planilha 3D); nunca emoji do sistema |
| Som | SFX em toda transição e em cada pop/clique, volumes 20–55%, takes alternados; sem narração e sem música quando não pedidas (avise e ofereça a trilha) |
| Texto | Fica na tela ≥ 0,5 s + 0,3 s por palavra (aviso `line_unread` do `check`) |
| Referência | Se imita um vídeo, `measure` dos dois (`medir-referencia.md`): pausas, cortes, contraste |
| Verificação | `check` com 0 erros, `snapshot` de ≥ 12 quadros (um por transição), render, `loudnorm` −14 LUFS |

## Peças prontas (tempos e eases do exemplo)

- **Troca de palavra no chip:** chip lime com `overflow:hidden`; a palavra sai `y:-124` e a próxima entra de `y:124`, 0,3 s `power3.inOut`; alças verticais nas bordas.
- **Whip de saída:** `x:-1300, scaleX:1.3, blur(18px)`, 0,3 s `power3.in`; o fundo escurece junto (0,45 s).
- **Queda com quique:** `y:-1400 → 0` em 0,36 s `power2.in`; amassa `scaleY .82 / scaleX 1.1` (0,07 s); sobe `y:-30` (0,14 s); `bounce.out` (0,18 s). Escalone 0,15 s entre ícones; sons `pop` a 0,35/0,28/0,35.
- **Zoom através:** o título maior vai a `scale:7, blur(20px), opacity:0` em 0,5 s `power3.in` enquanto o resto some em 0,4 s.
- **Virada 3D:** painel de `rotationX:70, y:500` a `0` em 0,65 s `power3.out`, `transformPerspective:1400, transformOrigin:"50% 100%"`.
- **Contadores e gráfico:** números 1,0 s `power3.out` com defasagem de 0,12 s; linha por `stroke-dashoffset` (1,1 s `power2.inOut`); a área sob a linha sobe a `.35` depois; rosca por `stroke-dashoffset`.
- **Clareia e desliza:** fundo escuro some (0,5 s), painel vai a `x:-470, scale:.86, rotationY:14` (0,6 s `power3.inOut`) e o texto entra à direita.
- **Empurra para cima:** `y:-1500, blur(16px)`, 0,4 s `power3.in`.
- **Órbita:** contêiner gira +50° em 3,2 s linear; cada nó gira −50° para ficar em pé (`transformOrigin` no centro do avatar); saída: `scale:2.6, blur, opacity:0` em 0,45 s.
- **Campo de cards com panorâmica:** cards em linha (1080 px de passo), `rotationY:-10, rotationX:6, transformPerspective:1600`; câmera: `field.x` 0,55 s `power3.inOut` com `blur(10px)` indo e voltando; minicards em outra camada a 60% do deslocamento; o título da vez troca a cada panorâmica.
- **Punch:** flash de 1 quadro (`opacity .9`, some em 0,18 s) e o título entra de `scale:1.6, blur(16px)` com `back.out(1.8)`; riser 1,6 s antes e impacto no corte.
- **Painel de vidro:** quadrado branco de 400 px nasce de `scale:0` (0,28 s `back.out(1.7)`) e cresce a `6.2` (0,38 s `power3.in`) cobrindo a tela; some quando a cena nova (de fundo branco) já está por baixo.
- **CTA:** logo em CSS/SVG, chamada palavra a palavra, painel do app repetido (mesmo HTML, estático), botão que entra por `scaleX`, cursor que clica (`click` + botão vira cor de acento).

## Como pedir (prompt para qualquer agente)

```
Faça um vídeo vertical 1080×1920 de [X] s para [produto/app] no padrão fluxo da skill video-flow-realista (references/padrao-fluxo.md).
Marca e textos: [nome, promessa, público, CTA] em pt-BR, dados fictícios plausíveis.
Cores: [acento + escuro + claro].
Cenas: [lista: gancho com troca de palavra, dor (ícones/balões), painel do produto, para quem é, 3 funcionalidades em cards, oferta, CTA].
Exija: ≥ 1 transição a cada 3 s de ≥ 7 famílias, SFX em cada uma, fundo vivo, UI com contadores e gráfico, check com 0 erros, snapshot por transição, −14 LUFS.
Sem narração nem música a menos que eu mande; avise e ofereça.
Mostre o roteiro e a tabela cena → transição → tempo antes de montar. Não publique nada.
```

## Armadilhas medidas na construção

- `check` acusa `text_occluded` e `content_overlap` em camadas intencionais (ícone sob texto, fluxo de balões sob escurecimento): marque `data-layout-allow-occlusion` / `data-layout-allow-overlap` / `data-layout-allow-overflow` no elemento (no filho de texto ou no cobridor, não na raiz da cena).
- Manchas de fundo maiores que a tela pedem `data-layout-allow-overflow` na camada.
- Contador que começa em 0: ponha o texto inicial "0" por JS no carregamento (não use `tl.set` em `textContent`) e deixe o `onUpdate` escrever o resto.
- Painel repetido (cena e CTA): monte o HTML por JS no carregamento, com o estado final no clone (classe `done`).
- Elemento animado por GSAP não leva `transform` no CSS: posicione com `left/top` e anime só `x/y/scale/rotation`.
- Frases curtas demais disparam `line_unread`: reduza o texto ou estenda a cena.
