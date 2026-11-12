import type { CSSProperties } from 'react';

import { cn } from '../cn';

/** Price tag (07): etiqueta branca com rótulo mono, preço em Zilla Slab e fileira de contatos de latão. */
export function PriceTag({
  label,
  price,
  sub,
  size = 'l',
  className,
}: {
  label: string;
  price: string;
  sub: string;
  size?: 'l' | 's';
  className?: string;
}) {
  return (
    <div
      className={cn('rounded-sm bg-surface text-ink', size === 'l' ? 'px-8 pt-7 pb-6' : 'px-4 pt-3 pb-3', className)}
    >
      <p className="mono">{label}</p>
      <p className={cn('mt-2 slab tabular-nums', size === 'l' ? 'text-price-l' : 'text-price-s')}>{price}</p>
      <p className="mt-2 text-body-s text-text-soft">{sub}</p>
      {size === 'l' && (
        <span aria-hidden className="mt-4 block h-4 w-[9.5rem] contacts" style={{ '--pin': '10px' } as CSSProperties} />
      )}
    </div>
  );
}
