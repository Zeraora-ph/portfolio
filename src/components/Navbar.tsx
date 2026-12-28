'use client';

import { useEffect, useRef, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/components/ThemeContext';
import { PROFILE } from '@/data/profile';

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastYRef = useRef(0);
  const deltaAccumRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);

      const delta = y - lastYRef.current;
      lastYRef.current = y;

      if (y < 120) {
        setHidden(false);
        deltaAccumRef.current = 0;
        return;
      }

      if ((delta > 0 && deltaAccumRef.current < 0) || (delta < 0 && deltaAccumRef.current > 0)) {
        deltaAccumRef.current = 0;
      }
      deltaAccumRef.current += delta;

      if (deltaAccumRef.current > 10) {
        setHidden(true);
        deltaAccumRef.current = 0;
      } else if (deltaAccumRef.current < -10) {
        setHidden(false);
        deltaAccumRef.current = 0;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      style={{
        transform: hidden ? 'translate3d(0, -100%, 0)' : 'translate3d(0, 0, 0)',
        transition:
          'transform 360ms cubic-bezier(0.22, 1, 0.36, 1), background-color 200ms ease, border-color 200ms ease',
      }}
      className={`fixed top-0 left-0 right-0 z-50 ${
        scrolled
          ? 'bg-[#F4F5F6]/90 dark:bg-[#0D0E10]/90 backdrop-blur-md border-b border-[#0D0E10]/12 dark:border-[#F2F3F5]/12'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 h-16 flex items-center justify-between">
        <a
          href="#topo"
          className="inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.02em] text-[#0D0E10] dark:text-[#F2F3F5]"
        >
          <span aria-hidden="true" className="h-2 w-2 bg-[#C8400C] dark:bg-[#FF6B35]" />
          <span>{PROFILE.name}</span>
        </a>

        <nav aria-label="Navegação principal" className="flex items-center gap-6 sm:gap-9">
          <a
            href="#projetos"
            className="hidden sm:inline text-[13px] font-medium text-[#4B4F56] hover:text-[#0D0E10] dark:text-[#9AA0A8] dark:hover:text-[#F2F3F5] transition-colors"
          >
            Projetos
          </a>
          <a
            href="#atuacao"
            className="hidden sm:inline text-[13px] font-medium text-[#4B4F56] hover:text-[#0D0E10] dark:text-[#9AA0A8] dark:hover:text-[#F2F3F5] transition-colors"
          >
            Atuação
          </a>
          <a
            href="#contato"
            className="text-[13px] font-medium text-[#4B4F56] hover:text-[#0D0E10] dark:text-[#9AA0A8] dark:hover:text-[#F2F3F5] transition-colors"
          >
            Contato
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
            title={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
            className="inline-flex h-8 w-8 items-center justify-center text-[#0D0E10] dark:text-[#F2F3F5] hover:text-[#C8400C] dark:hover:text-[#FF6B35] transition-colors cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" strokeWidth={1.75} />
            ) : (
              <Moon className="h-4 w-4" strokeWidth={1.75} />
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
