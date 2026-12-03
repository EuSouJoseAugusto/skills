'use client';
// Versão Next: liga o split em todos os [data-kit~="split"] da página e desfaz ao trocar de rota/desmontar.
// Uso: <SplitTitulos /> uma vez na página (ou no layout) depois do conteúdo. CSS: importe ./modulo.css no layout.
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { iniciarSplit } from './modulo';

export default function SplitTitulos(props) {
  const pathname = usePathname();
  useEffect(() => iniciarSplit(props), [pathname]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}
