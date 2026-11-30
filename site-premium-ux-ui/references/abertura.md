# Roteiro obrigatório: carga → transição surreal → scroll imersivo

Todo site feito **ou reajustado** com esta skill segue este roteiro. É o que os 13 sites imersivos analisados em 2026-11 têm em comum: ninguém abre direto num hero parado. O verificador **reprova** o site sem o ato 1 (`sem-abertura`, `sem-barra`) ou sem o ato 4 (`sem-scroll-imersivo`) e só **avisa** quando falta a mídia do ato 2 (`sem-transicao`): ele não julga se a transição é surreal. Isso é seu, na [revisão final](revisao-final.md).

| Ato | O que acontece | Duração | Peça pronta |
|---|---|---|---|
| 1. Carga | Barra de carregamento **real** (bytes do vídeo de abertura, do vídeo do scroll e das fontes) com a marca | ≤ 2,5 s (teto) | [módulo 10-abertura](../starters/modulos/10-abertura/) |
| 2. Transição | Vídeo de IA **surreal e ultrarrealista**, 2 a 5 s, sem áudio; o último quadro **é** a primeira imagem do hero | 2–5 s, com "Pular" | módulo 10 + [video-ia-scroll.md](video-ia-scroll.md) §2–§3 |
| 3. Hero | O título entra sobre o quadro final da transição; a rolagem é liberada | — | — |
| 4. Scroll imersivo | A rolagem conduz cenas encadeadas: vídeo ligado ao scroll, sequência de quadros ou 3D | a página inteira | [video-ia-scroll.md](video-ia-scroll.md), [scroll-avancado.md](scroll-avancado.md) |
| 5. Fecho | A última cena termina na ação principal (pedido, reserva, contato) | — | — |

## Ato 1: a carga
- **Real, não teatro:** a barra mede bytes (`fetch` + `ReadableStream`), não um contador de 0 a 100 com `setTimeout`. Se o servidor não manda `Content-Length`, o arquivo conta inteiro quando termina.
- **Teto de 2,5 s:** passou disso, a barra fecha e o resto continua baixando por trás. Mínimo de ~0,7 s para não piscar.
- **Revisita na mesma sessão:** sem vídeo de transição (`sessionStorage`). **Movimento reduzido:** sem vídeo, só um fade.
- **A carga é identidade, não modelo.** Mude a forma conforme o site: linha fina, número gigante, logo que se preenche, máscara que abre, ingrediente que cai. Nunca o mesmo "0–100%" centralizado em todos os projetos (ver [anti-cliches.md](anti-cliches.md)).
- Sem JS, a abertura não aparece (a classe `abrindo` é posta por um script de uma linha no `<head>`).
- Acessível: `role="progressbar"` com `aria-valuenow`; o `main` fica `inert` enquanto abre; "Pular abertura" é um botão de 44 px que recebe o foco.

## Ato 2: a transição surreal e ultrarrealista
**Surreal** = acontece algo impossível. **Ultrarrealista** = luz, material e física críveis, como filmado. Um evento só, com a câmera fazendo um movimento só.

Fórmula do conceito: **[elemento do tema] + [acontecimento impossível] + [termina no quadro do hero]**. Exemplos dos 13 sites e variações:

| Tema | Acontecimento impossível | Termina em |
|---|---|---|
| Automotivo | Mercúrio líquido escorre e se solidifica no carro | Carro parado, luz de estúdio |
| Imobiliário | A câmera atravessa nuvens e o prédio cresce do chão | Fachada ao entardecer |
| Hamburgueria | As camadas caem do céu em câmera lenta e se montam no ar | Burger montado, fundo preto |
| Restaurante | A porta abre e a sala vira a cozinha sem corte | O prato na mesa |
| Moda | O tecido se desdobra e vira paisagem | Modelo na paisagem |
| Joalheria | Uma gota de luz cai na água e se cristaliza na joia | Joia sobre veludo |
| Café | O vapor da xícara desenha a cidade | Xícara na janela |
| Tecnologia | A peça se monta peça por peça a partir de poeira metálica | Produto de frente |
| Turismo | O mapa de papel se dobra e vira a montanha real | Vista do topo |

Regras do vídeo:
1. Gere **primeiro os quadros-chave** (imagem de IA grátis quando houver) e aprove o **último quadro**, porque ele é o hero. Só então gere o vídeo com primeiro e último quadro ([video-ia-scroll.md](video-ia-scroll.md) §2–§3). Gerar vídeo gasta crédito: confirme o custo antes.
2. Prompt: escreva com a skill `prompt-creator` quando o agente a tiver. Inclua: "photorealistic, physically based lighting, shot on 35mm, single continuous camera move, no cuts, no text, no logos", o fundo exato do hero e "the final frame matches the reference image exactly".
3. Se o site também tem vídeo ligado ao scroll, o último quadro da transição = primeiro quadro do vídeo do scroll: abertura, hero e scroll viram um plano só.
4. Codificação: **resolução original**, sem áudio, `+faststart`, VMAF ≥ 95 (`revisar-video.mjs qualidade`); meta de ≤ 1,5 MB, sem degradar para caber. Versão do celular em 9:16 (`data-src-movel`). Não corte o fim: para encurtar, acelere por igual. Pôster do hero = 1º quadro do vídeo do scroll já codificado; emendas com SSIM ≥ 0,95 ([video-ia-scroll.md](video-ia-scroll.md) §6b).
5. Revise os quadros do vídeo antes de usar ([video-ia-scroll.md](video-ia-scroll.md) §4): mão com seis dedos, texto derretido e objeto que "pula" reprovam.

Sem orçamento de vídeo: a transição pode ser uma **sequência curta de 2–3 imagens de IA** com máscara (clip-path) e zoom, ou um fade do último quadro com a carga. Continua surreal no conteúdo da imagem. Registre a troca em `design/DECISOES.md`.

## Ato 4: o scroll imersivo
- A rolagem **conduz** a página: ao menos uma cena presa (pin) em que o scroll muda a imagem, o vídeo, a câmera ou o 3D. Revelar blocos com fade-up não conta.
- Padrões, em ordem de preferência para os 13 sites: vídeo ligado ao scroll (8 de 13), cenas encadeadas com capítulos, sequência de quadros em canvas, 3D em tempo real (1 de 13).
- Para o vídeo ligado à rolagem use o [módulo 11-scroll-video](../starters/modulos/11-scroll-video/) (ritmo constante pronto).
- Inicie o ScrollTrigger **depois** de `pronto` ou do evento `abertura:fim`: durante a abertura a rolagem está travada e as medidas mudam.
- Marque a cena com `data-scroll-cena` (o verificador procura isso, ScrollTrigger com `scrub`/`pin` ou `animation-timeline`).

**Sem gerador nenhum** (nem imagem): use fotos reais do cliente ou de licença aberta, com crédito. A entrega fica **abaixo do nível imersivo**: diga isso ao usuário com essas palavras, deixe os prompts em `design/VIDEOS.md` e não declare o roteiro cumprido.

**Produto real ou artesanal** (relógio, móvel, joia, prato da casa): quadros-chave e vídeos partem de **fotos reais do produto**. Um objeto inventado pela IA mostraria o que o cliente não faz. Peça as fotos no bloco 1; elas valem mais que o vídeo.

## Exceções
- Pedido explícito do usuário ("sem abertura", "site simples"): respeite e registre em `design/DECISOES.md`. Rode o verificador com `--sem-roteiro`.
- Página interna de um site (política de privacidade, 404): sem abertura. A abertura é da página de entrada.
