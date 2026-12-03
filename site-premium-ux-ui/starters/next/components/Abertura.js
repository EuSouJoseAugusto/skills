'use client';
// ABERTURA OBRIGATÓRIA (references/abertura.md): carga real + vídeo de transição que termina no quadro do hero.
// Troque a escala do número (data-max / data-sufixo) e a forma pela identidade da marca. Ponha em recursos o vídeo do scroll.
// A classe "abrindo" entra pelo script no <head> (app/layout.js); sem JS a abertura não aparece.
import { useEffect } from 'react';
import { iniciarAbertura } from './abertura-modulo';

export default function Abertura() {
  useEffect(() => {
    // uma vez só: o modo estrito do React roda o efeito duas vezes em desenvolvimento
    window.__abertura ||= iniciarAbertura({ recursos: [], minimo: 900, maximo: 2500 });
  }, []);
  return (
    <div className="abertura" data-abertura="">
      <div className="abertura-carga" role="progressbar" aria-label="Carregando o site" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}>
        <span className="abertura-marca">{{NOME}}</span>
        <span className="abertura-num" aria-hidden="true" suppressHydrationWarning>0</span>{/* kit:preloader-contador troca este número pelo contador de odômetro */}
        <span className="abertura-trilho"><i className="abertura-barra"></i></span>
      </div>
      <video className="abertura-video" muted playsInline preload="none" aria-hidden="true" data-src="/video/abertura-d.mp4" data-src-movel="/video/abertura-m.mp4"></video>
      <button className="abertura-pular" type="button" hidden>Pular abertura</button>
    </div>
  );
}
