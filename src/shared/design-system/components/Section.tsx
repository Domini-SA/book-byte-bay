import type { ReactNode } from 'react';

import { cn } from '../cn';

// 07: 1440 margem 64 · 1024 margem 40 · 768 margem 32 · 390 margem 20. A partir de 1440 o conteúdo trava em 1312.
export const container = 'mx-auto w-full max-w-[90rem] px-5 md:px-8 lg:px-10 xl:px-16';

export function Section({
  id,
  className,
  labelledBy,
  children,
  inner,
}: {
  id?: string;
  className?: string;
  labelledBy?: string;
  children: ReactNode;
  inner?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn('py-16 md:py-24', className)}>
      <div className={cn(container, inner)}>{children}</div>
    </section>
  );
}
