import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react';

import { Link } from '@/shared/router';

import { cn } from '../cn';

export type Variant = 'primary' | 'secondary' | 'quiet';
type Size = 'md' | 'sm';

/*
 * Button (07): Primary e Quiet vão sobre a placa verde; Secondary sobre superfícies claras. Raio 0, altura 56.
 * Primary: branco → violeta no hover → latão pressionado. Secondary: tinta → verde no hover.
 * Loading: anel vazado + texto, sem girar (nada fica em loop).
 */
const base =
  'inline-flex items-center justify-center gap-2.5 text-center font-sans font-medium whitespace-nowrap select-none transition-[background-color,color,border-color] duration-(--motion-duration-fast) ease-(--motion-ease-standard) disabled:pointer-events-none aria-disabled:pointer-events-none';

const sizes: Record<Size, string> = {
  md: 'min-h-14 px-7 text-button',
  sm: 'min-h-11 px-5 text-button-s',
};

export const buttonVariants: Record<Variant, string> = {
  primary:
    'bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-pressed disabled:bg-disabled disabled:text-disabled-text',
  secondary:
    'bg-secondary text-on-secondary hover:bg-secondary-hover active:bg-bg-deep disabled:bg-disabled disabled:text-disabled-text',
  quiet:
    'px-3 text-text-on-bg underline-offset-[6px] decoration-2 hover:underline active:text-brass-text-on-bg disabled:text-text-soft-on-bg',
};

/** Anel de "carregando": estático, como no 07 (Loading = anel + texto). */
export function Ring({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn('inline-block size-4 shrink-0 rounded-full border-2 border-current', className)} />
  );
}

export function Check({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={cn('size-5 shrink-0', className)} fill="none" stroke="currentColor">
      <path d="m4 10.5 4 4 8-9" strokeWidth="2.25" />
    </svg>
  );
}

/** Símbolo de ejetar (⏏) desenhado, para não depender da fonte. */
export function EjectIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={cn('size-4 shrink-0', className)} fill="currentColor">
      <path d="M8 2.5 14 9.5H2Z" />
      <rect x="2" y="11.5" width="12" height="2" />
    </svg>
  );
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={cn('size-5 shrink-0', className)} fill="none" stroke="currentColor">
      <path d="M3 10h13M11 5l5 5-5 5" strokeWidth="2" />
    </svg>
  );
}

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  className,
  children,
  ...rest
}: Common & { loading?: boolean; ref?: Ref<HTMLButtonElement> } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      className={cn(base, sizes[size], buttonVariants[variant], loading && 'cursor-progress', className)}
      {...rest}
    >
      {loading && <Ring />}
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  href,
  children,
  ...rest
}: Common & {
  href: string;
  id?: string;
  target?: string;
  rel?: string;
  download?: boolean | string;
  'aria-label'?: string;
  onClick?: () => void;
}) {
  return (
    <Link href={href} className={cn(base, sizes[size], buttonVariants[variant], className)} {...rest}>
      {children}
    </Link>
  );
}
