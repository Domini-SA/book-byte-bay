import { AnimatePresence, motion } from 'motion/react';
import { useId, useState } from 'react';

import { duration, easing } from '@/shared/motion/tokens';

import { cn } from '../cn';

// FAQ item (07): linha branca inteira clicável, ponto cinza (fechado) ou latão (aberto), "+" vira "−".
// Abre com clique, Enter e espaço (é um <button>). Hover pinta a linha de verde-pálido.
export function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <div className="border-b border-line last:border-b-0">
      <h3>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="flex min-h-[4.5rem] w-full items-center gap-4 px-4 py-4 text-left text-body-l font-medium transition-colors duration-(--motion-duration-fast) hover:bg-surface-soft md:px-5"
        >
          <span
            aria-hidden
            className={cn(
              'size-2.5 shrink-0 rounded-full transition-colors duration-(--motion-duration-fast)',
              open ? 'bg-trace' : 'bg-line',
            )}
          />
          <span className="flex-1">{q}</span>
          <span aria-hidden className="relative size-4 shrink-0">
            <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-ink" />
            <motion.span
              className="absolute inset-y-0 left-[calc(50%-1px)] w-0.5 bg-ink"
              initial={false}
              animate={{ scaleY: open ? 0 : 1 }}
              transition={{ duration: duration.eject, ease: easing.standard }}
            />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-a`}
            role="region"
            aria-labelledby={`${id}-q`}
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: duration.eject, ease: easing.standard }}
          >
            <p className="max-w-[46rem] px-4 pb-5 pl-[2.625rem] text-body-m text-text-soft md:px-5 md:pl-[2.875rem]">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Lista de FAQ com o primeiro item aberto (06). Vários podem ficar abertos. */
export function FaqList({ items, className }: { items: { q: string; a: string }[]; className?: string }) {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  return (
    <div className={cn('on-light bg-surface text-ink', className)}>
      {items.map((it, i) => (
        <FaqItem
          key={it.q}
          q={it.q}
          a={it.a}
          open={open.has(i)}
          onToggle={() =>
            setOpen((s) => {
              const next = new Set(s);
              if (next.has(i)) next.delete(i);
              else next.add(i);
              return next;
            })
          }
        />
      ))}
    </div>
  );
}
