'use client';
// Versão Next: <RodapeGrande marca="Nome">{conteúdo da linha de baixo}</RodapeGrande>. Desfaz a divisão em letras ao desmontar.
import { useEffect, useRef } from 'react';
import { iniciarRodapeGrande } from './modulo';

export default function RodapeGrande({ marca, children, className = 'rodape' }) {
  const ref = useRef(null);
  useEffect(() => { const el = ref.current; el.dataset.kitId = Math.random().toString(36).slice(2); return iniciarRodapeGrande({ seletor: `[data-kit-id="${el.dataset.kitId}"]` }); }, [marca]);
  return (
    <footer ref={ref} className={className} data-kit="rodape">
      <p className="rodape-marca kit-rodape-palavra" suppressHydrationWarning>{marca}</p>
      <div className="rodape-linha">{children}<a className="kit-rodape-topo" href="#inicio">Voltar ao topo</a></div>
    </footer>
  );
}
