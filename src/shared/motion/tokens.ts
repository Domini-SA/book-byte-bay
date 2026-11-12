import type { Transition, Variants } from 'motion/react';

// Valores do 07 em segundos. Só opacidade e transform (a trilha usa pathLength/scale).
export const duration = {
  fast: 0.12, // LED acende, clique da baia
  eject: 0.24, // a baia ejeta: o cartucho sobe 40 px
  bar: 0.24, // barra fixa de compra
  section: 0.4, // entrada de seção
  trace: 0.6, // trilha de latão desenhando
  descend: 0.8, // cartucho desce no herói
} as const;

export const easing = {
  standard: [0.2, 0, 0, 1],
  out: [0, 0, 0.2, 1],
  exit: [0.4, 0, 1, 1],
  linear: 'linear',
} as const satisfies Record<string, Transition['ease']>;

/** A baia ejeta: o cartucho sobe 40 px (07). */
export const EJECT_Y = -40;
/** Atraso entre LEDs que acendem um a um (/thanks). */
export const LED_STAGGER = 0.12;

// Entrada de seção: opacidade 0→1 e 24 px para cima em 400 ms, uma vez (07).
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  shown: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: duration.section, ease: easing.out, delay: i * 0.06 },
  }),
};

export const pageVariants: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: duration.eject, ease: easing.standard } },
  exit: { opacity: 0, transition: { duration: duration.fast, ease: easing.exit } },
};

export const cascade: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
};
export const cascadeItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  shown: { opacity: 1, y: 0, transition: { duration: duration.section, ease: easing.out } },
};
