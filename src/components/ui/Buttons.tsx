'use client';

import { motion } from 'framer-motion';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

interface ActionBaseProps {
  tone?: 'primary' | 'secondary';
  children: ReactNode;
  className?: string;
}

type ActionButtonProps = ActionBaseProps &
  (
    | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>)
    | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>)
  );

export function ActionButton({
  tone = 'primary',
  children,
  className = '',
  ...props
}: ActionButtonProps) {
  const base =
    'group inline-flex items-center justify-center gap-2 h-11 px-5 rounded-[2px] text-[13px] font-medium tracking-[-0.01em] transition-colors duration-200 cursor-pointer whitespace-nowrap';
  const styles =
    tone === 'primary'
      ? 'bg-[#2D6A5A] text-white hover:bg-[#235447] dark:bg-[#5DA892] dark:text-[#0F1211] dark:hover:bg-[#74BFA8]'
      : 'bg-transparent text-[#141615] border border-[#141615]/20 hover:border-[#2D6A5A] hover:text-[#2D6A5A] dark:text-[#F1EFE9] dark:border-white/20 dark:hover:border-[#5DA892] dark:hover:text-[#5DA892]';

  if ('href' in props && props.href) {
    const { href, ...anchorProps } = props;
    return (
      <a href={href} className={`${base} ${styles} ${className}`} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = props as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      type={buttonProps.type ?? 'button'}
      className={`${base} ${styles} ${className}`}
      {...buttonProps}
    >
      {children}
    </button>
  );
}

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
      onClick={onClick}
      className={`relative pb-2.5 text-[13px] font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap ${
        selected
          ? 'text-[#141615] dark:text-white'
          : 'text-[#535854] hover:text-[#141615] dark:text-[#A2A6A3] dark:hover:text-white'
      }`}
    >
      {children}
      {selected && (
        <motion.span
          layoutId={indicatorId}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#2D6A5A] dark:bg-[#5DA892]"
        />
      )}
    </button>
  );
}
