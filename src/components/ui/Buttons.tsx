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
 * Arquétipo 1 — Ação Suíça:
 * - primary: bloco reto de alto contraste (0px/2px radius) que vira Laranja Sinal no hover.
 * - secondary: link tipográfico puro com sublinhado direcional (zero borda/caixa).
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
      ? 'text-[#F2F3F5] hover:text-[#FF6B35]'
      : surface === 'light'
      ? 'text-[#0D0E10] hover:text-[#C8400C]'
      : 'text-[#0D0E10] hover:text-[#C8400C] dark:text-[#F2F3F5] dark:hover:text-[#FF6B35]';

  const classes = isSecondary
    ? `group swiss-link h-11 px-0.5 text-[14px] tracking-[-0.01em] cursor-pointer whitespace-nowrap ${surfaceColor} ${className}`
    : `group swiss-cta h-11 px-6 text-[14px] tracking-[-0.01em] cursor-pointer whitespace-nowrap select-none ${className}`;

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
 * Arquétipo 2 — Aba de índice minimalista (underline animado, zero caixa/poço).
 */
export function IndexTab({
  selected,
  indicatorId,
  count,
  onClick,
  children,
}: {
  selected: boolean;
  indicatorId: string;
  count: number;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={selected}
      onClick={onClick}
      className={`relative pb-3 text-[13px] font-medium tracking-[-0.01em] transition-colors duration-180 cursor-pointer whitespace-nowrap select-none inline-flex items-baseline gap-1.5 ${
        selected
          ? 'text-[#0D0E10] dark:text-[#F2F3F5]'
          : 'text-[#4B4F56] hover:text-[#0D0E10] dark:text-[#9AA0A8] dark:hover:text-[#F2F3F5]'
      }`}
    >
      <span>{children}</span>
      <span
        className={`text-[11px] tabular-nums ${
          selected ? 'text-[#C8400C] dark:text-[#FF6B35]' : 'text-[#4B4F56]/70 dark:text-[#9AA0A8]/70'
        }`}
      >
        {String(count).padStart(2, '0')}
      </span>
      {selected && (
        <motion.span
          layoutId={indicatorId}
          aria-hidden="true"
          transition={{ type: 'spring', stiffness: 520, damping: 40 }}
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C8400C] dark:bg-[#FF6B35]"
        />
      )}
    </button>
  );
}
