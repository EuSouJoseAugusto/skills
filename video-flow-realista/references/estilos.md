# Estilo visual: a 2ª decisão mais importante

Depois da paleta, o estilo decide **que mundo** o vídeo mostra: moda, rua, natureza, luxo, esporte, cinema. Ele define:
- o tipo de imagem (foto real, ilustração, mista)
- a tipografia
- a câmera
- o ritmo da montagem

Escolha **um** estilo por vídeo e aplique-o em todas as cenas.

Exemplos gerados no Flow em `assets/estilos/`. São exemplos, não modelos fixos: troque assunto e cores pelos do vídeo.

## Como escolher

1. **Nicho e público:**

   | Nicho ou público | Estilos que combinam |
   |---|---|
   | Moda, beleza | fashion future, divine, cinematic editorial |
   | Jovem, rua, música | urban doodle, bold kinetic, grunge |
   | Esporte, fitness | sports typography, bold kinetic |
   | Natureza, pet, saúde | nature wild, cinematic editorial |
   | Carros, produto premium | automotive tone-on-tone |
   | Tech, IA, SaaS | surreal digital, tipográfico, sports typography adaptado |
   | Motivacional, histórias | cinematic editorial, typographic perspective |

2. **Realismo exigido:** esta skill prioriza **foto ultrarrealista**.
   - Estilos ilustrados (urban doodle, nature wild, fashion poster) só entram se o usuário pedir.
   - Também podem entrar como camada sobre a foto real (doodle por cima de foto).
3. **Paleta do estilo:** cada estilo pede um modo de paleta (tabela abaixo). Gere com `paleta.mjs gerar` no modo indicado.
4. **Mostre 2–3 estilos** com 1 imagem de teste cada (0 créditos) e deixe o usuário escolher.

## Os 10 estilos

| # | Estilo | Arquivo | Imagem | Paleta (modo) | Tipografia | Câmera e montagem |
|---|---|---|---|---|---|---|
| 1 | **Fashion future poster** | `01-fashion-future.jpg` | Retrato fashion, óculos coloridos, color blocking, letras de revista ao fundo | complementar, neon/vivo | Condensada enorme + script | Closes, cortes secos no beat, zoom punch |
| 2 | **Urban doodle** | `02-urban-doodle.jpg` | Foto real de rua + personagem/rabiscos chapados por cima | análogo vivo + branco | Rounded bold, stickers | Câmera na mão, pop-ins com bounce |
| 3 | **Divine gothic** | `03-divine-gothic.jpg` | Retrato ultrarrealista, auréola, borboletas, luz de vela, estátuas | humano/premium (âmbar + preto) | Serif clássica + script | Lento, push-in, partículas, fade |
| 4 | **Nature wild** | `04-nature-wild.jpg` | Animal na mata densa, luz forte (foto ou ilustração) | análogo verde + acento laranja | Condensada + script | Reveal entre folhas, parallax |
| 5 | **Automotive tone-on-tone** | `05-automotive.jpg` | Carro na mesma cor do estúdio (monocromático) | mono vivo | Condensada itálica, números | Trilhos laterais, luz passando, cortes no motor |
| 6 | **Surreal digital portrait** | `06-surreal-portrait.jpg` | Silhueta com o rosto virando luz/tinta | complementar (periwinkle + arco-íris) | Grotesk fina, espaçada | Morph lento, glitch leve |
| 7 | **Modern sports typography** | `07-sports-typography.jpg` | Foto aérea do campo com palavra gigante pintada na grama | mono realista (verde + branco) | Condensada itálica em perspectiva | Drone top-down, slow-mo, placar |
| 8 | **Typographic perspective** | `08-typographic-perspective.jpg` | Palavras extrudadas em 3D, em escada | âncora + 1 degradê quente | Sans pesada 3D | Câmera voando pelas letras |
| 9 | **Cinematic editorial** | `09-cinematic-editorial.jpg` | Fotograma de filme, muito espaço vazio, pessoa pequena | realista dessaturado | Serif itálica fina + legenda pequena | Planos longos, grão, fade |
| 10 | **Bold kinetic** | `10-bold-kinetic.jpg` | Pessoa em ação, ângulo baixo, letras gigantes deformadas | complementar vivo (laranja + azul) | Condensada distorcida | Tipografia cinética, squash, cortes rápidos |

## Prompt modelo por estilo (Flow)

```
[ESTILO] style, vertical. [Assunto do vídeo + ação]. [Cenário do estilo]. Palette: [#âncora] [#dominante] [#clara] [#acento] used as
[papéis]. [Luz do estilo]. [Câmera/enquadramento do estilo]. [Tipo de imagem: ultra-photorealistic | semi-realistic digital painting].
[Texto, se o estilo usa: 'PALAVRA' em ...]. No logos, no real brands.
```
Exemplos completos: os prompts que geraram `assets/estilos/` estão no histórico de cada imagem no Flow ("Reuse prompt").

## Coerência (o que mais erra)

- O **mesmo estilo em todas as cenas**: não misture cinematic editorial com urban doodle no mesmo vídeo.
- Tipografia do estilo também no texto animado e nas legendas.
- A montagem segue o ritmo do estilo: editorial pede calma, kinetic pede velocidade.
- Marcas, logos, times e pessoas reais: **nunca** no prompt. Use genéricos e coloque o logo real do cliente no HyperFrames.
- Teste 1 imagem do estilo **com a paleta** antes de gerar o resto (`paleta.mjs extrair`).
