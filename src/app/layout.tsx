import type { Metadata } from 'next';
import { ThemeProvider } from '@/components/ThemeContext';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';
import './globals.css';

export const metadata: Metadata = {
  title: 'Pedro Henrique — Produtos Web, IA & 3D',
  description:
    'Portfólio de Pedro Henrique (Zeraora-ph): PokéCofre (Pokémon TCG), MFE Pré-Moldados (3D), Slothlux (gestão financeira com IA e voz) e Alfred Discord Bot.',
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('ph-portfolio-theme');
    var isDark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased grain-surface">
        <ThemeProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
