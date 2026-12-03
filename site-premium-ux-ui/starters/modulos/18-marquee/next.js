'use client';
// Versão Next: <Marquee itens={['Lisboa', 'São Paulo']} velocidade={60} rotulo="Cidades" />. Desfaz clones e observadores ao desmontar.
import { useEffect, useRef } from 'react';
import { iniciarMarquee } from './modulo';

export default function Marquee({ itens = [], velocidade = 60, rotulo, separador = '/', direcao }) {
  const ref = useRef(null);
  useEffect(() => { const el = ref.current; el.dataset.kitId = Math.random().toString(36).slice(2); return iniciarMarquee({ seletor: `[data-kit-id="${el.dataset.kitId}"]` }); }, [itens.join('|'), velocidade]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div ref={ref} className="kit-marquee" data-kit="marquee" data-velocidade={velocidade} data-direcao={direcao} role="region" aria-label={rotulo}>
      <div className="kit-marquee-faixa">
        {itens.flatMap((t, i) => [<span key={'t' + i}>{t}</span>, <span key={'s' + i} aria-hidden="true">{separador}</span>])}
      </div>
    </div>
  );
}
