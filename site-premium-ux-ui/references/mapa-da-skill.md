# Mapa da skill: arquivos e limites

Índice para achar um arquivo. O fluxo e a ordem de uso estão no [SKILL.md](../SKILL.md).

## Por passo do fluxo
| Passo | Arquivo de detalhe | Scripts |
|---|---|---|
| 1. Briefing | [perguntas.md](perguntas.md), [pesquisa.md](pesquisa.md) (ranking e encaixe de layout), [estilos.md](estilos.md), [base-estilos/](base-estilos/), [paletas-por-tema.md](paletas-por-tema.md), [scroll-avancado.md](scroll-avancado.md), [prompts-3d.md](prompts-3d.md) | `escolhas.mjs` (página visual do bloco 3), `opcoes.mjs`, `montar-brief.mjs`, `pesquisar-referencias.mjs`, `layout.mjs`, `escolher-estilo.mjs`, `gerar-paleta.mjs`, `temas.json` |
| 2. Direção criativa | [direcao-criativa.md](direcao-criativa.md), [abertura.md](abertura.md) (roteiro obrigatório), [anti-cliches.md](anti-cliches.md) (cara de IA), [identidade.md](identidade.md) (ficha + registro), [base-design-completo/](base-design-completo/) | |
| 3. Estudo de referências | [pesquisa.md](pesquisa.md) (camadas 2 e 3), [../replica/PROTOCOLO.md](../replica/PROTOCOLO.md) (réplica), [../replica/README.md](../replica/README.md) (ferramentas) | `replica/ferramentas/estudar3.cjs`, `secoes.cjs`, `palco.cjs` |
| Modelos | [modelos.md](modelos.md) (modelo e esforço por etapa) | — |
| 4. Construção | [video-ia-scroll.md](video-ia-scroll.md) (caminho padrão: vídeo de IA ligado à rolagem, cenas encadeadas, Flow MCP), [video-fundo.md](video-fundo.md), [construcao.md](construcao.md), [elementos.md](elementos.md), [kit-base.md](kit-base.md) (**kit obrigatório**), [catalogo-animista.md](catalogo-animista.md), [icones-e-funcionais.md](icones-e-funcionais.md), [componentes-plataformas.md](componentes-plataformas.md), [plataformas.md](plataformas.md), [pipeline-3d.md](pipeline-3d.md), [3d-leve.md](3d-leve.md), [aprovacoes.md](aprovacoes.md), [padroes.md](padroes.md), [padroes-ux.md](padroes-ux.md), [../starters/modulos/README.md](../starters/modulos/README.md) | `criar-projeto.mjs`, `baixar-fontes.mjs`, `tematizar.mjs`, `buscar-fotos-livres.mjs`, `estado-3d.mjs`, `blender/vistas.py`, `capturar-vistas-three.mjs`, `comparar-vistas.mjs`, `verificar-3d.mjs` |
| 5. Portões | [revisao-final.md](revisao-final.md), [rubrica.md](rubrica.md), [juiz.md](juiz.md), [juiz-calibracao.md](juiz-calibracao.md) (não passar ao juiz), [../replica/PROTOCOLO.md](../replica/PROTOCOLO.md) §5.5 | `verificar-site.mjs`, `juiz.mjs`, `replica/ferramentas/fidelidade.py` |
| 6. Entrega e imagens | [entrega.md](entrega.md), [../galeria/IMAGENS-PARA-GERAR.md](../galeria/IMAGENS-PARA-GERAR.md) | |

## Scripts (`scripts/`)
| Arquivo | Função |
|---|---|
| `opcoes.mjs` | sites (A, B, C, E com links; Outro reprocura), estilos com paleta de origem, paletas 3+3, sugestão de 3D e de scroll |
| `pesquisar-referencias.mjs` | ranking de referências em toda a base por tema, recursos, libs e encaixe de layout (`--todos`, `--tipo`); segue sem o acervo |
| `layout.mjs` | perfis de layout por tipo de página e encaixe com a estrutura medida de cada site |
| `escolher-estilo.mjs` | estilo principal e secundário (10 estilos) |
| `gerar-paleta.mjs` | paleta OKLCH com contraste, por tema e tom |
| `montar-brief.mjs` | `brief.json` + `tokens.css` + fontes por estilo |
| `criar-projeto.mjs` | projeto do zero: brief, tokens, `--cores`, fontes locais, paleta escura, projeto-base, `--entrada`, `--porta`, **kit base ligado** (8 itens; `--sem-kit item,item` desliga, `--com-kit cursor,grao,grid` liga) |
| `kit.mjs` | copia e liga os módulos 12–22 num projeto (`--listar`, `--sem-kit`); lê `starters/modulos/kit.json` |
| `escolher-componentes.mjs` | ponte acervo → biblioteca: um componente por seção, a partir do tipo e das referências, em `brief.json > secoes[].componente` |
| `detectar-componentes.mjs` | detecta os itens do kit numa página (usado pelo verificador e pela coleta do acervo) |
| `continuidade-video.mjs` | cortes, picos e saltos de luz de um vídeo (ffmpeg) + tira de quadros: continuidade da cena de rolagem |
| `baixar-fontes.mjs` | fontes do Google no próprio site (woff2 latin + `fonts.css` + preload) |
| `revisar-video.mjs` | qualidade (VMAF ≥ 95), emendas (SSIM ≥ 0,95) e ritmo com tabela para scrub linear |
| `verificar-site.mjs` | portão automático em 1440, 768 e 390 px (lista em `rubrica.md` §6); espera a abertura, reprova sem roteiro, mede a cara de IA, compara a identidade com `registro/identidades.json` (`--projeto`, `--registrar`, `--sem-roteiro`); **conta o kit base (mínimo 4), hover e foco, transição de páginas, escala tipográfica e a folha `--referencia`** (`--sem-kit` para exemplos); avisa efeitos caros e mostra o índice de CPU no Lighthouse |
| `escolhas.mjs` | página visual das escolhas: 3 estilos com fotos da base (`base-estilos/img/`) e paletas em quadradinhos com hex (`--servir`) |
| `juiz.mjs` | material do juiz: folha de 6 a 8 telas, **tiras de quadros por cena (desktop e celular)**, fatos medidos (cortes, ritmo) e `PEDIDO-AO-JUIZ.md` |
| `tematizar.mjs` | cores por papel e temas `?tema=` com a mesma luminância |
| `gerar-pacote.mjs` | pacote liberável de um site da galeria (CLAUDE.md, `PROMPT-DE-USO.md`) |
| `buscar-fotos-livres.mjs` | fotos de licença aberta, com crédito |
| `gerar-padroes.mjs`, `gerar-padroes-ux.mjs` | regeram `padroes.md` e `padroes-ux.md` a partir do acervo |
| `diagnostico.mjs` | confere Node, Playwright, Chromium, ffmpeg, Python, Blender e acervo |
| `checar-links.mjs` | confere os links entre os arquivos da skill |
| `preparar.mjs` | confere o que falta e instala só o que o usuário autorizar ([preparacao.md](preparacao.md)) |
| `estado-3d.mjs` | registra as aprovações do pipeline 3D e bloqueia etapa pulada |
| `blender/vistas.py` | renderiza no Blender as vistas padrão do molde 3D |
| `capturar-vistas-three.mjs` | captura as mesmas vistas do elemento Three.js (`?vista=`) |
| `comparar-vistas.mjs` | folha lado a lado molde × Blender (se usado) × Three.js, com SSIM por vista |
| `blender/rodar.mjs` | acha o Blender e roda em segundo plano, com saída resumida |
| `starters/molde/molde.html` | modelo do molde em SVG feito pelo próprio agente (5 vistas + materiais), sem custo |
| `verificar-3d.mjs` | portão do elemento: só Three.js, nada proibido, < 200 KB |
| `qualidade.mjs` | filtro de capturas inválidas do acervo |
| `temas.json` | ~25 temas: palavras, nichos do acervo, cor, estilos |

## Outras pastas
| Pasta | O que tem |
|---|---|
| `starters/html`, `starters/next` | projetos-base (HTML + CSS + JS + GSAP; Next.js + GSAP) |
| `starters/modulos/` | 22 módulos: os 11 de gesto (giro por quadros, trecho fixo, galeria horizontal, meio-tom, vidro, cursor, elemento 3D, tour, configurador, **abertura**, **vídeo no scroll**) e o **kit base 12–22** (preloader com contador, transição, split, revela, magnético, cursor próprio, marquee, lista com imagem, grão, grid, rodapé), HTML e Next |
| `docs/` | histórico da construção da skill (`STATUS-SKILL.md`, `PROMPT-FINALIZAR-SKILL.md`, `ROADMAP.md`): não precisa ler para usar a skill |
| `galeria/` | 9 sites de estudo, cada um com `CLAUDE.md`, `PROMPT-DE-USO.md`, `conceito/` e `?tema=` |
| `replica/` | protocolo de réplica, fichas dos sites, ferramentas de estudo e de fidelidade |
| `teste-cego/` | os 4 sites feitos por agente limpo só com a skill; registro em [teste-cego.md](teste-cego.md) |
| `references/base-design-completo/` | conteúdo da skill design-completo (diagnóstico, tipografia, cor, layout, componentes, motion, conversão, cara de IA, referências, implementação) |
| `references/base-estilos/` | os 10 estilos completos (tabela comparativa e compatibilidade em `_SKILL-original.md`) |

Acervo (computador do usuário; para refazer do zero veja [acervo-do-zero.md](acervo-do-zero.md)): `~/Documents/acervos-design` (scripts em `scripts/acervo/`: `listar-awwwards.mjs`, `coletar.mjs`, `extrair-estrutura.mjs`, `recapturar.mjs` (espera o preloader e rola a página antes de capturar; `--folha` junta as capturas numa imagem), `buscar.mjs` (`--componente marquee,cursor`)). O arquivo `.ignore` na raiz faz o Grep pular JS gerado e vídeos de `galeria/` e `teste-cego/`.

## Limites conhecidos
- **Base:** 1.819 sites coletados, ~884 válidos e únicos (Awwwards 150, One Page Love ~734; o resto é erro, bloqueio ou site fora do ar). A estrutura é medida por heurística de DOM em 1440 px; sites sem medida aparecem como "layout ainda não medido". A base não cresce sozinha.
- **Sem o acervo** (nuvem, outro computador), o bloco 2 depende da pesquisa ao vivo, e o Awwwards recusou a conexão em 3 de 4 rodadas do teste cego: o resultado costuma ser uma referência só.
- O ranking e o encaixe de layout são heurísticos: a curadoria final das opções é sua, olhando as capturas (algumas mostram só o preloader).
- O verificador não julga hierarquia, composição nem originalidade, e não testa celular real, redes lentas, leitor de tela nem outros navegadores. O juiz não vê movimento e, sem GPU, só vê o plano B do 3D.
- O projeto-base é genérico (sem fotos): a identidade vem do conteúdo real, do estilo e do gesto.
- Preços das plataformas verificados em 2026-11-16; os do pinstack não aparecem sem login.
- Cenas 3D complexas exigem análise caso a caso. Pessoas, cabelo, tecido e vegetação ultrarrealistas em < 200 KB de código podem não ser possíveis: avise antes ([pipeline-3d.md](pipeline-3d.md)).
- `blender/vistas.py` e o fluxo do Blender ainda não foram testados com Blender instalado.
- Direitos: marcas, fotos e texturas de terceiros só como estudo; em projeto de cliente, material próprio ou licenciado.
