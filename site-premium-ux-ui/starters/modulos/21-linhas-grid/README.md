# 21 · Linhas de grid e medição (kit base, `data-kit="grid"`)

Item do **kit base obrigatório** ([references/kit-base.md](../../../references/kit-base.md)). Já entra em todo projeto do `criar-projeto.mjs`; desligue com `--sem-kit grid`.

- **Uso:** Nada a colar. Alinhe o layout às mesmas colunas (12 no desktop, 4 no celular) e ao `--gutter`.
- **Fonte:** `11-outros/indexed-section-frame` (biblioteca local) e grades à vista de estúdios premiados; código próprio. Nada copiado de site de terceiros.
- **Acessibilidade:** `aria-hidden`, `pointer-events: none`; régua com número de 12 px na cor do texto. Movimento reduzido: linhas prontas.
- **Peso:** ~1.2 KB minificado, sem dependências.
- **Armadilha:** Linhas fortes demais brigam com o conteúdo: deixe a cor em `--line` e opacidade baixa.

## Arquivos
- `modulo.js`: `iniciarLinhasGrid(opções)` devolve `destruir()` (remove ouvintes, observadores, quadros de animação e o que criou no DOM).
- `modulo.css`: estilos com os tokens do projeto (`--text`, `--bg`, `--accent`, `--line`, `--gutter`).
- `modulo.html`: trecho para colar (quando o item precisa de marcação).
- `next.js`: componente cliente do Next (App Router) que liga o mesmo `modulo.js` no `useEffect` e chama `destruir()` ao desmontar. Copie `modulo.js` e `next.js` para a mesma pasta de `components/`.

## HTML
```js
import './kit/grid.css';
import { iniciarLinhasGrid } from './kit/grid.js';
const destruir = iniciarLinhasGrid();
```
Teste: `node ../testar-todos.mjs _kit-exemplo` (exemplo com os 11 itens juntos).
