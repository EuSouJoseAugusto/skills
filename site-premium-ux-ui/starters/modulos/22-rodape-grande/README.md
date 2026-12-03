# 22 · Rodapé grande (kit base, `data-kit="rodape"`)

Item do **kit base obrigatório** ([references/kit-base.md](../../../references/kit-base.md)). Já entra em todo projeto do `criar-projeto.mjs`; desligue com `--sem-kit rodape`.

- **Uso:** `data-kit="rodape"` no `<footer>` e a classe `kit-rodape-palavra` na marca.
- **Fonte:** `10-cta-e-footer/notched-panel-footer` (biblioteca local) e rodapés tipográficos premiados; código próprio. Nada copiado de site de terceiros.
- **Acessibilidade:** palavra com `aria-label`, letras `aria-hidden`; link "Voltar ao topo" com foco visível. Movimento reduzido: palavra pronta.
- **Peso:** ~1.2 KB minificado, sem dependências.
- **Armadilha:** Palavra longa (> 12 letras) fica baixa: use a sigla ou a marca curta.

## Arquivos
- `modulo.js`: `iniciarRodapeGrande(opções)` devolve `destruir()` (remove ouvintes, observadores, quadros de animação e o que criou no DOM).
- `modulo.css`: estilos com os tokens do projeto (`--text`, `--bg`, `--accent`, `--line`, `--gutter`).
- `modulo.html`: trecho para colar (quando o item precisa de marcação).
- `next.js`: componente cliente do Next (App Router) que liga o mesmo `modulo.js` no `useEffect` e chama `destruir()` ao desmontar. Copie `modulo.js` e `next.js` para a mesma pasta de `components/`.

## HTML
```js
import './kit/rodape.css';
import { iniciarRodapeGrande } from './kit/rodape.js';
const destruir = iniciarRodapeGrande();
```
Teste: `node ../testar-todos.mjs _kit-exemplo` (exemplo com os 11 itens juntos).
