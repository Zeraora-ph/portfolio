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
      setScrolled(y > 48);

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
          'transform 380ms cubic-bezier(0.22, 1, 0.36, 1), background-color 240ms ease, border-color 240ms ease',
      }}
      className={`fixed top-0 left-0 right-0 z-50 ${
        scrolled
          ? 'bg-[#F5F1E8]/86 dark:bg-[#18191B]/84 backdrop-blur-md border-b border-[#18191B]/10 dark:border-[#F3EFE6]/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10 h-16 flex items-center justify-between">
        <a
          href="#topo"
          className="text-[15px] font-semibold tracking-[-0.02em] text-[#18191B] dark:text-[#F3EFE6]"
        >
          {PROFILE.name}
          <span className="text-[#215C4B] dark:text-[#6BC0A6]">.</span>
        </a>

        <nav aria-label="Navegação principal" className="flex items-center gap-6 sm:gap-8">
          <a
            href="#projetos"
            className="hidden sm:inline text-[13px] font-medium text-[#52545A] hover:text-[#18191B] dark:text-[#A5A8AE] dark:hover:text-[#F3EFE6] transition-colors"
          >
            Projetos
          </a>
          <a
            href="#areas"
            className="hidden sm:inline text-[13px] font-medium text-[#52545A] hover:text-[#18191B] dark:text-[#A5A8AE] dark:hover:text-[#F3EFE6] transition-colors"
          >
            Atuação
          </a>
          <a
            href="#contato"
            className="text-[13px] font-medium text-[#52545A] hover:text-[#18191B] dark:text-[#A5A8AE] dark:hover:text-[#F3EFE6] transition-colors"
          >
            Contato
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
            title={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#18191B] dark:text-[#F3EFE6] hover:text-[#215C4B] dark:hover:text-[#6BC0A6] hover:bg-[#18191B]/5 dark:hover:bg-[#F3EFE6]/8 transition-colors cursor-pointer"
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
