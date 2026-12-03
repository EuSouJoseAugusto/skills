'use client';
// Versão Next (App Router): intercepta o clique, fecha a cortina, chama router.push e abre a cortina quando o pathname muda.
// Uso: <Transicao /> uma vez no app/layout.js (dentro do <body>). CSS: importe ./modulo.css no layout.
import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { iniciarTransicao } from './modulo';

export default function Transicao({ colunas = 5, duracao = 650 }) {
  const router = useRouter(), pathname = usePathname(), api = useRef(null), primeiro = useRef(true);
  useEffect(() => { api.current = iniciarTransicao({ colunas, duracao, navegar: url => router.push(url) }); return () => api.current?.(); }, [router, colunas, duracao]);
  useEffect(() => { if (primeiro.current) { primeiro.current = false; return; } api.current?.revelar?.(); }, [pathname]);
  return null;
}
