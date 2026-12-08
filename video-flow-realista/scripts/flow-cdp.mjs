// Controle direto do Google Flow via Chrome DevTools Protocol, para quando o MCP `flow` falha
// (ex.: "Flow has no '9:16' option" depois que a UI do Flow mudou).
// Requer o Chrome do Flow aberto pelo MCP (perfil ~/.flow-mcp/chrome-profile, porta 9333) e logado.
// Node 22+ (fetch e WebSocket nativos).
//
// Uso:
//   node flow-cdp.mjs status                 -> URL da aba do Flow
//   node flow-cdp.mjs shot [arquivo.jpg]     -> captura a tela (padrão flow.jpg) para ler coordenadas
//   node flow-cdp.mjs click X Y [arquivo]    -> clica em (X,Y) e captura a tela
//   node flow-cdp.mjs prompt "texto" [X Y]   -> fecha menus, foca a caixa de prompt e digita o texto
//                                               (acha a caixa pelo DOM; X Y é o plano B por coordenada)
//   node flow-cdp.mjs enviar | limpar        -> clica em "Start generation" / "Clear prompt" pelo aria-label
//   node flow-cdp.mjs botao "<aria-label>"   -> clica qualquer botão pelo aria-label (robusto a mudança de janela)
//   node flow-cdp.mjs eval "js"              -> avalia JS na página e imprime o resultado
//
// Fluxo típico: limpar -> prompt "..." -> enviar (prefira enviar/limpar a coordenadas: a janela muda de tamanho).
// Este script não envia nada sozinho: o clique em enviar é sempre explícito.

import { writeFileSync } from 'node:fs';

const PORT = process.env.FLOW_CDP_PORT || 9333;
const [cmd = 'shot', a, b, c] = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let list;
try {
  list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
} catch {
  console.error(`Chrome do Flow não responde na porta ${PORT}. Chame flow_status para o MCP abrir o Chrome.`);
  process.exit(1);
}
const pg = list.find((p) => p.type === 'page' && /flow|labs\.google/.test(p.url));
if (!pg) { console.error('Nenhuma aba do Flow aberta.'); process.exit(1); }
if (cmd === 'status') { console.log(pg.url); process.exit(0); }

// Sem resposta em 20 s = Chrome do Flow travado (aba congelada ou janela minimizada).
const watchdog = setTimeout(() => {
  console.error('Sem resposta do Chrome do Flow em 20 s. Restaure a janela; se continuar, feche só o Chrome do perfil ~/.flow-mcp/chrome-profile e chame flow_status.');
  process.exit(3);
}, 20000);
const ws = new WebSocket(pg.webSocketDebuggerUrl);
ws.onclose = () => clearTimeout(watchdog);
let id = 0; const pend = {};
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (pend[d.id]) pend[d.id](d.result); };
const click = async (x, y) => {
  for (const type of ['mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x: +x, y: +y, button: 'left', clickCount: 1 });
  await sleep(900);
};
const key = async (k, code, vk) => {
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key: k, code, windowsVirtualKeyCode: vk });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key: k, code, windowsVirtualKeyCode: vk });
};
const shot = async (file = 'flow.jpg') => {
  const s = await send('Page.captureScreenshot', { format: 'jpeg', quality: 70 });
  writeFileSync(file, Buffer.from(s.data, 'base64'));
  console.log(`captura: ${file}`);
};

ws.onopen = async () => {
  try {
    if (cmd === 'shot') await shot(a);
    else if (cmd === 'click') { await click(a, b); await shot(c); }
    else if (cmd === 'botao' || cmd === 'enviar' || cmd === 'limpar') {
      // Clica pelo aria-label (não depende do tamanho da janela).
      const label = cmd === 'enviar' ? 'Start generation' : cmd === 'limpar' ? 'Clear prompt' : a;
      const r = await send('Runtime.evaluate', {
        returnByValue: true,
        expression: `(() => { const b = [...document.querySelectorAll('button')].find(x => (x.getAttribute('aria-label') || '') === ${JSON.stringify(label)});
          if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()`,
      });
      const p = r.result?.value;
      if (!p) { console.error(`Botão "${label}" não encontrado. Liste: eval "[...document.querySelectorAll('button')].map(b=>b.getAttribute('aria-label'))"`); }
      else { await click(p.x, p.y); await shot(cmd === 'botao' ? b : a); }
    }
    else if (cmd === 'eval') {
      const r = await send('Runtime.evaluate', { expression: a, returnByValue: true });
      console.log(JSON.stringify(r.result?.value ?? r));
    } else if (cmd === 'prompt') {
      await key('Escape', 'Escape', 27);
      await sleep(400);
      const r = await send('Runtime.evaluate', {
        returnByValue: true,
        expression: `(() => {
          const els = [...document.querySelectorAll('textarea, [contenteditable="true"], [role="textbox"]')]
            .filter(e => { const r = e.getBoundingClientRect(); return r.width > 150 && r.height > 8; });
          const el = els.at(-1); if (!el) return null;
          el.focus(); const r = el.getBoundingClientRect();
          return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
        })()`,
      });
      const box = r.result?.value;
      if (box) await click(box.x, box.y);
      else if (b && c) await click(b, c);
      else { console.error('Caixa de prompt não encontrada: rode shot e passe X Y.'); ws.close(); process.exit(2); }
      await send('Input.insertText', { text: a });
      await sleep(800);
      await shot();
    } else console.error(`Comando desconhecido: ${cmd}`);
  } finally { ws.close(); }
};
