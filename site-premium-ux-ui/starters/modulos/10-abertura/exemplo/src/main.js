import '../../../_comum.css';
import '../../modulo.css';
import { iniciarAbertura } from '../../modulo.js';

const { pronto } = iniciarAbertura({ minimo: 900, maximo: 2500 });
pronto.then(() => document.querySelector('.hero')?.classList.add('visto'));
