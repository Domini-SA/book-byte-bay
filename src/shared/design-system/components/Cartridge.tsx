import type { CSSProperties, ReactNode } from 'react';

import { cn } from '../cn';

/*
 * Cartridge (07, assinatura da direção C): contorno próprio, com mordida no topo, nervuras nos cantos, etiqueta branca,
 * ombro e contatos de latão. Vetor em CSS: a mordida é uma máscara radial (transparente de verdade sobre qualquer fundo).
 *   l  — herói desktop (344 px), título Zilla Slab 44
 *   m  — herói mobile, /access, pinagem (212 px), título 28
 *   s  — dentro da baia (148 px), título Rubik Medium 16
 */
type Size = 'l' | 'm' | 's';

const dims: Record<
  Size,
  { w: string; bite: number; ribs: string; inset: [string, string]; label: string; title: string; minH: string }
> = {
  l: {
    w: 'w-[21.5rem]',
    bite: 29,
    ribs: 'top-4 h-[0.875rem] w-[2.4rem]',
    inset: ['left-5', 'right-5'],
    label: 'mx-[1.75rem] mt-[3.25rem] px-5 pt-6 pb-5',
    title: 'slab text-cart-l',
    minH: 'min-h-[14.5rem]',
  },
  m: {
    w: 'w-[13.25rem]',
    bite: 18,
    ribs: 'top-3 h-[0.625rem] w-6',
    inset: ['left-3', 'right-3'],
    label: 'mx-[1.1rem] mt-8 px-3.5 pt-3.5 pb-3',
    title: 'slab text-cart-m',
    minH: 'min-h-[8.75rem]',
  },
  s: {
    w: 'w-[9.25rem]',
    bite: 10,
    ribs: 'hidden',
    inset: ['', ''],
    label: 'mx-3 mt-[1.15rem] px-2.5 pt-2 pb-2.5',
    title: 'font-sans text-bay font-medium',
    minH: 'min-h-[2.875rem]',
  },
};

const biteMask = (r: number): CSSProperties => {
  const m = `radial-gradient(circle at 50% 0, transparent ${r}px, #000 ${r + 0.5}px)`;
  return { maskImage: m, WebkitMaskImage: m };
};

export function Cartridge({
  size = 'l',
  label,
  title,
  foot,
  pins = false,
  className,
  bodyClassName,
  titleAs: TitleTag = 'p',
}: {
  size?: Size;
  /** Rótulo mono acima do título ("BAY 07"). */
  label?: string;
  title: ReactNode;
  /** Pé da etiqueta ("48 pages. One topic."). */
  foot?: string;
  /** Mostra ombro e contatos de latão (pinagem). */
  pins?: boolean;
  className?: string;
  bodyClassName?: string;
  titleAs?: 'p' | 'h2' | 'h3';
}) {
  const d = dims[size];
  return (
    <div className={cn('relative shrink-0', d.w, className)}>
      <div
        className={cn(
          'relative flex flex-col rounded-t-cartridge bg-cartridge',
          size === 's' ? 'pb-4' : 'pb-8',
          bodyClassName,
        )}
        style={biteMask(d.bite)}
      >
        <span aria-hidden className={cn('absolute ribs', d.ribs, d.inset[0])} />
        <span aria-hidden className={cn('absolute ribs', d.ribs, d.inset[1])} />
        <div className={cn('flex flex-col rounded-sm bg-surface text-ink', d.label, d.minH)}>
          {label && <p className={cn('mono', size === 'l' ? 'mb-3' : 'mb-2')}>{label}</p>}
          <TitleTag className={cn(d.title, 'text-balance')}>{title}</TitleTag>
          {foot && (
            <p className={cn('mt-auto font-medium', size === 'l' ? 'pt-10 text-body-m' : 'pt-4 text-body-s')}>{foot}</p>
          )}
        </div>
      </div>
      {pins && (
        <div aria-hidden>
          <div className="mx-[5%] h-[4.5rem] rounded-b-sm bg-cartridge shadow-hard-ink" />
          <div className="mx-[8%] mt-[10px] h-5 contacts" style={{ '--pin': '13px' } as CSSProperties} />
        </div>
      )}
    </div>
  );
}

/** LED da baia/encaixe: aro (apagado) ou cheio (aceso). Nunca é o único sinal: o texto da baia também muda (07). */
export function Led({ on, className, dark = false }: { on: boolean; className?: string; dark?: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        'inline-block size-3 shrink-0 rounded-full border-2 transition-colors duration-(--motion-duration-fast) ease-linear',
        dark
          ? on
            ? 'border-led-on bg-led-on'
            : 'border-led-off bg-led-off'
          : on
            ? 'border-led-on bg-led-on'
            : 'border-led-on bg-transparent',
        className,
      )}
    />
  );
}

/**
 * Bay socket (07): bloco de tinta com sombra dura, frestas e LED central, ladeado por dois pinos de latão.
 * `children` fica por cima (o LED animado do herói, por exemplo).
 */
export function Socket({
  className,
  children,
  posts = true,
}: {
  className?: string;
  children?: ReactNode;
  posts?: boolean;
}) {
  return (
    <div aria-hidden className={cn('relative', className)}>
      {posts && (
        <>
          <span className="absolute -top-10 left-[4.5%] h-12 w-[6%] max-w-6 rounded-t-sm bg-trace" />
          <span className="absolute -top-10 right-[4.5%] h-12 w-[6%] max-w-6 rounded-t-sm bg-trace" />
        </>
      )}
      <div className="relative flex h-full items-center justify-center rounded-lg bg-surface-ink shadow-hard">
        <span className="absolute inset-x-[10%] top-0 h-2 bg-bg-deep" />
        {children}
      </div>
    </div>
  );
}
