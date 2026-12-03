---
name: site-premium-ux-ui
description: Cria ou reajusta sites, landing pages, portfólios e lojas imersivos nível Awwwards (referência, estilo, paleta e scroll escolhidos pelo usuário; vídeo de IA ligado à rolagem, 3D opcional, portão de qualidade medido). Use em todo pedido de site, hero, scroll, animação, identidade visual ou 3D, mesmo sem citar Awwwards.
---

# Site nível Awwwards / One Page Love

**O objetivo não é um site comum: é uma experiência visual surreal, ultrarrealista e leve.** Um elemento-herói conduz a página (produto, cena, lugar), e cada seção existe para revelá-lo. **O caminho padrão é vídeo de IA ligado à rolagem** ([video-ia-scroll.md](references/video-ia-scroll.md)): em 13 sites imersivos analisados em 2026-11, 12 usam vídeo ou imagem de IA e 8 ligam o vídeo à rolagem; só 1 usa 3D em tempo real. 3D em tempo real só quando o usuário pedir ou quando a interação exigir (girar, arrastar, física).

**Roteiro obrigatório de todo site, feito ou reajustado** ([abertura.md](references/abertura.md)): **carga real** (barra com a forma da marca, ≤ 2,5 s) → **transição surreal e ultrarrealista** (vídeo de IA de 2–5 s que termina no quadro do hero) → **scroll imersivo** (a rolagem conduz cenas) → fecho na ação principal. O verificador reprova o site sem abertura ou sem cena guiada pela rolagem.

**Acabamento obrigatório: o kit base** ([kit-base.md](references/kit-base.md)): 11 componentes que os sites premiados têm (preloader com contador, transição entre páginas, split-text nos títulos, texto que se revela, botão magnético, cursor próprio, marquee, lista com imagem no hover, grão, linhas de grid, rodapé grande). O `criar-projeto.mjs` liga 8 deles por padrão; cursor próprio, grão e linhas de grid são assinatura rara nos premiados (cursor em 13%, [padroes-ux.md](references/padroes-ux.md)) e só entram com `--com-kit` quando o conceito pede. O verificador reprova com menos de 4. O kit é a base, não a identidade: a assinatura é **um efeito medido na referência** (passo 3).

Fluxo em seis passos, na ordem. Cada passo aponta para o arquivo de detalhe: abra-o só quando chegar nele.

> **Caminhos:** `<skill>` é a pasta desta skill (a que tem este arquivo), normalmente `~/.claude/skills/site-premium-ux-ui/`. Os scripts acham o playwright-core e o Chromium sozinhos nos caminhos comuns; se não acharem, defina `PLAYWRIGHT_CORE` e `CHROME` (teste cego, rodada 1).
> **Sem usuário para responder:** pare e aguarde. Nunca responda o "Posso começar?", os portões do 3D ou qualquer aprovação no lugar do usuário.
> Valem as regras do `CLAUDE.md`: "Posso começar?" antes de usar ferramentas; autorização para etapas novas, custos, publicações e operações externas. Nas plataformas externas: sem login, sem conta, sem compra.

## Em qualquer agente: o que é preciso
- **O agente** roda comandos, edita arquivos e **vê imagens**. Sem a ferramenta `AskUserQuestion`, pergunte no chat com opções numeradas. Onde a skill cita `CLAUDE.md`, valem as instruções de projeto do seu agente.
- **Programas:** Node 20+, Chrome ou Edge, `playwright-core` e ffmpeg com `libvmaf` (`preparar.mjs` confere todos).
- **Vídeo e imagem de IA:** Google Flow pelo MCP é um caminho, não um requisito. Sem ele, o usuário gera em outra plataforma com os prompts. **Sem nenhum gerador, o site não chega ao nível imersivo**: avise antes de começar ([abertura.md](references/abertura.md), "Sem gerador nenhum").
- **Skills citadas** (`prompt-creator`, `reanimate`, `identidade-visual`): opcionais. Sem elas, siga o que está nesta skill.
- **Acervo de referências** com capturas é de cada máquina (`~/Documents/acervos-design`, só leitura, se existir). Sem ele, os scripts usam o índice destilado, sem imagens.

## Primeiro uso: preparar a máquina (com permissão)
Antes do primeiro projeto numa máquina, rode `node <skill>/scripts/preparar.mjs` (só confere). Se faltar algo, **pergunte ao usuário quais itens instalar** e instale só os escolhidos. Nunca instale sem a resposta dele. Regras em [references/preparacao.md](references/preparacao.md).

## Economia (sem custo extra, poucos tokens)
- **Nada pago sem autorização:** imagens geradas sem custo (ex.: Nano Banana no Flow, 0 crédito) podem ser usadas; vídeo e qualquer serviço que gaste créditos só com o custo informado e o "sim" do usuário a cada geração.
- **Leia só o necessário:** o arquivo do passo atual; no 3D, [pipeline-3d.md](references/pipeline-3d.md). Dos arquivos longos (`3d-leve.md`, `elementos.md`, `juiz.md`), leia só a seção que precisa (procure o título com Grep e leia com `offset`/`limit`).
- **Scripts em vez de tentativa e erro:** Blender por `scripts/blender/rodar.mjs` (saída resumida), não por MCP; medidas tiradas do SVG do molde; `verificar-3d.mjs` e `estado-3d.mjs` respondem em poucas linhas.
- **Imagens pequenas e poucas:** veja a folha de `comparar-vistas.mjs` (uma imagem por rodada) em vez de cada vista; capturas a 1024 px no máximo; não reabra imagem que não mudou.
- **Uma rodada de correção por pedido do usuário:** junte os ajustes e mostre de uma vez. Ao pedir aprovação, peça **todas as alterações em uma só mensagem**.
- **Edite, não reescreva:** corrija só as linhas necessárias dos scripts (Blender, molde, `objeto.js`); não reimprima arquivo inteiro na resposta.
- **Medidas e materiais no topo do script**, em constantes: um ajuste ("aro mais fino") muda um valor.
- **Rascunho leve, aprovação em qualidade máxima:** no Blender, trabalhe com `--lado 512 --amostras 32`; só as vistas que vão para aprovação saem com a qualidade padrão (1024 px, 256 amostras).
- **Boas referências antes de começar:** peça frente, lado, topo, detalhes e medidas de uma vez; menos tentativa e erro.
- **Sessão curta:** a cada elemento aprovado, sugira ao usuário abrir uma sessão nova ou rodar `/compact`. O progresso fica em `referencias-3d/<obj>/` (`estado.json` e `README.md`); na sessão nova, comece por `estado-3d.mjs ... status`.

## Princípios
1. **O usuário escolhe, você recomenda.** Estilo, paleta e referência sempre em opções, com uma recomendada e justificada.
2. **Evidência antes de gosto.** As opções vêm do acervo, da pesquisa ao vivo e de dados medidos.
3. **A referência Awwwards é o molde de estrutura e experiência**: ordem e proporção das seções, grid, hierarquia, ritmo, tipo de scroll e motion (medidos com a skill `reanimate`). Nunca o protegido: texto, imagem, vídeo, logo, marca, fonte paga e código.
4. **Uma ideia, um gesto.** Um conceito claro e um efeito de assinatura; menos efeitos, melhor acabamento.
5. **Cena é vídeo, não 3D.** Fundos, cenários e o herói visual são **vídeo ultrarrealista**, em **2 versões** (desktop 16:9 e celular 9:16), com áreas livres para os textos. Dois usos: **fundo em loop** ([video-fundo.md](references/video-fundo.md)) e **vídeo ligado à rolagem** — objeto que se separa ou se transforma, viagem de câmera por cenas encadeadas ([video-ia-scroll.md](references/video-ia-scroll.md)). Quem gera: o agente (Flow MCP, com custo confirmado), o usuário em outra plataforma com os prompts da `prompt-creator`, ou o Blender. **Sem botão de entrada.**
6. **3D em tempo real é opcional.** Só quando o usuário escolher ou a interação exigir; então: Three.js, menos de 200 KB, só no elemento-herói, com o pipeline e as aprovações de [pipeline-3d.md](references/pipeline-3d.md). Não ofereça o 3D como recomendado quando um vídeo resolve.
7. **Medir para declarar.** Verificador com 0 FAIL e capturas olhadas. O juiz independente é opcional (§5).
8. **Nunca a cara de IA.** Os looks que as IAs repetem (startup roxa, creme com serifa e rotulinhos, luxo preto e dourado, terminal verde, vidro em tudo, botão neon) e os sinais soltos (Inter, 3 cards iguais, selo acima do título...) estão em [anti-cliches.md](references/anti-cliches.md). Confira **ao propor**; o verificador confere **ao entregar** (3 sinais juntos reprovam).
9. **Identidade única por site.** Cada site tem a ficha `design/IDENTIDADE.md` e não repete par de fontes nem paleta de um site já entregue: o verificador compara com `registro/identidades.json` ([identidade.md](references/identidade.md)).
10. **Um plano só.** Todos os vídeos são homogêneos, lineares e encaixados, com transições ultrarrealistas; o arquivo encolhe **sem mexer na qualidade** ([video-ia-scroll.md](references/video-ia-scroll.md) §6 e §6b).
11. **Sempre revise criteriosamente o site ao terminar** ([revisao-final.md](references/revisao-final.md)), antes de dizer que está pronto.

## 1. Briefing → [references/perguntas.md](references/perguntas.md)
Modelo: não anuncie a cada etapa. Só avise quando uma etapa pedir modelo diferente do atual ([modelos.md](references/modelos.md)); subagentes você cria com o modelo certo.
Diga o modo de trabalho: **A · do zero**, **B · refazer** ou **C · reajustar**. Em B e C, capture e diagnostique antes de propor ([01-diagnostico.md](references/base-design-completo/01-diagnostico.md); níveis em [_SKILL-original.md](references/base-design-completo/_SKILL-original.md) §2).
Pergunte em três blocos com `AskUserQuestion` (sempre com "Outro"): **1** entender o sistema, as provas e a stack; **2** sites de referência (A, B, C + E recomendada, com links); **3** estilo, paleta, 3D e scroll, sempre com a opção recomendada primeiro. Entre o bloco 1 e o 2:
```bash
node <skill>/scripts/opcoes.mjs --tema "<assunto>" --adjetivos "a,b,c" --recursos "3d,scroll,tipografia" --evitar "<o que o cliente não quer parecer, ex.: roxo,neon,banco>" [--tipo vitrine|portfólio|saas|institucional|editorial|evento]
```
Abra as capturas antes de mostrar os sites (ranking e encaixe de layout em [pesquisa.md](references/pesquisa.md)).
**Bloco 3 é visual:** a caixa de perguntas só mostra texto. Antes de perguntar estilo e paleta, gere a página de escolhas e abra-a no navegador: os 3 estilos sugeridos com as fotos da base e a paleta de origem, e as paletas em quadradinhos com hex e prévia.
```bash
node <skill>/scripts/escolhas.mjs --marca "<Marca>" --estilos "<recomendado>,<b>,<c>" --motivos "m1|m2|m3" --tema "<assunto>" --tom ambos --saida ./design/escolhas --servir 3170
```
Os estilos vêm do `escolher-estilo.mjs`; o usuário escolhe olhando a página ("Estilo A, B ou C? Paleta 1, 2…?"). Feche com `montar-brief.mjs` (`design/brief.json` + `tokens.css`) e valide o brief com o usuário.

## 2. Direção criativa → [references/direcao-criativa.md](references/direcao-criativa.md)
Antes de qualquer código, escreva `design/DIRECAO.md`: ideia central em uma frase, gesto-assinatura por seção (visível numa tela parada), uma regra que o site nunca quebra e o que ele **não** faz. Ofereça duas ideias, recomende uma e aprove com o usuário. Depois, a identidade: preencha `design/IDENTIDADE.md` ([identidade.md](references/identidade.md)), com a cena de abertura surreal ([abertura.md](references/abertura.md)) e os looks proibidos ([anti-cliches.md](references/anti-cliches.md) §1). **Seção sem gesto não está pronta.** Obrigatórios também: um **momento-assinatura** visível numa captura parada e **composições diferentes entre seções vizinhas** (§2b e §2c).

## 3. Estudo de referências → [references/pesquisa.md](references/pesquisa.md)
Recapture **só 1 ou 2** referências escolhidas (depois do preloader, em 1440 e 390 px) e olhe-as numa **folha única** (`recapturar.mjs ... --folha`), não imagem por imagem; escolha uma por seção, com o que adaptar e o que não copiar (`brief.json > secoes[].referencia`). **Efeito de assinatura:** escolha **um** efeito da referência eleita (hero que se monta, transição, hover, cursor), meça-o com a skill `reanimate` (tempos, curva, sequência) e adapte com os tokens do site, sem copiar código, texto, imagem nem fonte paga; registre no `DIRECAO.md` ([kit-base.md](references/kit-base.md)). Busca por componente: `scripts/acervo/buscar.mjs --componente marquee,cursor`. Em réplica, siga [replica/PROTOCOLO.md](replica/PROTOCOLO.md).

## 4. Construção com starters → [references/construcao.md](references/construcao.md)
Se houver 3D, faça antes o pipeline de [pipeline-3d.md](references/pipeline-3d.md) e os portões de [aprovacoes.md](references/aprovacoes.md); `node <skill>/scripts/estado-3d.mjs --objeto <obj> exigir --etapa site` precisa passar. Depois:
```bash
node <skill>/scripts/criar-projeto.mjs --stack html|next --nome "<Marca>" --tema "<assunto>" --saida ./meu-site --cores "fundo=#..,superficie=#..,texto=#..,acento=#.." --entrada <direção> --instalar
```
**Kit base** (módulos 12–22; 8 ligados por padrão, `--sem-kit marquee` desliga, `--com-kit cursor,grao,grid` liga os de assinatura): [kit-base.md](references/kit-base.md). Depois, **um componente da biblioteca por seção**: `node <skill>/scripts/escolher-componentes.mjs --tipo <tipo> --referencias "<sites>" --brief design/brief.json --stack html|next` (grava `brief.json > secoes[].componente`; sem copiar texto, imagem, marca ou fonte paga). Fontes gratuitas, cada uma no seu papel: Phosphor (ícones, um peso por site), Animista ([catalogo-animista.md](references/catalogo-animista.md)) e shadcn/ui só para componentes funcionais reestilizados ([icones-e-funcionais.md](references/icones-e-funcionais.md)).
Use os demais módulos de [starters/modulos/](starters/modulos/README.md) para os gestos que eles cobrem e as receitas de [elementos.md](references/elementos.md) para o resto.
**Vídeo** ([video-ia-scroll.md](references/video-ia-scroll.md) e [video-fundo.md](references/video-fundo.md)): antes de construir o hero, pergunte quem faz os vídeos (A: o agente no Flow MCP, com custo confirmado; B: o usuário em outra plataforma com os prompts da `prompt-creator`; C: Blender), marque as áreas livres de cada formato, revise quadro a quadro, codifique para scrub e monte a abertura automática (sem botão de entrada).
**Cena do scroll** com o módulo `11-scroll-video` (vídeo preso, ritmo constante pela tabela do `revisar-video.mjs`).
**Abertura** com o módulo `10-abertura` (carga real + vídeo de transição); crie o ScrollTrigger depois do evento `abertura:fim`.
Módulos de interação: tour com pontos clicáveis (`08-tour-pontos`) e configurador/provador com imagens pré-geradas (`09-configurador`).

## 5. Portões (nesta ordem)
1. **Verificador:** `node <skill>/scripts/verificar-site.mjs <url> --saida ./verificacao --projeto "<Marca>"` com **0 FAIL** (e `verificar-3d.mjs` para cada elemento 3D); depois olhe as capturas e passe a rubrica ([rubrica.md](references/rubrica.md)). Ele espera a abertura terminar antes de medir, reprova sem roteiro (`sem-abertura`, `sem-scroll-imersivo`), mede a cara de IA e compara a identidade com o registro. Também avisa efeitos caros (blend/filtro sobre vídeo ou área grande). **Conta o kit base** (`kit-incompleto` reprova com menos de 4 itens), confere hover e foco em botões e links, transição entre páginas e escala tipográfica; `--referencia <slug|pasta|imagem>` gera a folha `lado-a-lado.jpg` com a referência. Rode `--lighthouse` **uma vez, na entrega**: o relatório traz o índice de CPU da máquina, e nota baixa com CPU lenta não é FAIL do site.
1b. **Revisão criteriosa (obrigatória ao terminar e depois de cada correção):** [revisao-final.md](references/revisao-final.md). Inclui a **continuidade de cada vídeo de rolagem** (`scripts/continuidade-video.mjs`: cortes, picos e saltos de luz no ffmpeg + tira de quadros, desktop e celular): corte brusco ou elemento surgindo do nada reprova. Verificador aprovado **não** encerra o trabalho: ele não vê emenda de vídeo, perda de qualidade, ritmo, objeto que muda de desenho nem texto ilegível sobre a cena.
2. **Fidelidade** (só em réplica): `replica/ferramentas/fidelidade.py`, toda tela ≥ 75 ([replica/PROTOCOLO.md](replica/PROTOCOLO.md) §5.5).
3. **Juiz (opcional, uma rodada):** ofereça no fim; só rode se o usuário quiser. `node <skill>/scripts/juiz.mjs <url> --saida ./juiz --direcao design/DIRECAO.md` e **um** subagente limpo com `juiz/PEDIDO-AO-JUIZ.md` ([juiz.md](references/juiz.md)). Ele julga também a **Coerência da experiência** (25%) em tiras de quadros de cada cena, desktop e celular: é um site ou uma experiência? Meta: média ≥ 7,5, nenhum critério < 6 e coerência ≥ 7. Corrija na ordem devolvida; nova rodada só se o usuário pedir.

## 6. Entrega e imagens → [references/entrega.md](references/entrega.md)
Relatório com o que foi medido e o que **não** foi testado. Grave a identidade no registro: `verificar-site.mjs <url> --registrar "<Marca>"`. Imagens essenciais: gere quando houver gerador sem custo ou autorizado (registre prompt e origem em `IMAGENS.md`); sem gerador, o prompt vai para `IMAGENS.md` e o site fica com placeholder sem texto à vista. Vídeos seguem [video-ia-scroll.md](references/video-ia-scroll.md) e [video-fundo.md](references/video-fundo.md) (prompts em `design/VIDEOS.md`).

Índice de arquivos, scripts e limites conhecidos: [references/mapa-da-skill.md](references/mapa-da-skill.md).
