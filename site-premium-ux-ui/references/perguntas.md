# Perguntas da skill: três blocos, nesta ordem

Use a ferramenta de perguntas do ambiente (no Claude Code, `AskUserQuestion`: até 4 perguntas por vez, 2–4 opções cada; o usuário sempre pode escolher "Outro" e **digitar**). Pergunte só o que ainda não foi respondido. **Não mostre sites, estilos nem paletas antes do bloco 1 terminar**: as opções só fazem sentido depois de conhecer o sistema.

## Bloco 1 — Conhecer e entender o sistema (duas rodadas curtas)
Objetivo: saber o que é, para quem e o que precisa existir, para escolher referências e design certos.

**Rodada 1.1**
1. **O que é e qual o assunto?** (tipo de negócio ou projeto, nome, cidade ou público local). Texto livre; ofereça exemplos como opções.
2. **Qual o objetivo e a ação principal do visitante?** (vender, agendar, pedir orçamento, ver portfólio, cadastrar na lista de espera).
3. **Quem é o público e em que aparelho acessa?** (idade, interesse; celular ou computador).
4. **Que páginas ou seções e funcionalidades precisa?** (uma página só ou várias; formulário, loja, agendamento, login, blog, galeria).

**Rodada 1.2**
5. **Que material já existe?** (logo, fotos, vídeos, textos, objeto 3D). Isso decide imagens reais x geradas e se haverá 3D. Peça junto as **provas concretas**: nome e registro do responsável, endereço ou bairro, horário, preço ou prazo, números reais. Em saúde, o nome do responsável técnico com CRM e RQE e o endereço são obrigatórios (CFM) e são a prova que o juiz cobra em Conteúdo (teste cego, rodada 1). Sem esses dados, não invente: planeje o lugar da prova no layout e liste o que falta no relatório. Produto de conceito (ainda não existe): medidas, materiais e peças são **especificação do projeto**, podem aparecer no site e ficam em `design/DECISOES.md` como "a confirmar com o cliente". Avaliações, vendas, prêmios e clientes nunca são inventados (teste cego, rodada 3).
6. **Personalidade em 3 adjetivos e o que NÃO quer parecer.** Ofereça combinações prontas (ex.: "elegante, raro, silencioso"; "ousado, jovem, irreverente"; "acolhedor, artesanal, natural"; "preciso, técnico, moderno").
7. **Qual stack?** Só duas opções: **HTML + CSS + JS + GSAP** (recomendada: mais leve, ideal para landing e portfólio) ou **Next.js + GSAP** (rotas, CMS, componentes React do reactbits.dev). "Outro" para texto livre.

Com as respostas, rode: `node <skill>/scripts/opcoes.mjs --tema "<assunto>" --adjetivos "a,b,c" --recursos "..." [--tipo vitrine|portfólio|saas|institucional|editorial|evento] [--evitar "x"]`.

## Bloco 2 — Qual destes sites você mais gosta? (depois de entender o sistema)
Regras da sugestão:
- **Base inteira:** o script considera **todos os sites válidos** da base (hoje ~884 únicos; 1.819 coletados no total, o resto é erro, bloqueio ou site fora do ar), não só os mais pontuados. Por padrão o `opcoes.mjs` deixa de fora os sites anteriores a 2018 (`--desde 2018`; site antigo não é referência atual), então a contagem que ele imprime é menor (ex.: 510 para cafeteria). Para ver todos: `--desde 0`.
- **O layout precisa encaixar no tema e no assunto:** cada site é comparado com o perfil de layout do tipo de página (vitrine de produto, portfólio, produto digital, institucional, editorial, evento): número de seções, quantidade de texto, imagens, tipo de hero e rolagem. Um site de café recebe referências de vitrine, não de painel de SaaS. Cada opção mostra **"por que encaixa"** (assunto + layout).
- Mostre **4 opções** e "Outro": **A, B, C** (variados) e **E recomendada** (primeira, "(Recomendado)", com justificativa em duas frases). **Outro** = o usuário digita um site, estilo ou ideia; rode `opcoes.mjs --sugestao "..."` e a busca ao vivo.
- **Links clicáveis:** escreva cada site como `[Nome](https://url)` **na mensagem**, antes da pergunta, e repita a URL na descrição de cada opção. Antes de mostrar, **abra as capturas** (`desktop.jpg`, `mobile.jpg`) e troque as que estiverem no preloader ou fracas. "Mostre outros" → `--excluir <slugs já mostrados>`.
- Sites sem layout medido aparecem marcados ("layout ainda não medido"): confira a captura com mais cuidado.

## Bloco 3 — Montagem do design (eu **sempre recomendo**; o usuário aceita, escolhe outra ou digita)
Em toda pergunta deste bloco a **primeira opção é "(Recomendado)"**, com o motivo em uma frase, ligada às respostas dos blocos 1 e 2.

**Mostre antes de perguntar (página visual).** A caixa de perguntas só mostra texto. Gere a página de escolhas e abra-a no navegador **antes** das perguntas de estilo e paleta: `node <skill>/scripts/escolhas.mjs --marca "<Marca>" --estilos "<rec>,<b>,<c>" --motivos "m1|m2|m3" --tema "<assunto>" --tom ambos --saida ./design/escolhas --servir 3170`. Ela mostra os 3 estilos sugeridos (fotos da base em `base-estilos/img/<estilo>/`, 3 por estilo, e a paleta de origem em quadradinhos) e as paletas propostas em quadradinhos com hex e uma prévia. Nas opções da pergunta, use as mesmas letras e números da página e **ponha os quadradinhos dentro da própria caixa**: ela só mostra texto, então cada cor vai como o emoji de quadrado mais próximo seguido do hex (ex.: label "C1 · ⬜⬛🟦 gelo + verde-glacial", descrição "⬜ fundo #f0f9f9 · ⬛ texto #111718 · 🟦 acento #0b7d82"). O `escolhas.mjs` imprime essas linhas prontas (e grava `quadradinhos.txt`). Pedido do usuário em 2026-11-30.

**Estilo.** Base: os 10 estilos de `references/base-estilos/` (antiga skill estilos-paletas-design). Sugira os **3 melhores** do ranking (`escolher-estilo.mjs`) com a **paleta de origem** de cada um (fundo, acento, texto, fonte). Opções: **estilo recomendado** · outros 2 estilos · **"você escolhe por mim"** · **Outro** (digitar; misturas só pela matriz de compatibilidade de `base-estilos/_SKILL-original.md`). Leia só o guia do estilo escolhido.

**Paleta.** Base: a paleta de origem do estilo escolhido e as geradas para o tema (3 escuras e 3 claras, contraste AA/AAA conferido). Opções: **paleta recomendada** (a do estilo ajustada ao tema) · alternativas (Assinatura, Contida, Ousada) no tom escolhido · **Outro** (o usuário escreve hex ou descreve, ex. "verde-musgo com creme"; rode `gerar-paleta.mjs --acento <graus>` e confira o contraste). As amostras visuais estão na página de escolhas (quadradinho de cada cor com o hex). Nenhuma opção cai nos looks de IA de [anti-cliches.md](anti-cliches.md) §1 nem repete a paleta de um site do registro ([identidade.md](identidade.md)). Pergunte o tom (escuro, claro ou ambos) se não estiver claro.

**3D (se houver).** Primeiro **peça imagens de referência do elemento** (fotos, links ou prints, de preferência em vários ângulos). Opções: **"Vou enviar as imagens"** (recomendado sempre que o objeto existe) · **"É um elemento inventado"** (personagem ou objeto de história, sem imagem na internet: peça descrição, esboço ou referências de estilo) · **"Procure você"** (pesquise referências abertas e mostre antes de usar). Depois siga o pipeline de [pipeline-3d.md](pipeline-3d.md): imagens molde, molde no Blender e elemento em Three.js com menos de 200 KB, com aprovação em cada etapa. Sempre sugira o **elemento-herói** do tema (`sugestao3d`): a experiência gira em torno dele. Recomende-o em **vídeo de IA** (caminho padrão); 3D em tempo real só se o usuário escolher ou a interação exigir (girar, arrastar, física).

**Cena de abertura (sempre).** Proponha 3 conceitos de transição surreal e ultrarrealista no formato **elemento + acontecimento impossível + quadro final = hero** ([abertura.md](abertura.md), tabela por tema), o recomendado primeiro. Opções: **conceito recomendado** · 2 alternativas · **Outro** (digitar). A barra de carga não é pergunta: é obrigatória, com a forma da marca.

**Scroll imersivo (sempre, logo depois da abertura).** Não é opcional: a pergunta é **qual** cena a rolagem conduz (o verificador reprova sem ela). Base: [scroll-avancado.md](scroll-avancado.md), com os 7 sites de referência (Era Residence, Rectangles FM, Zentry, Tenztan, The Art of Cinema, Diego Liv, Collab Capitolium) e os padrões medidos na base. Opções: **scroll recomendado** (pela tabela "A sugestão" de [scroll-avancado.md](scroll-avancado.md), que o `opcoes.mjs` já aplica: vídeo no scroll por padrão; pin + scrub com 3D em tempo real; pilha sticky em portfólio; clip-path preso em institucional) · 2 alternativas (pilha sticky, revelação por clip-path, vídeo ligado ao scroll, texto que acende, trilho horizontal) · **"você escolhe por mim"** · **Outro** (digitar). Mostre cada padrão com o link do site que o usa. Um scroll de assinatura por página.

**Molde do 3D e prévia do site.** Se houver 3D, as aprovações seguem esta ordem: imagens molde → molde no Blender (opcional) → elemento em Three.js → vídeo-prévia do site. Depois do molde, recomende com ou sem Blender e deixe o usuário escolher. Em cada uma, pergunte "o que precisa alterar?" até aprovar. Só então construa. Detalhes em [aprovacoes.md](aprovacoes.md) e [pipeline-3d.md](pipeline-3d.md).

## Regra permanente (não é pergunta)
Todo site usa componentes ou transições das plataformas (reactbits.dev, transitions.dev, naocodei.com; pinstack e tasteskill como referência), com o que veio de onde e a licença no relatório (`plataformas.md`). Nada de login, conta ou compra: itens PRO ficam com o usuário.

## Depois das escolhas
```bash
node <skill>/scripts/montar-brief.mjs --nome "<Marca>" --tema "<tema>" --adjetivos "a,b,c" --publico "..." --recursos "3d,scroll" [--ref3d "objeto=caminho"] --saida ./design
```
Registre no brief: resumo do sistema (bloco 1), sites escolhidos, stack, estilo, paleta (ids e hex), decisão de 3D; preencha `secoes[].referencia`, `componente` e `motion` (o estudo do passo 3 completa a referência por seção). **Valide o brief com o usuário antes de construir.**
