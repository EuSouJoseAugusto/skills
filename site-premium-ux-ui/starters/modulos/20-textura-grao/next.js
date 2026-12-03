'use client';
// Versão Next: <TexturaGrao /> uma vez no app/layout.js (aplica no <body>). CSS: importe ./modulo.css no layout.
import { useEffect } from 'react';
import { iniciarGrao } from './modulo';

export default function TexturaGrao(props) {
  useEffect(() => iniciarGrao(props), []); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}
