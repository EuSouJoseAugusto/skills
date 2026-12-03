# Kit base obrigatório (acabamento nível Awwwards / One Page Love)

**Por que existe:** os sites da skill saíam com a estrutura certa e sem os componentes que todo site premiado tem. Os 11 itens abaixo aparecem juntos, em proporções diferentes, nos premiados do acervo (cursor próprio, marquee, preloader com número, títulos por linha, rodapé tipográfico...). Oito deles **já entram em todo projeto** do `criar-projeto.mjs`; **cursor próprio, grão e linhas de grid** ficam fora do padrão, porque são assinatura rara nos premiados (cursor customizado em 13% da base, [padroes-ux.md](padroes-ux.md)) e o princípio é um gesto só: entram com `--com-kit` quando o conceito pede. O verificador conta os itens e **reprova com menos de 4** (`kit-incompleto`).

Regra de ouro: o kit é a **base**, não a identidade. Ele dá o acabamento mínimo; a assinatura do site continua sendo o gesto do `DIRECAO.md` e o efeito medido na referência (abaixo, "Efeito de assinatura"). Ajuste cada item aos tokens (`--text`, `--bg`, `--accent`, `--line`, `--gutter`, `--font-display`) e ao ritmo do site: o kit não pode deixar todos os sites iguais.

## Os 11 itens
| Item (`data-kit`) | Módulo | Fonte | Acessibilidade | Peso |
|---|---|---|---|---|
| Preloader com contador (`preloader-contador`) | `12-preloader-contador` | biblioteca local `odometer-counter-preloader` (ideia); código próprio. Lê o progresso **real** da barra do módulo 10 | número `aria-hidden`; fala o `role=progressbar` da abertura; reduzido: troca sem giro | ~1,2 KB |
| Transição entre páginas (`transicao`) | `13-transicao-paginas` | biblioteca `glyph-tile-wipe` + "Page side-by-side" (transitions.dev); código próprio | não intercepta âncora, externo, nova aba, download, Ctrl/Cmd; reduzido: navegação normal | ~1,6 KB |
| Split-text nos títulos (`split`) | `14-split-titulos` | GSAP SplitText (grátis desde 3.13) / Split Text (reactbits.dev) | `aria: auto` (lê o título inteiro); reduzido: não divide | ~0,9 KB + GSAP |
| Texto que se revela ao rolar (`revela`) | `15-texto-revela` | Scroll Reveal (reactbits.dev), biblioteca `serif-accent-statement` | opacidade mínima .5 (≥ 3:1); reduzido: texto inteiro | ~0,8 KB + GSAP |
| Botão magnético (`magnetico`) | `16-botao-magnetico` | Magnet (reactbits.dev); código próprio | só mouse; foco visível 2 px; hover troca para o par texto/fundo | ~1,1 KB |
| Cursor próprio (`cursor`) | `17-cursor-proprio` | biblioteca `cursor-label-bubble`, Target Cursor (reactbits.dev); versão leve do módulo 06 | **só `pointer: fine` + `hover: hover`**; cursor do sistema continua visível; reduzido: desligado | ~1,4 KB |
| Marquee (`marquee`) | `18-marquee` | Scroll Velocity / Logo Loop (reactbits.dev); código próprio | clones `aria-hidden` fora do Tab; pausa no hover/foco/fora da tela; botão "Pausar faixa" no foco (WCAG 2.2.2); reduzido: parado | ~1,3 KB |
| Lista com imagem no hover (`lista-imagem`) | `19-lista-imagem-hover` | Flowing Menu / Image Trail (reactbits.dev); código próprio | imagem decorativa (`alt=""`); teclado mostra a imagem da linha em foco; toque não usa imagem flutuante | ~1,6 KB |
| Textura de grão (`grao`) | `20-textura-grao` | Noise (reactbits.dev); ladrilho de 128 px gerado uma vez | só visual; **nunca camada fixa nem blend** (custo medido) | ~0,6 KB |
| Linhas de grid e medição (`grid`) | `21-linhas-grid` | biblioteca `indexed-section-frame`; código próprio | `aria-hidden`; régua com número de 12 px; reduzido: linhas prontas | ~1,2 KB |
| Rodapé grande (`rodape`) | `22-rodape-grande` | biblioteca `notched-panel-footer`; código próprio | palavra com `aria-label`, letras `aria-hidden`; "Voltar ao topo" com foco | ~1,2 KB |

Total ≈ 13 KB sem GSAP (que o projeto-base já tem). Todos devolvem `destruir()`: removem ouvintes, observadores, quadros de animação e o que criaram no DOM (no Next, chamado ao desmontar e a cada troca de rota).

## Como entra no projeto
- `criar-projeto.mjs` copia os módulos e liga os 8 do padrão (`kit.json`, itens sem `"padrao": false`): HTML em `src/kit/` (`iniciarKit()` no `main.js`); Next em `components/kit/`, `components/Kit.js` (itens globais uma vez, itens da página a cada rota) e `app/kit.css`.
- Desligar item por item: `--sem-kit marquee` (ou `tudo`); ligar os de assinatura: `--com-kit cursor,grao,grid`. Ficou abaixo de 4? Registre o motivo em `design/DECISOES.md`; o verificador reprova.
- Só o kit, num projeto que já existe: `node <skill>/scripts/kit.mjs --stack html|next --saida ./site [--sem-kit ...]` e cole a marcação dos `modulo.html` (faixa, índice, rodapé).
- Lista dos ids: `node <skill>/scripts/kit.mjs --listar`.

## Escolher a versão de cada item para o site
O kit traz a versão neutra. Para cada seção, `escolher-componentes.mjs` sugere **um componente da biblioteca local** (preloader, menu, hero, revelação, cards, CTA, rodapé) a partir do tipo de site e das referências escolhidas, e grava em `brief.json > secoes[].componente`. Quando o componente sugerido cobre o mesmo papel de um item do kit (ex.: `odometer-counter-preloader` para o contador), use o da biblioteca e mantenha o `data-kit` do item no elemento, para o verificador contar.
```bash
node <skill>/scripts/escolher-componentes.mjs --tipo vitrine --referencias "lusion.co,locomotive.ca" --brief design/brief.json --stack html
```

## Efeito de assinatura (obrigatório, um só)
Depois do estudo de referências (passo 3) e antes de construir: escolha **um** efeito da referência eleita (o hero que se monta, a transição, o hover da lista, o cursor) e meça-o com a skill **`reanimate`** (quadros, tempos, curva, sequência). Adapte ao site novo com os tokens e o conteúdo próprios; não copie código, texto, imagem, marca nem fonte paga. Registre em `design/DIRECAO.md`: efeito, referência, números medidos (duração, atraso, curva) e o que mudou. Sem `reanimate`, meça à mão: grave a tela, conte os quadros e anote a duração e a curva.

## Fontes gratuitas, cada uma no seu papel
| Fonte | Papel | Regra |
|---|---|---|
| Biblioteca local (`biblioteca-componentes`) | componentes de seção | primeira escolha (via `escolher-componentes.mjs`) |
| naocodei.com ([catálogo](../../referencias-ui/catalogo-naocodei.md)) | motion em CSS/JS puro | um efeito por necessidade |
| React Bits ([componentes-plataformas.md](componentes-plataformas.md)) | referência de efeitos | adaptar, não colar |
| Animista ([catalogo-animista.md](catalogo-animista.md)) | keyframes CSS curtos (entrada, atenção) | 1 ou 2 por site, nunca no lugar do gesto |
| Phosphor Icons ([icones-e-funcionais.md](icones-e-funcionais.md)) | ícones | **um peso por site**; ícone não substitui imagem |
| shadcn/ui ([icones-e-funcionais.md](icones-e-funcionais.md)) | só componentes funcionais (diálogo, abas, formulário, seletor) | sempre reestilizado; o visual padrão é look proibido ([anti-cliches.md](anti-cliches.md)) |

## O que o verificador confere (passo 5)
- `kit-incompleto` (FAIL): menos de 4 itens, contando `data-kit` e detecção no DOM (cursor que segue o mouse, faixa animada, títulos divididos, cortina de transição, rodapé tipográfico...). Item declarado que não funciona sai da conta (`kit-sem-efeito`, WARN).
- `hover-morto` / `foco-invisivel`: botões e links precisam mudar no hover e mostrar foco no Tab.
- `sem-transicao-paginas` (FAIL): o site tem outra página e não tem transição.
- `escala-tipografica`: h1 ≥ 2,5× o corpo (alvo 4×), h1 > h2 > corpo.
- Folha lado a lado com a referência: `--referencia <slug do acervo ou pasta/imagem>` grava `lado-a-lado.jpg`.
