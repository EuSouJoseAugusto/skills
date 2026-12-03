# 12 · Preloader com contador (kit base, `data-kit="preloader-contador"`)

Item do **kit base obrigatório** ([references/kit-base.md](../../../references/kit-base.md)). Já entra em todo projeto do `criar-projeto.mjs`; desligue com `--sem-kit preloader-contador`.

- **Uso:** Dentro da `.abertura-carga` do módulo 10, no lugar do `.abertura-num` (o `criar-projeto.mjs` já troca). Lê o `aria-valuenow` da barra real; sem abertura, mede imagens + fontes.
- **Fonte:** biblioteca local `01-preloader/odometer-counter-preloader` (ideia; código próprio). Nada copiado de site de terceiros.
- **Acessibilidade:** o número é `aria-hidden`; quem fala é o `role=progressbar` da abertura. Movimento reduzido: dígitos trocam sem giro.
- **Peso:** ~1.2 KB minificado, sem dependências.
- **Armadilha:** Não escreva no `.abertura-num` e no contador ao mesmo tempo: o `abertura.js` sobrescreve o texto do `.abertura-num`.

## Arquivos
- `modulo.js`: `iniciarPreloaderContador(opções)` devolve `destruir()` (remove ouvintes, observadores, quadros de animação e o que criou no DOM).
- `modulo.css`: estilos com os tokens do projeto (`--text`, `--bg`, `--accent`, `--line`, `--gutter`).
- `modulo.html`: trecho para colar (quando o item precisa de marcação).
- `next.js`: componente cliente do Next (App Router) que liga o mesmo `modulo.js` no `useEffect` e chama `destruir()` ao desmontar. Copie `modulo.js` e `next.js` para a mesma pasta de `components/`.

## HTML
```js
import './kit/preloader-contador.css';
import { iniciarPreloaderContador } from './kit/preloader-contador.js';
const destruir = iniciarPreloaderContador();
```
Teste: `node ../testar-todos.mjs _kit-exemplo` (exemplo com os 11 itens juntos).
