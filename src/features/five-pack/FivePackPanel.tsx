import { motion } from 'motion/react';

import { useCart } from '@/shared/cart';
import { bayLabel, getTitle, PACK_SIZE, type Title } from '@/shared/catalog';
import { fivePackBar } from '@/shared/content';
import { Cartridge, cn, Led } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';

/*
 * Painel do pacote (06, Preço): cinco vagas sobre tinta com borda de latão. Vaga cheia = cartucho com o nome curto e
 * LED aceso; vaga vazia = contorno tracejado "Pick one" com LED apagado. Lê o carrinho: os cinco primeiros títulos
 * formam o pacote. Um cartucho novo entra descendo 24 px (uma vez).
 */
export function FivePackPanel({ className }: { className?: string }) {
  const items = useCart();
  const slots: (Title | undefined)[] = Array.from({ length: PACK_SIZE }, (_, i) =>
    items[i] ? getTitle(items[i]) : undefined,
  );
  return (
    <div className={cn('rounded-lg border-2 border-trace bg-surface-ink p-4 sm:p-6', className)}>
      <p className="mono text-brass-text tabular-nums" aria-live="polite">
        {fivePackBar.title(items.length)}
      </p>
      <ol className="mt-5 grid grid-cols-5 gap-2 sm:gap-3">
        {slots.map((t, i) => (
          <li key={t?.slug ?? `empty-${i}`} className="flex min-w-0 flex-col items-center">
            <span className="sr-only">{fivePackBar.slotA11y(i + 1, t?.title)}</span>
            <Led on={Boolean(t)} className={cn('mb-2', !t && 'border-success-on-bg')} />
            <div aria-hidden className="relative h-[7.5rem] w-full sm:h-[8.5rem] max-sm:[&_p]:invisible">
              {t ? (
                <motion.div
                  className="relative z-0"
                  initial={{ y: -24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: duration.eject, ease: easing.out }}
                >
                  <Cartridge size="s" label={bayLabel(t.bay)} title={t.short} className="w-full" bodyClassName="pb-6" />
                </motion.div>
              ) : (
                <div className="flex h-[5.75rem] items-center justify-center rounded-sm border-2 border-dashed border-line-on-bg/80 sm:h-[6.5rem]">
                  <span className="text-center note text-text-soft-on-bg">{fivePackBar.pick}</span>
                </div>
              )}
              <span className="absolute inset-x-[-4%] bottom-0 z-10 h-10 bg-bg-deep sm:h-12" />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
