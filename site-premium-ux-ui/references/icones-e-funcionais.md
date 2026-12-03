# Ícones (Phosphor) e componentes funcionais (shadcn/ui)

Conferido em 2026-12-01 nas páginas oficiais. Cada fonte tem **um papel**; fora dele, não entra.

## Phosphor Icons: ícones, um peso por site
- **Licença:** MIT (conferido em `https://github.com/phosphor-icons/react`, arquivo `LICENSE`: "MIT License, Copyright (c) 2020 Phosphor Icons"). Uso comercial livre; mantenha o aviso de licença no pacote (o npm já leva).
- **Pacotes:** `@phosphor-icons/react` (React/Next) e `@phosphor-icons/web` (HTML puro, por classe `ph ph-<nome>`). Instalar é decisão do usuário: peça autorização antes de `npm i` num projeto dele.
- **Pesos:** `thin`, `light`, `regular`, `bold`, `fill`, `duotone`. **Regra da skill: um peso só por site**, escolhido pelo estilo (fino e editorial → `thin`/`light`; brutalista → `bold`; nunca misture `fill` com `light`).
- **Peso global no Next:** `IconContext.Provider value={{ weight: 'light', size: 20 }}` num componente cliente acima dos ícones (conferido no README oficial). Em Server Component, importe de `@phosphor-icons/react/ssr` e passe `weight` em cada ícone (a variante SSR não lê o contexto).
- **Peso do pacote:** importe ícone por ícone (`import { ArrowUpRightIcon } from '@phosphor-icons/react'`) e, no Next, ponha `experimental.optimizePackageImports: ['@phosphor-icons/react']` no `next.config.mjs` (recomendação do README).
- **Onde usar:** seta de link, botão de menu/fechar, play/pausa, setas de carrossel, redes sociais no rodapé. **Onde não usar:** no lugar de imagem, foto ou ilustração do tema, nem em fileira de 3–4 cards "ícone + título + frase" (sinal de cara de IA que o verificador mede).
- **Acessibilidade:** ícone decorativo com `aria-hidden="true"`; ícone sozinho num botão pede `aria-label` no botão. Tamanho ≥ 20 px; alvo do botão ≥ 44 px.

## shadcn/ui: só componentes funcionais, sempre reestilizados
- **Licença:** MIT (conferido em `https://github.com/shadcn-ui/ui`, `LICENSE.md`: "MIT License, Copyright (c) 2023 shadcn"). O código é copiado para o projeto (não é dependência fechada).
- **Papel:** a parte **funcional e acessível** de peças que dão trabalho fazer certo: `Dialog`/`Sheet` (menu de tela cheia, modal), `Accordion` (FAQ), `Tabs`, `Select`, `Form` + validação, `Toast`/`Sonner` (confirmação de envio), `Command` (busca). Eles trazem foco preso, Esc, `aria-*` e teclado das primitivas Radix.
- **Só em Next/React com Tailwind.** Em HTML puro, use `<dialog>`, `<details>` e `popover` nativos.
- **Reestilize sempre:** troque os tokens (`--background`, `--foreground`, `--primary`, `--muted-foreground`, `--border`, `--ring`, `--radius`) pelos do `tokens.css` do site; fonte, raio, sombra e animação do projeto. O tema é por variáveis CSS (`tailwind.cssVariables: true`, padrão; conferido em `https://ui.shadcn.com/docs/theming`).
- **Look proibido:** o visual padrão (cinza neutro sem matiz, raio de ~0,6 rem em tudo, borda cinza-clara de 1 px, sombra `sm`, botão preto/branco, Inter/Geist). Está em [anti-cliches.md](anti-cliches.md) e o verificador mede (`look-shadcn-padrao`).
- **Não use** os blocos prontos de página (hero, pricing, dashboard) como layout: são exatamente o "site média".

## O que não foi conferido
- Os valores exatos do tema padrão do shadcn (`oklch` de `--primary` etc.) não aparecem na página de tema lida; o detector usa o padrão conhecido (neutros sem croma, `--radius` 0,5–0,625 rem) e pode errar em temas parecidos.
- Tamanho final do pacote Phosphor no bundle de cada projeto: meça no build.
