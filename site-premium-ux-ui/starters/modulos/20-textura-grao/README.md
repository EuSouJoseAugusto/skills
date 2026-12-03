# 20 · Textura de grão (kit base, `data-kit="grao"`)

Item do **kit base obrigatório** ([references/kit-base.md](../../../references/kit-base.md)). Já entra em todo projeto do `criar-projeto.mjs`; desligue com `--sem-kit grao`.

- **Uso:** Nada a colar (marca o `<body>`). Só uma seção: `iniciarGrao({ alvo })`.
- **Fonte:** Noise (reactbits.dev); código próprio (ladrilho de 128 px gerado uma vez). Nada copiado de site de terceiros.
- **Acessibilidade:** puramente visual (`pointer-events: none`), não afeta contraste medido.
- **Peso:** ~0.6 KB minificado, sem dependências.
- **Armadilha:** Nunca `position: fixed` em tela cheia nem `mix-blend-mode`: custo medido de ~2 s no celular (o verificador avisa).

## Arquivos
- `modulo.js`: `iniciarGrao(opções)` devolve `destruir()` (remove ouvintes, observadores, quadros de animação e o que criou no DOM).
- `modulo.css`: estilos com os tokens do projeto (`--text`, `--bg`, `--accent`, `--line`, `--gutter`).
- `modulo.html`: trecho para colar (quando o item precisa de marcação).
- `next.js`: componente cliente do Next (App Router) que liga o mesmo `modulo.js` no `useEffect` e chama `destruir()` ao desmontar. Copie `modulo.js` e `next.js` para a mesma pasta de `components/`.

## HTML
```js
import './kit/grao.css';
import { iniciarGrao } from './kit/grao.js';
const destruir = iniciarGrao();
```
Teste: `node ../testar-todos.mjs _kit-exemplo` (exemplo com os 11 itens juntos).
