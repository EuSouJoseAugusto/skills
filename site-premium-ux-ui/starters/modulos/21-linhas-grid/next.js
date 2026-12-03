'use client';
// Versão Next: <LinhasGrid colunas={12} regua /> uma vez no app/layout.js. CSS: importe ./modulo.css no layout.
import { useEffect } from 'react';
import { iniciarLinhasGrid } from './modulo';

export default function LinhasGrid(props) {
  useEffect(() => iniciarLinhasGrid(props), []); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}
