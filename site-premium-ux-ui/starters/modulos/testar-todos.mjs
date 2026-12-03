// Constrói cada exemplo, sobe o servidor, roda o verificar-site.mjs e resume. Uso: node testar-todos.mjs [pasta-do-módulo ...]
// Precisa de: npm install (nesta pasta) e do playwright-core (scripts/preparar.mjs). Exemplo não é site: roda com --sem-roteiro.
import { execFileSync, execSync, spawn } from 'node:child_process';
import os from 'node:os';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// o verificador acha o playwright-core sozinho (preparar.mjs); PLAYWRIGHT_CORE continua valendo se definido
const aqui = path.dirname(fileURLToPath(import.meta.url));
const verificador = path.resolve(aqui, '../../scripts/verificar-site.mjs');
const alvos = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(aqui).filter(d => /^\d\d-/.test(d) && fs.existsSync(path.join(aqui, d, 'exemplo'))).sort(); // 12–22 (kit base) não têm exemplo próprio: valem pelo projeto do criar-projeto.mjs
let falhou = false, porta = 3150;
for (const m of alvos) {
  const dir = path.join(aqui, m, 'exemplo'), p = porta++;
  // comando único com shell: no Windows o npm é um .cmd
  execSync('npm run build --silent', { cwd: dir, stdio: 'inherit' });
  const srv = spawn('node', ['servir.mjs', String(p)], { cwd: dir, stdio: 'ignore' });
  await new Promise(r => setTimeout(r, 700));
  let saida = '', codigo = 0;
  try { saida = execFileSync('node', [verificador, `http://localhost:${p}/`, '--saida', path.join(os.tmpdir(), 'verif-' + m), '--espera', '2500', '--sem-roteiro', '--sem-kit'], { encoding: 'utf8' }); }
  catch (e) { saida = (e.stdout || '') + (e.stderr || ''); codigo = e.status || 1; }
  srv.kill();
  const fails = +(saida.match(/(\d+) tipo\(s\) de FAIL/)?.[1] ?? 1), warns = +(saida.match(/(\d+) tipo\(s\) de WARN/)?.[1] ?? 0);
  console.log(`${m}: ${codigo === 0 && !fails ? 'OK' : 'FALHOU'}  (FAIL ${fails}, WARN ${warns})`);
  if (codigo || fails) {
    falhou = true;
    const linhas = saida.split('\n'), reprovas = linhas.filter(l => /FAIL/.test(l) && !/^Resultado/.test(l));
    // sem relatório = o verificador quebrou: mostre o erro em vez de engolir
    console.log((reprovas.length ? reprovas : linhas.filter(Boolean).slice(-14)).join('\n'));
  }
}
process.exit(falhou ? 1 : 0);
