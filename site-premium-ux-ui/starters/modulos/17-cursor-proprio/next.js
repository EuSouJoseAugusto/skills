'use client';
// Versão Next: <CursorProprio /> uma vez no app/layout.js. Liga só com mouse; desfaz ao desmontar. CSS: importe ./modulo.css no layout.
import { useEffect } from 'react';
import { iniciarCursorProprio } from './modulo';

export default function CursorProprio(props) {
  useEffect(() => iniciarCursorProprio(props), []); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}
