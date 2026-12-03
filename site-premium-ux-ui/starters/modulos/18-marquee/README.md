# 18 · Marquee (kit base, `data-kit="marquee"`)

Item do **kit base obrigatório** ([references/kit-base.md](../../../references/kit-base.md)). Já entra em todo projeto do `criar-projeto.mjs`; desligue com `--sem-kit marquee`.

- **Uso:** Uma faixa por página com itens reais (serviços, lugares, clientes).
- **Fonte:** Scroll Velocity / Logo Loop (reactbits.dev); código próprio. Nada copiado de site de terceiros.
- **Acessibilidade:** clones `aria-hidden` e fora do Tab; pausa no hover, no foco e fora da tela; botão "Pausar faixa" aparece no foco do teclado (WCAG 2.2.2). Movimento reduzido: faixa parada, quebra em linhas.
- **Peso:** ~1.3 KB minificado, sem dependências.
- **Armadilha:** Não use emoji como separador (o verificador conta emoji).

## Arquivos
- `modulo.js`: `iniciarMarquee(opções)` devolve `destruir()` (remove ouvintes, observadores, quadros de animação e o que criou no DOM).
- `modulo.css`: estilos com os tokens do projeto (`--text`, `--bg`, `--accent`, `--line`, `--gutter`).
- `modulo.html`: trecho para colar (quando o item precisa de marcação).
- `next.js`: componente cliente do Next (App Router) que liga o mesmo `modulo.js` no `useEffect` e chama `destruir()` ao desmontar. Copie `modulo.js` e `next.js` para a mesma pasta de `components/`.

## HTML
```js
import './kit/marquee.css';
import { iniciarMarquee } from './kit/marquee.js';
const destruir = iniciarMarquee();
```
Teste: `node ../testar-todos.mjs _kit-exemplo` (exemplo com os 11 itens juntos).
