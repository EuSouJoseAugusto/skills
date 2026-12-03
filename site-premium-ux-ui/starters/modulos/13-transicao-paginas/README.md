# 13 · Transição entre páginas (kit base, `data-kit="transicao"`)

Item do **kit base obrigatório** ([references/kit-base.md](../../../references/kit-base.md)). Já entra em todo projeto do `criar-projeto.mjs`; desligue com `--sem-kit transicao`.

- **Uso:** Nada a colar. Liga uma vez por página (HTML) ou no `layout.js` (Next, com `router.push`).
- **Fonte:** biblioteca local `09-transicao-de-pagina/glyph-tile-wipe` (ideia) e "Page side-by-side" do transitions.dev; código próprio. Nada copiado de site de terceiros.
- **Acessibilidade:** cortina `aria-hidden`; não intercepta âncora, link externo, nova aba, download, teclas modificadoras nem `data-sem-transicao`. Movimento reduzido: navegação normal.
- **Peso:** ~1.6 KB minificado, sem dependências.
- **Armadilha:** Em site de uma página só ela não aparece (não há outra página); continua contando no kit e vale quando surgir a 2ª página (política de privacidade, case).

## Arquivos
- `modulo.js`: `iniciarTransicao(opções)` devolve `destruir()` (remove ouvintes, observadores, quadros de animação e o que criou no DOM).
- `modulo.css`: estilos com os tokens do projeto (`--text`, `--bg`, `--accent`, `--line`, `--gutter`).
- `modulo.html`: trecho para colar (quando o item precisa de marcação).
- `next.js`: componente cliente do Next (App Router) que liga o mesmo `modulo.js` no `useEffect` e chama `destruir()` ao desmontar. Copie `modulo.js` e `next.js` para a mesma pasta de `components/`.

## HTML
```js
import './kit/transicao.css';
import { iniciarTransicao } from './kit/transicao.js';
const destruir = iniciarTransicao();
```
Teste: `node ../testar-todos.mjs _kit-exemplo` (exemplo com os 11 itens juntos).
