// Layout raiz (Next.js App Router, JavaScript). Fontes locais (public/fonts/fonts.css) e tokens do brief (app/tokens.css).
import './tokens.css';
import './abertura.css'; // antes do globals.css, para o site poder ajustar a abertura
import './globals.css';
import './kit.css'; // kit base: gerado pelo criar-projeto.mjs (vazio no starter)

export const metadata = {
  title: '{{NOME}} — {{TEMA}}',
  description: '{{DESCRICAO}}',
};
export const viewport = { themeColor: '{{COR_FUNDO}}' };

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" data-entrada="{{ENTRADA}}" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('abrindo')" }} />
        <link rel="stylesheet" href="/fonts/fonts.css" />
{{PRELOAD_FONTES_JSX}}
      </head>
      <body>{children}</body>
    </html>
  );
}
