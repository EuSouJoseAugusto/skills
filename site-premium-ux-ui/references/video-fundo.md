# Vídeo de fundo e abertura (regra obrigatória)

Fundos, cenários e áreas grandes **não** são feitos em 3D em tempo real: pesa demais na GPU e no celular. Eles são **vídeo ultrarrealista**. O 3D em tempo real (Three.js) fica só para o elemento-herói (produto, letreiro, objeto interativo), desenhado **por cima** do vídeo, ou com o vídeo como textura atrás dele quando o 3D precisar refratar ou refletir o fundo.

## 1. Regras fixas
1. **Todo vídeo é ULTRARREALISTA.** Nada de aparência de desenho, render barato ou "IA" óbvia. Se o resultado não for ultrarrealista, refaça; não entregue.
2. **Sempre 2 vídeos:** um para **desktop (16:9)** e outro para **celular (9:16)**, na **resolução nativa do gerador** (ex.: 1920×1080 e 1080×1920, ou 1280×720 e 720×1280 se o gerador entrega 720p). A versão 9:16 é gerada a partir do quadro 16:9 aprovado ([video-ia-scroll.md](video-ia-scroll.md) §2, item 3b). **Recortar o 16:9 para o celular é exceção**, só sem orçamento para o segundo vídeo: diga ao usuário e registre em `design/DECISOES.md`.
3. **Encaixe exato com o site:** antes de produzir, desenhe o layout de cada formato e marque as **áreas livres** (escuras, calmas, sem objeto importante) onde ficam elementos do site: título/letreiro, botões, painéis, aviso legal, indicador de rolagem. O prompt descreve essas áreas com posição em porcentagem da tela. Nenhum objeto do vídeo passa por trás de texto do site com contraste ruim.
4. **Peso:** meta de cerca de 1,2 MB, **sem mexer na qualidade**: resolução original e VMAF ≥ 95 contra o original (`revisar-video.mjs qualidade`). Se não couber, encurte a duração ou melhore a compressão (`-preset veryslow`, sem áudio); nunca baixe resolução ou qualidade para caber. Homogeneidade, emendas e ritmo: [video-ia-scroll.md](video-ia-scroll.md) §6b. Fundo escuro e câmera quase parada comprimem muito melhor.
5. **Sem texto, sem logo, sem marca, sem pessoas reconhecíveis** dentro do vídeo. Textos ficam em HTML.
6. **Loop:** quando o vídeo for fundo contínuo, o fim casa com o início (loop sem corte visível) ou a página cobre a emenda.
7. **Acessibilidade e plano B:** `muted autoplay playsinline loop`, `poster` (primeiro quadro em WebP), e com `prefers-reduced-motion` mostre só o poster. Sem vídeo ou sem rede boa: o poster mantém o layout.
8. **Seleção por formato:** carregue só o vídeo do formato da tela (`matchMedia('(orientation: portrait)')` ou largura < 768 px), nunca os dois.

## 2. Quem produz o vídeo (pergunte ao usuário, com opções)
Ofereça as opções e recomende uma conforme o projeto (vídeo ligado à rolagem, viagem de câmera e revisão quadro a quadro: [video-ia-scroll.md](video-ia-scroll.md)):
- **A · O agente gera no Flow MCP** (Veo para vídeo, Nano Banana para quadros-chave), com o custo informado e o "sim" do usuário a cada geração. Melhor realismo de comida, líquido e pessoas.
- **B · Outra plataforma faz.** O agente entrega os **2 prompts** (desktop e celular) e o usuário gera na plataforma que preferir (Veo, Kling, Runway, Sora, Higgsfield, Abracadabrax etc.) e devolve os arquivos. Plataformas e plugins que **gastam créditos** só com autorização específica do usuário; nunca compre créditos nem crie conta.
- **C · O próprio agente renderiza.** Render no Blender (gratuito) por `scripts/blender/rodar.mjs`, com câmera, luz e áreas livres exatas. Bom controle; realismo de líquido, fumaça e comida depende de tempo de render. Diga a estimativa de tempo antes.

Quando o vídeo chegar (A, B ou C), o agente: confere realismo e áreas livres contra o layout, comprime (§4), gera o poster, encaixa no site e verifica em 1920×1080 e 375×812.

## 3. Prompt do vídeo
- **Sempre em inglês.**
- **Sempre escrito com a skill `prompt-creator`** (skill companheira; se o agente não a tiver, siga as regras de prompt desta seção), seguindo o fluxo dela: entender o pedido, confirmar e só então escrever.
- **Comece o prompt com comandos de linha** de qualidade e estilo, para puxar o resultado para o realismo. Exemplo de formato (adapte ao projeto e à plataforma):
  `/8k /ultrarealistic /realism /cinematic /photoreal do a video with this ...`
  Observação para o usuário: a maioria das plataformas lê esses comandos como palavras de estilo, não como comandos de sistema; o efeito varia por plataforma.
- Estrutura depois dos comandos: cena e matéria (materiais, texturas, umidade, luz), câmera (lente, altura, movimento lento), duração e loop, **áreas livres com posição na tela**, paleta, o que **não** pode aparecer (texto, logo, marca, pessoas, deformações), formato (16:9 ou 9:16) e fps.
- Escreva **dois prompts**: desktop e celular, cada um com a sua composição e as suas áreas livres.
- **Abertura + loop num arquivo só:** quando o vídeo também faz a abertura, peça um único clipe com duas partes marcadas por tempo: `0–5 s` abertura (ex.: começa quase preto e a luz se acende) e `5 s–fim` trecho de loop, com câmera travada e o último quadro igual ao quadro dos 5 s. O site toca a abertura uma vez e depois repete só o trecho do loop (`video.currentTime = LOOP_START` no `timeupdate`/`requestVideoFrameCallback`). Se a plataforma limitar a duração (ex.: 8 s), use 5 s + 3 s de loop, ou gere os dois trechos separados e informe.
- **Áreas livres em tabela**, com posição em % da tela (0% = topo/esquerda), por formato. Modelo:

  | Área | Desktop 16:9 | Celular 9:16 |
  |---|---|---|
  | Elemento-herói / título | faixa calma, ex.: 25–60% altura, 12–88% largura | ex.: 28–56% altura |
  | Linha de chão/líquido (se houver) | ex.: 60% | ex.: 56% |
  | Rodapé (indicador de rolagem, aviso legal) | 80–100% altura, calmo | 82–100% |
  | Canto superior direito (botão "Pular") | livre | livre |
  | Onde podem ficar objetos decorativos | bordas | topo e laterais |

  No prompt, traduza a tabela em frases ("the center band from 25% to 60% of the frame height stays empty and dark").
- **Lista negativa padrão no fim do prompt:** no text, no letters, no logos, no brands, no packaging, no people, no hands, no faces, no watermark, no camera cuts, no fast motion, no flicker, no AI artifacts, no warped or melting objects (salvo quando o derretimento é intencional).
- **Ingredientes/produtos reais no vídeo:** fiéis à receita verificada (ex.: sem tomate se o produto não leva) e sem montar o produto oficial; nada que imite embalagem ou identidade de marca.
- Guarde os prompts em `design/VIDEOS.md` com: arquivo de destino, formato, áreas livres, prompt e de onde veio o vídeo final (A ou B, plataforma, licença).

## 4. Compressão (ffmpeg)
```bash
# desktop, resolução original, sem áudio; confira VMAF >= 95 (revisar-video.mjs qualidade)
ffmpeg -y -i bruto-desktop.mp4 -an -vf "fps=30" -c:v libx264 -preset veryslow -crf 24 -pix_fmt yuv420p -movflags +faststart fundo-desktop.mp4
# celular 9:16, resolução nativa (não reduza para caber no peso: encurte ou comprima melhor)
ffmpeg -y -i bruto-celular.mp4 -an -vf "fps=30" -c:v libx264 -preset veryslow -crf 24 -pix_fmt yuv420p -movflags +faststart fundo-celular.mp4
# poster (primeiro quadro)
ffmpeg -y -i fundo-desktop.mp4 -frames:v 1 -q:v 80 poster-desktop.webp
```
Se passar de 1,2 MB: reduza a duração. Só suba o `-crf` enquanto o VMAF continuar ≥ 95; não baixe a resolução. Versão WebM/AV1 é opcional, nunca a única.
Clipe longo (abertura + loop, 10–13 s): mantenha a resolução original em `fps=24`; dois passes dão peso previsível:
```bash
# duas passagens: ajuda a distribuir os bits; só vale se o resultado passar em VMAF >= 95 (suba o -b:v até passar)
ffmpeg -y -i bruto.mp4 -an -vf "fps=24" -c:v libx264 -preset veryslow -b:v 700k -pass 1 -f mp4 NUL
ffmpeg -y -i bruto.mp4 -an -vf "fps=24" -c:v libx264 -preset veryslow -b:v 700k -pass 2 -pix_fmt yuv420p -movflags +faststart fundo-desktop.mp4
```

## 5. Abertura obrigatória (sem botão de entrada)
- **Não existe botão "Iniciar"/"Entrar".** Ao abrir o link, o site começa sozinho.
- A abertura é **impactante, surreal e ultrarrealista**: o vídeo de fundo mais o gesto-assinatura do elemento-herói (ex.: o produto se monta, o letreiro emerge, a luz revela a cena). Duração de 3 a 7 s.
- Mostre o **carregamento real** (barra ou número discreto) enquanto o vídeo e o 3D carregam; a abertura só começa quando os dois estão prontos (`canplaythrough` do vídeo + shaders compilados).
- Ofereça **"Pular introdução"** (teclado e toque). Com `prefers-reduced-motion`, a abertura vira um surgimento simples.
- **Depois da abertura:** animações **por scroll** que levam o visitante ao conteúdo e ao propósito do site, seção por seção (ScrollTrigger com scrub; nunca prender a rolagem sem saída).

## 6. Na entrega
Informe para cada vídeo: origem (A ou B, plataforma), resolução, duração, peso final, poster e se as áreas livres batem com o layout nas capturas de 1920×1080 e 375×812.
