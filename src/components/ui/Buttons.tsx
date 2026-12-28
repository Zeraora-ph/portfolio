'use client';

import { motion } from 'framer-motion';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

interface ActionBaseProps {
  tone?: 'primary' | 'secondary';
  surface?: 'light' | 'dark';
  children: ReactNode;
  className?: string;
}

type ActionButtonProps = ActionBaseProps &
  (
    | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>)
    | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>)
  );

/**
 * Arquétipo 1 — Ação:
 * - primary: tecla tátil única com relevo físico e chanfro especular superior (sem borda solta).
 * - secondary: controle editorial tipográfico puro com sublinhado animado no hover (zero borda/caixa).
 */
export function ActionButton({
  tone = 'primary',
  surface,
  children,
  className = '',
  ...props
}: ActionButtonProps) {
  const isSecondary = tone === 'secondary';
  const surfaceColor =
    surface === 'dark'
      ? 'text-[#F3EFE6] hover:text-[#6BC0A6]'
      : surface === 'light'
      ? 'text-[#18191B] hover:text-[#215C4B]'
      : 'text-[#18191B] hover:text-[#215C4B] dark:text-[#F3EFE6] dark:hover:text-[#6BC0A6]';

  const classes = isSecondary
    ? `group editorial-action h-11 px-0.5 text-[14px] tracking-[-0.01em] cursor-pointer whitespace-nowrap ${surfaceColor} ${className}`
    : `group tactile-key inline-flex items-center justify-center gap-2 h-11 px-5 text-[14px] font-medium tracking-[-0.01em] cursor-pointer whitespace-nowrap select-none ${className}`;

  if ('href' in props && props.href) {
    const { href, ...anchorProps } = props;
    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = props as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      type={buttonProps.type ?? 'button'}
      className={classes}
      {...buttonProps}
    >
      {children}
    </button>
  );
}

/**
 * Poço de baixo relevo esculpido sem bordas soltas para agrupar seletores de categoria.
 */
export function SelectorWell({
  children,
  'aria-label': ariaLabel,
}: {
  children: ReactNode;
  'aria-label'?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="recessed-well inline-flex items-center gap-1 p-1 overflow-x-auto max-w-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {children}
    </div>
  );
}

/**
 * Arquétipo 2 — Aba Seletora com tampa deslizante em alto relevo dentro do poço.
 */
export function SelectorTab({
  selected,
  indicatorId,
  onClick,
  children,
}: {
  selected: boolean;
  indicatorId: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={selected}
      onClick={onClick}
      className={`relative h-9 px-3.5 rounded-[6px] text-[13px] font-medium tracking-[-0.01em] transition-colors duration-200 cursor-pointer whitespace-nowrap select-none ${
        selected
          ? 'text-[#18191B] dark:text-[#F3EFE6]'
          : 'text-[#52545A] hover:text-[#18191B] dark:text-[#A5A8AE] dark:hover:text-[#F3EFE6]'
      }`}
    >
      {selected && (
        <motion.span
          layoutId={indicatorId}
          aria-hidden="true"
          transition={{ type: 'spring', stiffness: 460, damping: 36 }}
          className="elevated-cap absolute inset-0"
        />
      )}
      <span className="relative z-10">{children}</span>
    </button>
  );
}
