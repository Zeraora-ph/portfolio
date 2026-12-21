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
        transition: 'transform 400ms cubic-bezier(0.22, 1, 0.36, 1), background-color 240ms ease, border-color 240ms ease',
      }}
      className={`fixed top-0 left-0 right-0 z-50 ${
        scrolled
          ? 'bg-[#F4F2EC]/85 dark:bg-[#111214]/82 backdrop-blur-md border-b border-[#141615]/10 dark:border-white/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10 h-16 flex items-center justify-between">
        <a
          href="#topo"
          className="text-[15px] font-semibold tracking-[-0.02em] text-[#141615] dark:text-[#F1EFE9]"
        >
          {PROFILE.name}
          <span className="text-[#2D6A5A] dark:text-[#5DA892]">.</span>
        </a>

        <nav className="flex items-center gap-6 sm:gap-8">
          <a
            href="#projetos"
            className="hidden sm:inline text-[13px] font-medium text-[#535854] hover:text-[#141615] dark:text-[#A2A6A3] dark:hover:text-white transition-colors"
          >
            Projetos
          </a>
          <a
            href="#areas"
            className="hidden sm:inline text-[13px] font-medium text-[#535854] hover:text-[#141615] dark:text-[#A2A6A3] dark:hover:text-white transition-colors"
          >
            Atuação
          </a>
          <a
            href="#contato"
            className="text-[13px] font-medium text-[#535854] hover:text-[#141615] dark:text-[#A2A6A3] dark:hover:text-white transition-colors"
          >
            Contato
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
            className="inline-flex h-8 w-8 items-center justify-center text-[#141615] dark:text-[#F1EFE9] hover:text-[#2D6A5A] dark:hover:text-[#5DA892] transition-colors cursor-pointer"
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
