# site-premium-ux-ui

Skill para agentes de código que cria ou reajusta **sites imersivos**: experiência visual ultrarrealista guiada pela rolagem, com identidade própria e medida antes de entregar.

## O que todo site feito com ela tem
1. **Carga real** (barra com a forma da marca, até 2,5 s).
2. **Transição surreal e ultrarrealista** que termina no quadro do topo do site.
3. **Scroll imersivo:** vídeo de IA ligado à rolagem, com ritmo constante.
4. **Fecho** na ação principal.

Mais: identidade única por site, filtro contra a "cara de IA", escolhas visuais (fotos dos estilos e cores em quadradinhos) e vídeos que encolhem **sem perder qualidade**, com emendas medidas ([references/abertura.md](references/abertura.md), [references/revisao-final.md](references/revisao-final.md)).

## O que você precisa
- **Um agente** que rode comandos, edite arquivos e veja imagens. Testada no Claude Code.
- **Node 20+, Chrome ou Edge, playwright-core e ffmpeg com `libvmaf`.** `node scripts/preparar.mjs` confere; nada é instalado sem a sua permissão.
- **Um gerador de imagem e vídeo de IA** (por exemplo, Google Flow, com a sua conta e os seus créditos) ou outra plataforma onde você mesmo gere com os prompts da skill. **Sem gerador, o site não chega ao nível imersivo.**
- **Você:** escolher as opções, aprovar imagens, autorizar cada gasto e revisar.

## Instalar
```bash
git clone https://github.com/EuSouJoseAugusto/skills-pt-br
cp -r skills-pt-br/site-premium-ux-ui ~/.claude/skills/
cd ~/.claude/skills/site-premium-ux-ui && node scripts/preparar.mjs
```
Para um projeto só, copie para `.claude/skills/` dentro dele. Em outro agente, copie para onde ele lê instruções e aponte para o `SKILL.md`. Para uma instalação leve, apague `galeria/` e `teste-cego/` (cerca de 55 MB), que são exemplos.

## Usar
Peça um site em linguagem natural. O agente pergunta em 3 blocos (o sistema; sites de referência; estilo, paleta, cena de abertura e scroll), mostra uma página no navegador com as opções, pede aprovação da direção e das imagens, informa o custo antes de cada vídeo, constrói e passa pelos portões.

```
Use a skill site-premium-ux-ui para criar o site da "<marca>", <o que é> em <cidade>. Público: <quem>.
Três adjetivos: <a, b, c>. Não quero parecer: <x>. Ação principal: <y>.
Faça as perguntas, me mostre as opções e o custo dos vídeos antes de gerar.
```

## Portões
```bash
node scripts/verificar-site.mjs <url> --saida ./verificacao --projeto "<Marca>"   # 0 FAIL (kit base: mínimo 6 itens; exemplos e sites antigos: --sem-kit)
node scripts/continuidade-video.mjs <video.mp4> --saida ./revisao                   # cortes e tira de quadros (um plano só)
node scripts/revisar-video.mjs qualidade|emenda|ritmo ...                          # vídeos
```
Depois, a [revisão final](references/revisao-final.md), que é olhada. O Lighthouse (`--lighthouse`) roda uma vez, na entrega. O juiz independente é opcional.

## Pastas
| Pasta | Conteúdo |
|---|---|
| `SKILL.md` | o fluxo (comece por aqui) |
| `references/` | detalhe de cada passo; índice em [mapa-da-skill.md](references/mapa-da-skill.md) |
| `scripts/` | opções, paleta, brief, criador de projeto (com kit base), escolha de componentes da biblioteca, verificador, continuidade de vídeo, revisão de vídeo, juiz |
| `starters/` | projetos-base HTML+GSAP e Next+GSAP (com a abertura e o **kit base**) e 22 módulos (11 de gesto + kit 12–22) |
| `replica/` | protocolo para refazer um site de referência |
| `galeria/`, `teste-cego/` | exemplos antigos (opcionais) |

## Limites honestos
- **O resultado não é garantido.** Ele depende do agente, do gerador de vídeo e da revisão humana.
- **Último teste cego** (2026-11-30, agente limpo, sem gerador de vídeo): o site passou no verificador, com identidade própria, mas **não chegou ao nível imersivo**. Não há teste cego com vídeo gerado nem com outro agente ([references/teste-cego.md](references/teste-cego.md)).
- O verificador não julga beleza, originalidade nem se a transição é surreal, não mede contraste sobre vídeo e não testa celular real.
- Nenhum site da skill foi avaliado pelo júri do Awwwards.
- O acervo de referências com capturas não vai no repositório ([references/acervo-do-zero.md](references/acervo-do-zero.md)); sem ele, a skill usa um índice sem imagens.
