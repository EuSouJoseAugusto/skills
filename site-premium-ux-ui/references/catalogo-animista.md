# Catálogo curto do Animista (keyframes CSS)

**Licença conferida em 2026-12-01** em https://animista.net/faq (seção "License"): *todo CSS gerado pelo Animista é grátis para uso pessoal e comercial, sob a licença FreeBSD* (Copyright 2017 Ana Travas). A FreeBSD (BSD de 2 cláusulas) pede manter o aviso de copyright e a licença junto do código redistribuído: ponha no topo do CSS `/* Animista.net, Ana Travas, licença FreeBSD */`.

**Papel no kit:** keyframes curtos para **entrada de peça pequena e atenção pontual** (selo, número, ícone, aviso de formulário). **Não** substituem o gesto da seção nem o efeito de assinatura, e **não** vão em todo bloco ("fade-up igual em cada bloco" é sinal de cara de IA, [anti-cliches.md](anti-cliches.md)). Use 1 ou 2 por site.

**Como usar:** gere o original em `https://animista.net/play/<categoria>/<grupo>/<nome>` (ajuste duração e curva lá) ou use a versão curta abaixo, escrita no mesmo formato (nome, propriedade e intenção iguais; valores próprios, prontos para os tokens). Sempre com `prefers-reduced-motion`:
```css
@media (prefers-reduced-motion: reduce) { [class*="anim-"] { animation: none !important; } }
```

| Nome (Animista) | Categoria | Quando usar | Keyframes (versão curta) |
|---|---|---|---|
| `scale-in-center` | entrances | selo, número, botão que surge | `from { transform: scale(0); opacity: 1 } to { transform: scale(1) }` |
| `scale-up-center` | basic | ênfase de um card ao entrar | `from { transform: scale(.5) } to { transform: scale(1) }` |
| `slide-in-bottom` | entrances | aviso, toast, barra de cookies | `from { transform: translateY(1000px); opacity: 0 } to { transform: none; opacity: 1 }` |
| `slide-in-blurred-bottom` | entrances | título curto de cartão | `from { transform: translateY(1000px) scaleY(2.5) scaleX(.2); filter: blur(40px); opacity: 0 } to { transform: none; filter: blur(0); opacity: 1 }` |
| `slide-in-elliptic-top-fwd` | entrances | objeto do hero que "cai" na cena | `from { transform: translateY(-600px) rotateX(-30deg) scale(0); opacity: 0 } to { transform: none; opacity: 1 }` |
| `fade-in` | entrances | troca de imagem, legenda | `from { opacity: 0 } to { opacity: 1 }` |
| `fade-in-fwd` | entrances | painel que se aproxima | `from { transform: translateZ(-80px); opacity: 0 } to { transform: translateZ(0); opacity: 1 }` |
| `puff-in-center` | entrances | logo de cliente, prêmio | `from { transform: scale(2); filter: blur(4px); opacity: 0 } to { transform: scale(1); filter: blur(0); opacity: 1 }` |
| `flip-in-hor-bottom` | entrances | carta que vira (configurador) | `from { transform: rotateX(80deg); opacity: 0 } to { transform: rotateX(0); opacity: 1 }` |
| `swing-in-top-fwd` | entrances | etiqueta pendurada | `from { transform: rotateX(-100deg); transform-origin: top; opacity: 0 } to { transform: rotateX(0); transform-origin: top; opacity: 1 }` |
| `text-focus-in` | text | palavra de destaque, número grande | `from { filter: blur(12px); opacity: 0 } to { filter: blur(0); opacity: 1 }` |
| `tracking-in-expand` | text | rótulo curto (marca, capítulo) | `0% { letter-spacing: -.5em; opacity: 0 } 40% { opacity: .6 } 100% { opacity: 1 }` |
| `tracking-in-contract` | text | título curto de seção | `0% { letter-spacing: 1em; opacity: 0 } 40% { opacity: .6 } 100% { letter-spacing: normal; opacity: 1 }` |
| `focus-in-expand` | text | assinatura do rodapé | `0% { letter-spacing: -.5em; filter: blur(12px); opacity: 0 } 100% { filter: blur(0); opacity: 1 }` |
| `kenburns-top` | background | foto de fundo parada que precisa de vida | `from { transform: scale(1) translateY(0); transform-origin: 50% 16% } to { transform: scale(1.25) translateY(-15px); transform-origin: top }` |
| `shake-horizontal` | attention | campo inválido do formulário | `0%,100% { transform: translateX(0) } 10%,30%,50%,70% { transform: translateX(-10px) } 20%,40%,60% { transform: translateX(10px) } 80% { transform: translateX(8px) } 90% { transform: translateX(-8px) }` |
| `heartbeat` | attention | um ícone que pede ação (uma vez, não em laço) | `from { transform: scale(1) } 10% { transform: scale(.91) } 17% { transform: scale(.98) } 33% { transform: scale(.87) } 45% { transform: scale(1) }` |
| `jello-horizontal` | attention | confirmação divertida (marca jovem) | `0%,100% { transform: scale3d(1,1,1) } 30% { transform: scale3d(1.25,.75,1) } 40% { transform: scale3d(.75,1.25,1) } 50% { transform: scale3d(1.15,.85,1) } 65% { transform: scale3d(.95,1.05,1) } 75% { transform: scale3d(1.05,.95,1) }` |
| `blink-1` | attention | cursor de digitação discreto | `0%,50%,100% { opacity: 1 } 25%,75% { opacity: .2 }` |

**Cuidados:**
- `filter: blur` anima caro: use só em peça pequena (< 30% da tela), nunca em vídeo ou seção inteira (o verificador avisa efeito caro).
- Em elemento que o GSAP também anima, escolha um dos dois (CSS e GSAP no mesmo elemento deixam vãos, teste cego rodada 4).
- Atenção (`shake`, `heartbeat`, `jello`) roda **uma vez** e em resposta ao usuário; laço infinito distrai e falha a WCAG 2.2.2.
