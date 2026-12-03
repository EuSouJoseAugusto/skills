# 16 · Botão magnético (kit base, `data-kit="magnetico"`)

Item do **kit base obrigatório** ([references/kit-base.md](../../../references/kit-base.md)). Já entra em todo projeto do `criar-projeto.mjs`; desligue com `--sem-kit magnetico`.

- **Uso:** `data-kit="magnetico"` na ação principal (1 ou 2 por página), com o texto dentro de `.kit-magnetico-texto`.
- **Fonte:** Magnet (reactbits.dev); código próprio. Nada copiado de site de terceiros.
- **Acessibilidade:** só com mouse; foco visível (`outline` 2 px); no hover o fundo vira a cor do texto e o texto a do fundo (par com contraste garantido).
- **Peso:** ~1.1 KB minificado, sem dependências.
- **Armadilha:** Botão com `overflow: visible` mostra o preenchimento vazando: o módulo já põe `overflow: hidden`.

## Arquivos
- `modulo.js`: `iniciarMagnetico(opções)` devolve `destruir()` (remove ouvintes, observadores, quadros de animação e o que criou no DOM).
- `modulo.css`: estilos com os tokens do projeto (`--text`, `--bg`, `--accent`, `--line`, `--gutter`).
- `modulo.html`: trecho para colar (quando o item precisa de marcação).
- `next.js`: componente cliente do Next (App Router) que liga o mesmo `modulo.js` no `useEffect` e chama `destruir()` ao desmontar. Copie `modulo.js` e `next.js` para a mesma pasta de `components/`.

## HTML
```js
import './kit/magnetico.css';
import { iniciarMagnetico } from './kit/magnetico.js';
const destruir = iniciarMagnetico();
```
Teste: `node ../testar-todos.mjs _kit-exemplo` (exemplo com os 11 itens juntos).
