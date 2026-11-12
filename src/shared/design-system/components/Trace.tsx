import { motion, type TargetAndTransition } from 'motion/react';

import { duration, easing } from '@/shared/motion/tokens';

import { cn } from '../cn';

/*
 * Trilha de latão (07): 2 px, desenha em 600 ms, linear, uma vez quando entra na tela.
 * Feita com divs (scaleX/scaleY a partir da origem) para acompanhar qualquer largura de layout sem esticar SVG.
 * Com "reduzir movimento" o MotionConfig zera a transição: a trilha aparece inteira.
 */
export function TraceLine({
  dir,
  className,
  from = 'start',
  delay = 0,
  animate = 'view',
}: {
  dir: 'x' | 'y';
  className?: string;
  /** De onde a trilha começa a crescer. */
  from?: 'start' | 'end';
  delay?: number;
  /** 'view' desenha ao entrar na tela; 'mount' desenha ao montar. */
  animate?: 'view' | 'mount';
}) {
  const origin =
    dir === 'x'
      ? from === 'start'
        ? 'origin-left'
        : 'origin-right'
      : from === 'start'
        ? 'origin-top'
        : 'origin-bottom';
  const hidden: TargetAndTransition = dir === 'x' ? { scaleX: 0 } : { scaleY: 0 };
  const show: TargetAndTransition = {
    ...(dir === 'x' ? { scaleX: 1 } : { scaleY: 1 }),
    transition: { duration: duration.trace, ease: easing.linear, delay },
  };
  return (
    <motion.span
      aria-hidden
      className={cn('pointer-events-none absolute block bg-trace', dir === 'x' ? 'h-0.5' : 'w-0.5', origin, className)}
      initial={hidden}
      {...(animate === 'mount'
        ? { animate: show }
        : { whileInView: show, viewport: { once: true, margin: '0px 0px -10% 0px' } })}
    />
  );
}

/** Ponto de solda no fim de uma trilha. */
export function TraceDot({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn('pointer-events-none absolute block size-2.5 rounded-full bg-trace', className)} />
  );
}
