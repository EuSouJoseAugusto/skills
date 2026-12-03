# 19 · Lista com imagem no hover (kit base, `data-kit="lista-imagem"`)

Item do **kit base obrigatório** ([references/kit-base.md](../../../references/kit-base.md)). Já entra em todo projeto do `criar-projeto.mjs`; desligue com `--sem-kit lista-imagem`.

- **Uso:** Lista de projetos/produtos: cada link com `data-imagem="img/x.webp"`.
- **Fonte:** Flowing Menu / Image Trail (reactbits.dev) e listas de portfólio premiadas; código próprio. Nada copiado de site de terceiros.
- **Acessibilidade:** imagem decorativa (`alt=""`, `aria-hidden`); teclado mostra a imagem ao lado da linha em foco; toque não mostra imagem flutuante. Alvo ≥ 44 px.
- **Peso:** ~1.6 KB minificado, sem dependências.
- **Armadilha:** Imagens grandes travam o hover: WebP 4:5 até ~120 KB.

## Arquivos
- `modulo.js`: `iniciarListaImagem(opções)` devolve `destruir()` (remove ouvintes, observadores, quadros de animação e o que criou no DOM).
- `modulo.css`: estilos com os tokens do projeto (`--text`, `--bg`, `--accent`, `--line`, `--gutter`).
- `modulo.html`: trecho para colar (quando o item precisa de marcação).
- `next.js`: componente cliente do Next (App Router) que liga o mesmo `modulo.js` no `useEffect` e chama `destruir()` ao desmontar. Copie `modulo.js` e `next.js` para a mesma pasta de `components/`.

## HTML
```js
import './kit/lista-imagem.css';
import { iniciarListaImagem } from './kit/lista-imagem.js';
const destruir = iniciarListaImagem();
```
Teste: `node ../testar-todos.mjs _kit-exemplo` (exemplo com os 11 itens juntos).
