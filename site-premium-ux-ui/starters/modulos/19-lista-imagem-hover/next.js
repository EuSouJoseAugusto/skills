'use client';
// Versão Next: <ListaImagem itens={[{ titulo, meta, href, imagem }]} />. Desfaz a figura flutuante e os ouvintes ao desmontar.
import { useEffect, useRef } from 'react';
import { iniciarListaImagem } from './modulo';

export default function ListaImagem({ itens = [] }) {
  const ref = useRef(null);
  useEffect(() => { const el = ref.current; el.dataset.kitId = Math.random().toString(36).slice(2); return iniciarListaImagem({ seletor: `[data-kit-id="${el.dataset.kitId}"]` }); }, [itens.map(i => i.imagem).join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <ul ref={ref} className="kit-lista" data-kit="lista-imagem">
      {itens.map(i => (
        <li key={i.href + i.titulo}><a href={i.href} data-imagem={i.imagem} data-cursor="Ver"><span className="kit-lista-titulo">{i.titulo}</span><span className="kit-lista-meta">{i.meta}</span></a></li>
      ))}
    </ul>
  );
}
