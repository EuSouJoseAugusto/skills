# Status da finalização da skill

Cada sessão lê este arquivo primeiro e o atualiza no fim. Plano em `PROMPT-FINALIZAR-SKILL.md`. **As sessões A a F terminaram**; o resumo da skill pronta está logo abaixo da tabela.

| Sessão | Itens | Modelo | Situação |
|---|---|---|---|
| A | Pacotes dos 9 sites | Sonnet, médio | **Feita.** Os 9 sites têm CLAUDE.md preenchido, cores por papel e `?tema=` (quente, frio, mono), atributos `data-*`, `conceito/` e `PROMPT-DE-USO.md`; 0 FAIL no `verificar-site.mjs` e antes/depois sem diferença visível (ver pendências) |
| B | Juiz, fidelidade, direção criativa | Opus, alto | **Feita.** Juiz (`references/juiz.md` + `scripts/juiz.mjs`) calibrado às cegas: forte 6,45 > média 5,90 > degradado 5,45; nota de fidelidade (`replica/ferramentas/fidelidade.py`) calibrada contra o original da CAIS; direção criativa (`references/direcao-criativa.md`, hoje o passo 2 do SKILL.md) |
| C | Módulos em `starters/` | Sonnet, médio | **Feita (6 módulos).** `starters/modulos/`: giro por quadros, trecho fixo com timeline, galeria horizontal, meio-tom, painel de vidro e cursor; cada um com README, HTML, CSS, JS e exemplo que passa no verificador com 0 FAIL. Cookies, som e pré-carregamento ficaram de fora |
| D | Teste cego | Opus, alto | **Feita.** Quatro sites feitos por agente limpo só com a skill (`teste-cego/`), com 0 FAIL e juiz às cegas. Dermatologia 6,75, joalheria 7,05 e produto 3D 5,40 (nota de produção à vista). Refeito com as regras novas, o produto 3D tirou **7,50: LIBERADO** nos dois juízes. Cada falha virou regra (`references/teste-cego.md`) |
| E | `SKILL.md` enxuto | Opus, alto | **Feita.** `SKILL.md` com o fluxo em 6 passos (de 2.684 para 852 palavras, contando a descrição), cada passo apontando para o detalhe; 0 link quebrado (`scripts/checar-links.mjs`). Starter com direção de entrada escolhida (`--entrada`) e porta por argumento (`--porta`); `typography-luxury` em Bodoni Moda + Jost + Fragment Mono |

## A skill completa (resumo, sessão E)

**O que existe**
- `SKILL.md`: só o fluxo, em seis passos. Cada passo aponta para um arquivo de detalhe, que se abre só quando se chega nele:
  1. briefing (`perguntas.md`, `opcoes.mjs`, `montar-brief.mjs`);
  2. direção criativa e identidade (`direcao-criativa.md`);
  3. estudo de referências (`pesquisa.md`; em réplica, `replica/PROTOCOLO.md`);
  4. construção com starters (`construcao.md`, `criar-projeto.mjs`, `starters/html`, `starters/next`, `starters/modulos/`, `elementos.md`, `3d-leve.md`, `aprovacoes.md`);
  5. portões (`verificar-site.mjs` com 0 FAIL; `fidelidade.py` com toda tela ≥ 75 em réplica; `juiz.mjs` + `juiz.md` com média ≥ 7,5 e nenhum critério < 6);
  6. entrega e imagens (`entrega.md`).
- Índice de todos os arquivos, scripts e limites: `references/mapa-da-skill.md`. Registro do que o teste cego ensinou: `references/teste-cego.md`.
- Nove sites de estudo em `galeria/`, cada um com pacote liberável (`CLAUDE.md`, `PROMPT-DE-USO.md`, `?tema=`). Também os quatro sites do teste cego; o último foi liberado com 7,50.

**Como usar**
- Peça um site ("quero um site nível Awwwards para ..."). A skill pergunta em três blocos, propõe duas ideias e escreve o `DIRECAO.md`. Depois cria o projeto com `criar-projeto.mjs` e constrói a partir do starter e dos módulos. Só entrega depois dos portões.
- Sem usuário para responder (automação), ela escolhe a opção recomendada e registra em `design/DECISOES.md`.
- Para conferir os links depois de mexer na skill: `node scripts/checar-links.mjs` (0 quebrado).

**O que depende do usuário**
- **Imagens e vídeos essenciais** (pessoas, cenário-chave, vídeo do hero, foto do produto, molde 3D ultrarrealista). A skill não os gera: lista cada um em `IMAGENS.md` do projeto (ou em `galeria/IMAGENS-PARA-GERAR.md`), com prompt.
- **Acervo de 910 sites** (`~/Documents/acervos-design`, no computador do usuário). Sem ele, as referências vêm só da pesquisa ao vivo. O Awwwards costuma recusar a conexão na nuvem, e aí sobra uma referência só.
- **Aprovações**: briefing, `DIRECAO.md`, molde e prévia do 3D.
- **Dados reais do cliente**: provas (CRM/RQE em saúde, endereço, responsável), textos e preços. A skill não inventa nada disso.
- Itens PRO das plataformas (login, conta ou compra) e a publicação do site.

## Pendências fora das sessões
- Análise do acervo de 910 sites (computador do usuário).
- Imagens e vídeos essenciais (usuário gera).

## Sessão E: o que foi entregue
- **`SKILL.md` enxuto**: princípios e os 6 passos (briefing, direção criativa, estudo de referências, construção com starters, portões, entrega e imagens). O detalhe que estava nele foi para os arquivos certos, sem apagar regra:
  - construção, opções do `criar-projeto.mjs` e módulos → `references/construcao.md` (novo);
  - relatório e imagens → `references/entrega.md` (novo);
  - tabela de arquivos e limites conhecidos → `references/mapa-da-skill.md` (novo);
  - lista de FAIL/WARN do verificador → `rubrica.md` §6;
  - identidade visual → `direcao-criativa.md`;
  - comando do `montar-brief.mjs` → `perguntas.md`;
  - regras de ouro e resumo dos dados → apontados para `base-design-completo/_SKILL-original.md` §5 e `padroes.md`.

  As regras do teste cego que estavam no topo (caminhos, modo sem usuário) continuam lá; a do `--cores` foi para `construcao.md`.
- **Links:** `scripts/checar-links.mjs` confere os links de Markdown e os caminhos entre crases (`references/`, `scripts/`, `starters/`, `replica/`, `galeria/`) do `SKILL.md`, de `references/`, de `starters/modulos/` e de `replica/`: 58 arquivos, 143 links, 0 quebrado. Os dois `_SKILL-original.md` importados apontavam para `references/...` da skill de origem e foram corrigidos (24 caminhos).
- **Direção de entrada no starter** (HTML e Next): `data-entrada` = `sobe`, `desce`, `da-esquerda`, `da-direita`, `opacidade` ou `nenhuma`, no `<html>` ou num elemento. O hero em CSS (variáveis `--entra-x/y/o` nos `@keyframes`) e o JS (títulos, itens, passos, rodapé) leem o mesmo atributo. `criar-projeto.mjs --entrada`. Conferido com Playwright: `da-esquerda` parte de x = −739 px no título e de −13 px no passo; `desce` parte de y = −272 px; `nenhuma` não anima; nenhum erro de JS.
- **Porta:** `servir.mjs` aceita `node servir.mjs 3005`, `--porta 3005`, `PORT=3005` e `npm run serve -- 3005`. Se a porta estiver ocupada, pula para a seguinte e diz qual usou. `criar-projeto.mjs --porta` grava a porta no `package.json` (HTML e Next) e no `servir.mjs`. Conferido: 3017 ocupada → 3018; `--porta` e `PORT` funcionam.
- **Fontes de `typography-luxury`:** Bodoni Moda (título, com itálico) + Jost (corpo) + Fragment Mono (rótulos), todas livres. Baixadas e conferidas num projeto gerado (80,9 KB). `anti-cliches.md` e o guia do estilo registram a troca.
- **Correção achada no teste:** `--cores` com acento claro em tema escuro punha texto claro no botão (1,79:1, FAIL). Agora escolhe o candidato de maior contraste entre branco, texto, fundo e quase-preto (ficou 10:1 ou mais com o fundo). Num projeto gerado, o verificador dá só os FAIL esperados de texto de modelo `[entre colchetes]`.
- `criar-projeto.mjs` aponta para `starters/modulos/` nos próximos passos. Isso resolve a pendência da sessão C ("módulos não ligados ao SKILL.md nem ao criar-projeto").

## Pendências da sessão E
- O starter Next não foi construído nem servido nesta sessão (só checagem de sintaxe): as mudanças são as mesmas do HTML, mas vale um `npm run build` no próximo projeto Next.
- Continuam valendo as pendências das sessões A a D abaixo (acervo, imagens, juiz sem GPU, nota 8 pedindo composição própria por seção e um "uau" que apareça na foto).

## Sessão A: o que foi entregue
- Scripts novos: `scripts/tematizar.mjs` (cores por papel e temas, mesma luminância), `replica/ferramentas/secoes.cjs` (capturas por seção) e `replica/ferramentas/palco.cjs` (sites sem rolagem: GQ Lab e Cartier). `scripts/gerar-pacote.mjs` agora gera também `PROMPT-DE-USO.md` e não sobrescreve CLAUDE.md já preenchido (`--forcar` regera). `verificar-site.mjs` passou a ler `color-mix`.
- Comparação antes/depois (mesmas posições de rolagem): 0,00% de pixels diferentes em BRUMA, TAINÁ e OLEA; até 0,1% em POLPA, AURA, CAIS (letras aleatórias e ruído); as diferenças restantes em ESCUTA e TURMALINA vêm de faixas e cenas 3D que andam por tempo (confirmado: o mesmo código também difere de si mesmo).

## Sessão B: o que foi entregue
- **Juiz Awwwards.** `references/juiz.md` é o prompt do subagente avaliador. Notas de 0 a 10 em Design (40%), Usabilidade (30%), Criatividade (20%) e Conteúdo (10%), com âncoras objetivas por nota, descontos por defeito, tetos e correções ordenadas pelo ganho na média. Libera com média ≥ 7,5 e nenhum critério < 6.
- `scripts/juiz.mjs` captura 6 a 8 telas em 1440×900 e em 390×844 e monta `folha.jpg`, `fatos.md` (fontes, escala, ações na primeira dobra, alvos de toque, console) e `PEDIDO-AO-JUIZ.md`. Fecha o aviso de cookies depois da tela 1. Sites de palco fixo usam `--palco` (chama `replica/ferramentas/palco.cjs`); sem `--palco`, o script detecta o palco e avisa.
- **Calibração** em 5 rodadas às cegas (subagente novo a cada site), descrita em `references/juiz-calibracao.md`. Ela levou a quatro ajustes nas regras: tetos só para casos claros; defeito descontado uma vez e só quando esconde título, ação ou menu; render 3D conta como 3D; tipografia sem caráter limita Criatividade.
- **Nota de fidelidade.** `replica/ferramentas/fidelidade.py` compara o original e o nosso tela por tela, com 40% de SSIM de contraste e estrutura (insensível à paleta) e 60% de bordas a até 8 px. Avisa deslocamento acima de 8 px e acima de 2% da tela, confere a altura da página em 1% e só gera imagem de diferença abaixo do limite, nunca dentro do repositório. Aceite: toda tela ≥ 75. A calibração está no `PROTOCOLO.md`, seção 5.5: nosso × nosso 99,9; tema trocado 99,9; deslocado 8 px 99,0; deslocado 20 px 71,5; outro site 37,7; CAIS × Terminal original 65,7. As capturas do original ficaram no scratchpad.
- **Direção criativa.** `references/direcao-criativa.md` traz o `DIRECAO.md` (ideia em uma frase com cinco testes, gesto por seção visível em tela parada, regra inquebrável, o que NÃO faz, momento "uau"), um banco de conceitos com 16 temas e seus clichês, e exemplos bons e ruins. Ganhou a etapa 3c no `SKILL.md` ("seção sem gesto não está pronta"), um item na rubrica e a opção `--direcao` no juiz.

## Sessão D: o que foi entregue
- **Teste cego** (`references/teste-cego.md`). Cada subagente novo recebeu só o caminho da skill e um briefing de uma linha, e fez hero + 2 seções em `teste-cego/rN-*/` (fora da galeria). A medição usou `verificar-site.mjs` e `juiz.mjs` com juiz limpo e material com nome neutro; perto do corte, dois juízes, e vale a menor nota.

  | Rodada | Briefing | Verificador | Nota |
  |---|---|---|---|
  | 1 | Dermatologia | 0 FAIL | 6,75 |
  | 2 | Joalheria | 0 FAIL | 7,05 |
  | 3 | Produto 3D | 0 FAIL na época, hoje FAIL | 5,40 |
  | 3b | Produto 3D, refeito | 0 FAIL | **7,50, LIBERADO** |

  Melhor da galeria: TAINÁ, 6,45. Na rodada 3, sem o defeito, a nota estaria perto de 7,30.
- **Cerca de 45 regras curtas**, cada uma marcada "(teste cego, rodada N)":
  - `elementos.md`: placeholder sem texto e com cara de imagem final; menu e ação em toda a rolagem; seção ativa; formulário com tratamento próprio; faixas separadas no celular; botão fixo com espaço reservado; rótulos sem colisão; um gatilho por passo; `svh` fora do GSAP.
  - `direcao-criativa.md`: estado-chave parado na tela; seções irmãs diferentes; gesto no celular; gesto com massa visual; gesto no material do objeto; paleta recomendada conferida contra os clichês.
  - `perguntas.md`: provas; CRM/RQE em saúde; especificação de produto de conceito.
  - Também `rubrica.md`, `aprovacoes.md` (modo sem usuário e 3D sem gerador), `3d-leve.md` (WebGL2 puro, plano B julgado sem GPU, metal escovado, exceção do IoU), `anti-cliches.md` e `pesquisa.md`.
  - No topo do `SKILL.md`: caminhos e modo sem usuário.
- **Scripts:**
  - `verificar-site.mjs` reprova **nota de produção à vista** (também dentro de SVG usado como imagem), acha o playwright e o Chromium sozinho, não conta © como emoji, mede texto de SVG na tela e força imagens `lazy` antes da captura.
  - `juiz.mjs` marca nota de produção como texto provisório.
  - `pesquisar-referencias.mjs` segue sem acervo.
  - `criar-projeto.mjs` ganhou `--cores` (paleta escolhida, acento suave e texto do botão com aviso de contraste), baixa a fonte mono e repassa `--ref3d` e `--3d`.
  - O starter respeita `[hidden]`.
- Imagens essenciais das 4 rodadas em `galeria/IMAGENS-PARA-GERAR.md`, seção "Teste cego".

## Pendências da sessão D
- Nenhum site passou de 7,5. Para chegar a 8, os juízes pedem sempre o mesmo: composição própria em cada seção irmã e um "uau" que apareça na foto.
- O bloco 2 (sites de referência) depende do acervo local. Sem ele, a pesquisa ao vivo dá uma referência só, e o Awwwards recusou a conexão em 3 de 4 rodadas.
- O juiz só vê o plano B do 3D (sem GPU).
- ~~O mapa de fontes de `typography-luxury` ainda é Playfair + Inter. O starter ainda anima de baixo para cima e usa a porta 3001 fixa.~~ Resolvido na sessão E.

## Sessão C: o que foi entregue
- `starters/modulos/` (ver o `README.md` dessa pasta): 6 módulos, cada um com `README.md` (quando usar, parâmetros, armadilhas), `modulo.html`, `modulo.css`, `modulo.js` e `exemplo/` (`npm run build` + `node servir.mjs`). Números tirados da OLEA (48 quadros, canvas 47vw), BRUMA (hero 400vh, cartão 433 px, meio-tom 8×6 px, rótulo com atraso 0,3 s), POLPA (trilho com `scrub: 1`) e dos painéis de vidro de OLEA, GQ Lab, BRUMA e Terminal. Código reescrito; nada de terceiros.
- `starters/modulos/testar-todos.mjs` constrói, serve e roda o `verificar-site.mjs` nos 6 exemplos: 0 FAIL em todos (WARN de página mínima: poucas imagens e pouco movimento). Comportamento conferido com Playwright: quadro muda com a rolagem, trilho fica preso e anda 2141 px, classes do cursor mudam por estado.
- Dependências dos exemplos: `npm install` uma vez em `starters/modulos/` (esbuild, gsap, lenis). `public/app.js` e `app.css` dos exemplos não são versionados.

## Pendências da sessão C
- Faltam os módulos de cookies, botão de som e pré-carregamento (referência: `galeria/05-bruma/src/main.js`).
- O meio-tom roda no navegador (protótipo); para produção, gerar a máscara uma vez (script Python da BRUMA em `galeria/05-bruma/cena/preparar.py`).
- ~~Os módulos ainda não estão ligados ao `SKILL.md` nem ao `criar-projeto.mjs`.~~ Resolvido na sessão E (`SKILL.md` passo 4, `construcao.md` §3 e próximos passos do `criar-projeto.mjs`).

## Pendências da sessão B
- Nenhum site da galeria passa no juiz (melhor nota: 6,45, TAINÁ). As correções devolvidas estão em `references/juiz-calibracao.md` e podem virar tarefa depois da sessão D.
- O juiz não vê movimento. `fatos.md` mede o maior texto mesmo quando ele está escondido.
- Variação entre juízes de cerca de ±0,3: perto do corte, rodar dois juízes e ficar com a menor nota (regra 7 do `juiz.md`).

## Pendências da sessão A
- `?tema=` só recolore o que é CSS. Cores no JS/3D (GQ Lab, TURMALINA, picolé da POLPA, fumaça da TAINÁ, canvas da CAIS, ícones da ESCUTA) não seguem o tema (anotado em cada CLAUDE.md).
- GQ Lab e TURMALINA têm conteúdo em `src/roteiro.js` e `src/capitulos.js`; só limiares e tempos foram para `data-*`.
- Imagens essenciais continuam sendo do usuário (`galeria/IMAGENS-PARA-GERAR.md`); TAINÁ, POLPA, AURA, GQ Lab e TURMALINA não têm seção própria lá (usam renders nossos ou fotos provisórias).
- Avisos (WARN) do verificador mantidos, sem FAIL.

## Sessão F: kit base, ponte acervo→biblioteca e juiz de coerência (2026-12-01)

**Entregue**
- **Kit base obrigatório** (`references/kit-base.md`): módulos `starters/modulos/12–22` (preloader com contador, transição entre páginas, split-text, texto que se revela, botão magnético, cursor próprio, marquee, lista com imagem, grão, grid, rodapé grande), em HTML e Next, com `destruir()`; lista em `kit.json`. `scripts/kit.mjs` os copia e liga; `criar-projeto.mjs` inclui por padrão e aceita `--sem-kit item,item|tudo`. Os dois starters já trazem a marcação com `data-kit`.
- **Ponte acervo → biblioteca:** `scripts/escolher-componentes.mjs` (um componente da biblioteca local por seção, em `brief.json > secoes[].componente`).
- **Acervo:** `recapturar.mjs` espera o preloader e rola antes de capturar; `detectar-componentes.mjs` + coleta gravam `dados.json > componentes`; `buscar.mjs --componente` (acervo antigo: deduzido do `estrutura.json`).
- **Verificador:** `kit-incompleto` (FAIL com menos de 6 itens), `kit-sem-efeito`, `hover-morto`, `foco-invisivel`, `sem-transicao-paginas`, `escala-tipografica`, `look-shadcn-padrao`, folha `--referencia`; `--sem-kit` (exemplos e sites antigos) e `<html data-kit-dispensado="motivo">` (vira WARN).
- **Fontes gratuitas:** `catalogo-animista.md`, `icones-e-funcionais.md` (Phosphor, um peso por site; shadcn só funcional, visual padrão = look proibido em `anti-cliches.md`). Licenças conferidas em 2026-12-01 nas páginas oficiais: Phosphor MIT, shadcn MIT, Animista FreeBSD.
- **Juiz de coerência:** critério "Coerência da experiência" (25%; pesos 30/20/20/25/5; liberação exige ≥ 7), tetos, `juiz.mjs` com tiras de quadros por cena (desktop e celular) e fatos de corte e ritmo, `continuidade-video.mjs`, etapa obrigatória em `revisao-final.md`, casos em `juiz-calibracao.md`. Correção de passagem: `abertura.js` cancela o corpo da resposta com falha (404 grande travava o `networkidle`).

**Testado**
- `node starters/modulos/testar-todos.mjs`: 01 a 11 `OK (FAIL 0)` com `--sem-roteiro --sem-kit` (o script agora só roda pastas com `exemplo/`).
- Projeto HTML criado em pasta temporária: build, navegador e `verificar-site.mjs` com 11 de 11 itens; o mesmo com `--sem-kit tudo` reprova com `kit-incompleto`. Projeto Next: `npm install`, `next build` e verificador com 10 de 11 (grid desligado de propósito).
- Coleta em 3 sites (acervo temporário), `buscar.mjs --componente`, `recapturar.mjs` (captura pós-preloader), `juiz.mjs` no exemplo do módulo 11 e `continuidade-video.mjs` em 3 vídeos (corte inserido detectado, 0,309; limite 0,20).

**Não testado / pendente**
- Nenhum subagente juiz rodou com o critério novo: os tetos de coerência são hipóteses (`juiz-calibracao.md`, casos A–F são descrição). Recalibrar com V (TAINÁ), Y (AURA) e Z.
- Os sites de `galeria/` e `teste-cego/` são anteriores ao kit: os `CLAUDE.md` da galeria agora mandam `--sem-kit`. Não foram reexecutados no verificador novo.
- Celular real; hover, cursor e magnético só medidos por script; módulos 12–22 sem `exemplo/` próprio (valem pelo projeto gerado).
- As capturas antigas do acervo mostram só o preloader: recapture a referência antes de usar `--referencia`.

## Fechamento (pós-E)
- Scripts do acervo escritos no repositório (`scripts/acervo/`: listar-awwwards, coletar, extrair-estrutura, recapturar, buscar) e testados de ponta a ponta em sites locais. A listagem ao vivo do Awwwards não foi testada (conexão recusada na nuvem).
- `scripts/diagnostico.mjs`, `references/acervo-do-zero.md`, `README.md` da skill (propósito, instalação, uso, prompt de exemplo).

## Fechamento 2 (2026-11-26)
- Acervo coletado na nuvem pelo CSS Design Awards (215 sites, 139 válidos e medidos), classificado por tema e destilado em `references/acervo-destilado/` (só fatos e endereço, vai para o GitHub). Sem acervo local, `pesquisar-referencias.mjs` usa esse índice sozinho.
- Teste cego rodada 4 (3 briefings novos): 6,85 / 7,15 / 7,10; depois de uma rodada de correções, 7,15 / 7,05 / 7,35. Nenhum liberado (7,5).
- Viraram código: cabeçalho sempre à vista, botão "Menu" no celular, FAIL `sem-navegacao`, `sem-menu-celular`, `h1-pequeno` (celular), WARN `secoes-repetidas`, juiz fotografa trechos fixos no meio, momento-assinatura e composição por seção no juiz.
- Starter Next: `npm run build` passou e o verificador roda nele.
- Pendente com o usuário: imagens essenciais (o que mais segura o Design em 7 a 7,5).
