import { motion } from 'motion/react';
import type { ReactNode, Ref } from 'react';

import { duration, easing, EJECT_Y } from '@/shared/motion/tokens';

import { cn } from '../cn';
import { Check, EjectIcon } from './Button';
import { Cartridge, Led } from './Cartridge';

/*
 * Bay do catálogo (07): 212 × 156, inteira clicável. Rótulo "BAY 01" + LED em cima, cartucho pequeno encaixado num
 * soquete de tinta com pinos de latão. Estados: default · hover (cartucho sobe 6 px) · foco (anel branco) ·
 * no carrinho (LED aceso + "In your cart ✓") · ejetado (cartucho sobe 40 px em 240 ms).
 */
export function Bay({
  label,
  title,
  on,
  ejected = false,
  status,
  icon,
  onClick,
  a11y,
  controls,
  pressed,
  className,
  ref,
}: {
  label: string;
  title: string;
  /** LED aceso. */
  on: boolean;
  ejected?: boolean;
  /** Texto do soquete ("Eject", "In your cart", "PDF · EPUB"). */
  status: ReactNode;
  icon?: 'eject' | 'check' | 'none';
  onClick?: () => void;
  a11y: string;
  controls?: string;
  /** Baia como botão liga/desliga (/five-pack). */
  pressed?: boolean;
  className?: string;
  ref?: Ref<HTMLButtonElement>;
}) {
  const Icon = icon === 'check' ? Check : icon === 'eject' ? EjectIcon : null;
  const body = (
    <>
      <span className="absolute inset-x-0 top-0 flex h-5 items-center justify-between px-0.5">
        <span className="mono text-text-on-bg">{label}</span>
        <Led on={on} />
      </span>
      <motion.span
        className="absolute top-7 left-[1.125rem] block"
        initial={false}
        animate={{ y: ejected ? EJECT_Y : 0 }}
        transition={{ duration: duration.eject, ease: easing.out }}
      >
        <span className="block transition-transform duration-(--motion-duration-fast) ease-(--motion-ease-out) group-hover:-translate-y-1.5">
          <Cartridge size="s" title={title} />
        </span>
      </motion.span>
      <span className="absolute inset-x-0 bottom-0 h-12">
        <span className="absolute -top-2 bottom-0 left-0 w-1.5 bg-trace" />
        <span className="absolute -top-2 right-0 bottom-0 w-1.5 bg-trace" />
        <span className="absolute inset-y-0 right-1.5 left-1.5 flex items-center justify-between bg-surface-ink px-2.5 shadow-hard">
          <span className="font-mono text-mono tracking-[0.02em] text-text-on-bg">{status}</span>
          {Icon && <Icon className="size-4 text-text-on-bg" />}
        </span>
      </span>
    </>
  );

  const box = 'group relative block h-[9.75rem] w-[13.25rem] shrink-0 text-left';
  if (!onClick) {
    return (
      <div className={cn(box, className)} role="img" aria-label={a11y}>
        {body}
      </div>
    );
  }
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-label={a11y}
      aria-expanded={controls ? ejected : undefined}
      aria-controls={controls}
      aria-pressed={pressed}
      className={cn(box, 'cursor-pointer focus-visible:outline-offset-4', className)}
    >
      {body}
    </button>
  );
}
