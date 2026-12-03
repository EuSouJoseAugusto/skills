'use client';
// Versão Next: liga o texto que se revela nos [data-kit~="revela"] da página; desfaz ao trocar de rota/desmontar.
// Uso: <TextoRevela /> uma vez na página. CSS: importe ./modulo.css no layout.
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { iniciarRevela } from './modulo';

export default function TextoRevela(props) {
  const pathname = usePathname();
  useEffect(() => iniciarRevela(props), [pathname]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}
