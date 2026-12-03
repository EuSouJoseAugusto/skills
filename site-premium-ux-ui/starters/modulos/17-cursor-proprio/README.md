# 17 · Cursor próprio (só pointer: fine) (kit base, `data-kit="cursor"`)

Item do **kit base obrigatório** ([references/kit-base.md](../../../references/kit-base.md)). Já entra em todo projeto do `criar-projeto.mjs`; desligue com `--sem-kit cursor`.

- **Uso:** Nada a colar. Rótulo: `data-cursor="Ver"`; esconder: `data-cursor="ocultar"`.
- **Fonte:** versão leve do módulo 06 (sem GSAP); `02-cursor-customizado/cursor-label-bubble` (biblioteca local) e Target Cursor (reactbits.dev). Nada copiado de site de terceiros.
- **Acessibilidade:** só com `pointer: fine` e `hover: hover`; o cursor do sistema continua visível (`esconderNativo: false`). Movimento reduzido: desligado.
- **Peso:** ~1.4 KB minificado, sem dependências.
- **Armadilha:** Não use o 06 e o 17 juntos.

## Arquivos
- `modulo.js`: `iniciarCursorProprio(opções)` devolve `destruir()` (remove ouvintes, observadores, quadros de animação e o que criou no DOM).
- `modulo.css`: estilos com os tokens do projeto (`--text`, `--bg`, `--accent`, `--line`, `--gutter`).
- `modulo.html`: trecho para colar (quando o item precisa de marcação).
- `next.js`: componente cliente do Next (App Router) que liga o mesmo `modulo.js` no `useEffect` e chama `destruir()` ao desmontar. Copie `modulo.js` e `next.js` para a mesma pasta de `components/`.

## HTML
```js
import './kit/cursor.css';
import { iniciarCursorProprio } from './kit/cursor.js';
const destruir = iniciarCursorProprio();
```
Teste: `node ../testar-todos.mjs _kit-exemplo` (exemplo com os 11 itens juntos).
