'use client';
// Versão Next: <BotaoMagnetico href="#contato">Texto</BotaoMagnetico>. Liga o módulo só neste botão e desfaz ao desmontar.
import { useEffect, useRef } from 'react';
import { iniciarMagnetico } from './modulo';

export default function BotaoMagnetico({ href, children, className = 'botao', forca = .3, ...resto }) {
  const ref = useRef(null);
  useEffect(() => { const el = ref.current; if (!el) return; el.dataset.kitId = Math.random().toString(36).slice(2); return iniciarMagnetico({ seletor: `[data-kit-id="${el.dataset.kitId}"]`, forca }); }, [forca]);
  return <a ref={ref} href={href} className={className} data-kit="magnetico" {...resto}><span className="kit-magnetico-texto">{children}</span></a>;
}
