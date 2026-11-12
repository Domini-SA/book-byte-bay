import type { ReactNode } from 'react';

import { cn } from '../cn';

// Rótulo de seção: Sometype Mono, caixa alta. Latão claro sobre a placa; latão sobre claro/tinta (via className).
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('mono text-brass-text-on-bg', className)}>{children}</p>;
}
