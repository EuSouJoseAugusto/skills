'use client';
// Versão Next (App Router) do preloader com contador: o mesmo modulo.js, ligado no useEffect e desfeito ao desmontar.
// Uso: <PreloaderContador /> dentro da .abertura-carga (no lugar do .abertura-num). CSS: importe ./modulo.css no layout.
import { useEffect, useRef } from 'react';
import { iniciarPreloaderContador } from './modulo';

export default function PreloaderContador({ digitos = 3, className = 'abertura-contador' }) {
  const ref = useRef(null);
  useEffect(() => iniciarPreloaderContador({ raiz: ref.current, digitos }), [digitos]);
  return <span ref={ref} className={className} data-kit="preloader-contador" aria-hidden="true" suppressHydrationWarning>000</span>;
}
