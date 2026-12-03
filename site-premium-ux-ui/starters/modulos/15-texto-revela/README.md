# 15 · Texto que se revela ao rolar (kit base, `data-kit="revela"`)

Item do **kit base obrigatório** ([references/kit-base.md](../../../references/kit-base.md)). Já entra em todo projeto do `criar-projeto.mjs`; desligue com `--sem-kit revela`.

- **Uso:** `data-kit="revela"` em um parágrafo grande (manifesto). Um por página.
- **Fonte:** Scroll Reveal (reactbits.dev) e `05-revelacao-de-texto/serif-accent-statement` (biblioteca local); código próprio com GSAP. Nada copiado de site de terceiros.
- **Acessibilidade:** opacidade mínima .5 (texto grande ≥ 3:1 mesmo apagado). Movimento reduzido: texto inteiro.
- **Peso:** ~0.8 KB minificado + GSAP (já no projeto-base).
- **Armadilha:** Não use em texto pequeno: a meia-opacidade derruba o contraste.

## Arquivos
- `modulo.js`: `iniciarRevela(opções)` devolve `destruir()` (remove ouvintes, observadores, quadros de animação e o que criou no DOM).
- `modulo.css`: estilos com os tokens do projeto (`--text`, `--bg`, `--accent`, `--line`, `--gutter`).
- `modulo.html`: trecho para colar (quando o item precisa de marcação).
- `next.js`: componente cliente do Next (App Router) que liga o mesmo `modulo.js` no `useEffect` e chama `destruir()` ao desmontar. Copie `modulo.js` e `next.js` para a mesma pasta de `components/`.

## HTML
```js
import './kit/revela.css';
import { iniciarRevela } from './kit/revela.js';
const destruir = iniciarRevela();
```
Teste: `node ../testar-todos.mjs _kit-exemplo` (exemplo com os 11 itens juntos).
