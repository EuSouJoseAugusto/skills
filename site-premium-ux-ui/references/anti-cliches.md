# Anti-clichês: o que faz um site parecer "feito por IA"

Por que acontece: o modelo devolve a **média** do que viu no treino (o que a Anthropic chama de convergência distribucional). Sem decisão explícita, sai o mesmo site. Esta lista vem da pesquisa de 2026-11 (fontes no fim) e vale **antes** de propor direções e **antes** de entregar. O verificador mede os itens marcados com ✓: cada sinal é WARN; **3 ou mais juntos reprovam** (`cara-de-ia-acumulada`).

## 1. Os "looks" inteiros que as IAs repetem
Um look é uma combinação de fundo + acento + fonte + enfeite. Cada um já foi o padrão de uma época e hoje denuncia o site.

| Look | Receita que denuncia | ✓ | Se o tema pede algo parecido |
|---|---|---|---|
| **Startup roxa** (2023–25) | Fundo escuro ou branco, gradiente índigo→roxo (`#7c3aed`→`#4f46e5`), botão com brilho | ✓ | Acento tirado do tema (`gerar-paleta.mjs`), nunca matiz 245–290° por padrão |
| **Creme com serifa** (o do Claude em 2026) | Fundo creme/bege, título serifado com uma palavra em itálico, rotulinho em caixa-alta acima de cada título, acentos sálvia/terracota, caixa tracejada "imagem aqui" | ✓ | Se o tema é artesanal/café: fundo de **foto** ou cor do produto, serifa só se a marca já usa, nada de rotulinhos |
| **Luxo de template** | Preto + dourado + serifa clássica (Playfair) + muito respiro | ✓ | Luxo real tem **material** (couro, pedra, metal fotografados) e um dourado do próprio produto, não `#d4af37` |
| **Terminal verde** (2026) | Quase preto com grade, verde/lima com brilho, selos monoespaçados "● v2.0", bloco de terminal falso | ✓ | Só em produto de terminal de verdade, e com a interface real |
| **Vidro em tudo** | Cartões de vidro fosco com borda clara sobre bolhas desfocadas | ✓ | Vidro só onde há algo rico atrás (vídeo, foto), em 1–2 peças |
| **Neon** | Botões e títulos com `box-shadow`/`text-shadow` colorido largo | ✓ | Brilho só se for a luz da cena (néon real fotografado no vídeo) |
| **shadcn padrão** (2024–26) | Cinza neutro sem matiz, raio de ~0,6 rem em tudo, borda cinza-clara de 1 px, sombra `sm`, botão preto/branco, Inter/Geist, blocos prontos de hero/pricing | ✓ | shadcn só pela parte funcional (diálogo, abas, formulário), com tokens, fonte, raio e motion do site ([icones-e-funcionais.md](icones-e-funcionais.md)) |
| **Cromo iridescente** | Bolha 3D metálica furta-cor como herói, sem relação com o produto | — | O objeto do tema, ultrarrealista |

## 2. Sinais soltos
| Sinal | ✓ | Em vez disso |
|---|---|---|
| Inter, Roboto, Arial, system-ui, Poppins, Montserrat, Space Grotesk, Geist, Instrument Serif, Playfair, DM Serif como fonte principal | ✓ | Par com voz própria escolhido para **este** site (`baixar-fontes.mjs`); veja o registro em [identidade.md](identidade.md) |
| Serifa em itálico só para "uma palavra de destaque" no título | — | Destaque por escala, peso ou cor, decidido pela ideia |
| Gradiente no texto | ✓ | Texto em cor sólida; o gradiente, se houver, está na imagem |
| Selo em pílula acima do `h1` ("Novo · IA") | ✓ | Nada acima do título; a informação vai no texto |
| Rotulinho em caixa-alta espaçada acima de cada título ("01 — FOCO") | ✓ | No máximo um sistema de numeração, se a página for de fato sequencial |
| 3 ou 4 cards idênticos com ícone + título + frase | ✓ | Tamanhos diferentes, lista editorial, cena do scroll mostrando a coisa |
| Faixa colorida na borda esquerda de cartões e citações | ✓ | Citação por tipografia (tamanho, aspas grandes) |
| Tudo centralizado | ✓ | Grade com assimetria, título alinhado a uma coluna |
| Emoji ou ícone de biblioteca no lugar de imagem | ✓ | Foto, vídeo ou ilustração do tema |
| Ícones em pesos misturados (Phosphor `fill` + `light`, ou duas bibliotecas) | — | Um peso por site ([icones-e-funcionais.md](icones-e-funcionais.md)) |
| Site sem acabamento: títulos que não entram, sem revelação, sem transição, botão que não reage, rodapé genérico | ✓ kit | O kit base ([kit-base.md](kit-base.md)); o verificador reprova com menos de 4 itens |
| Mesmo raio e mesma sombra suave em tudo | — | Um raio por estilo (zero no brutalismo); sombra só com elevação real |
| Fade-up igual em cada bloco | — | 1 revelação + o scroll de assinatura; o resto parado |
| Ordem fixa: hero → recursos → depoimentos → preço → FAQ → rodapé | — | A ordem segue a história do scroll (capítulos), ver [abertura.md](abertura.md) |
| Texto cinza-médio sobre escuro (passa raspando no AA) | ✓ contraste | Texto claro de verdade; contraste AAA no corpo |
| Copy vazia: "Soluções inovadoras", "Escale sem limites", travessão em toda frase | — | Frase concreta, com número, lugar ou nome real |
| Depoimentos inventados com 5 estrelas, números "suspeitamente precisos" | — | Só prova real; sem dado, deixe o espaço e liste no relatório |
| Caixa tracejada "imagem aqui" | ✓ nota de produção | Gerar a imagem (grátis ou autorizada) ou recompor sem ela |
| Barra de carga "0–100%" igual em todo projeto | — | A carga com a forma da marca ([abertura.md](abertura.md), ato 1) |

## 3. Como escapar (ordem de decisão)
1. **Ideia em uma frase** (o que só este site diz). Sem ela, todo o resto vira média.
2. **Cena da abertura** surreal do tema ([abertura.md](abertura.md)). Ela puxa a paleta e a luz.
3. **Paleta da cena**: tire fundo e acento dos quadros-chave aprovados, não de uma lista.
4. **Fontes**: um par que ninguém do [registro](identidade.md) usou; título com escala dramática.
5. **Composição**: cada seção com composição diferente da vizinha (o verificador mede `secoes-repetidas`).
6. Rode o verificador; zero `cara-de-ia` ou cada WARN justificado em `design/DECISOES.md`.

## Teste final
Cubra a logo. Alguém reconhece a marca só pelo visual e pelo texto? Se o site serve para qualquer empresa do ramo, ainda é a média.

Fontes (2026-11): 925studios.co "AI Slop Fonts and Gradients"; launchbuddy.com "What Vibe-Coded Design Looks Like in 2026"; developersdigest.tech "16 Patterns"; prg.sh "Why Your AI Keeps Building the Same Purple Gradient Website"; thefountaininstitute.com "7 Signs a UI Has Been Vibe Coded"; no404.tr "30 Reasons"; booplex.com; techarion.com (cita o guia de prompts da Anthropic sobre "AI slop").
