# 14 · Split-text nos títulos (kit base, `data-kit="split"`)

Item do **kit base obrigatório** ([references/kit-base.md](../../../references/kit-base.md)). Já entra em todo projeto do `criar-projeto.mjs`; desligue com `--sem-kit split`.

- **Uso:** `data-kit="split"` em cada `h2` de seção (o `h1` do hero já entra por CSS).
- **Fonte:** GSAP SplitText (grátis, licença "no charge" da GSAP/Webflow) e Split Text do reactbits.dev. Nada copiado de site de terceiros.
- **Acessibilidade:** SplitText `aria: auto` (o título é lido inteiro). Movimento reduzido: não divide.
- **Peso:** ~0.9 KB minificado + GSAP (já no projeto-base).
- **Armadilha:** Ponha `data-entrada="nenhuma"` no mesmo título (CSS e GSAP no mesmo elemento deixam vãos, teste cego rodada 4).

## Arquivos
- `modulo.js`: `iniciarSplit(opções)` devolve `destruir()` (remove ouvintes, observadores, quadros de animação e o que criou no DOM).
- `modulo.css`: estilos com os tokens do projeto (`--text`, `--bg`, `--accent`, `--line`, `--gutter`).
- `modulo.html`: trecho para colar (quando o item precisa de marcação).
- `next.js`: componente cliente do Next (App Router) que liga o mesmo `modulo.js` no `useEffect` e chama `destruir()` ao desmontar. Copie `modulo.js` e `next.js` para a mesma pasta de `components/`.

## HTML
```js
import './kit/split.css';
import { iniciarSplit } from './kit/split.js';
const destruir = iniciarSplit();
```
Teste: `node ../testar-todos.mjs _kit-exemplo` (exemplo com os 11 itens juntos).
