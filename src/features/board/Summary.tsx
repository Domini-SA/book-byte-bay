import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';

import { cart, useCart } from '@/shared/cart';
import { areaOf, bayLabel, PRICE_PER_TITLE, usd, type Title } from '@/shared/catalog';
import { summary } from '@/shared/content';
import { Button, ButtonLink, cn, container } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';

export const SUMMARY_ID = 'bay-summary';

/*
 * Resumo do título que abre quando uma baia ejeta (06): folha de tinta que sobe da base, com trilha de latão no topo.
 * Não é modal: a placa continua navegável. O foco vai para o título do resumo; Esc fecha e devolve o foco à baia.
 * Com o cartucho no carrinho, o botão vira "Remove" e o LED da baia acende.
 */
export function Summary({ title, onClose }: { title: Title | null; onClose: () => void }) {
  const items = useCart();
  const reduce = useReducedMotion();
  const heading = useRef<HTMLHeadingElement>(null);
  const inCart = title ? items.includes(title.slug) : false;

  useEffect(() => {
    if (!title) return;
    heading.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [title, onClose]);

  return (
    <AnimatePresence>
      {title && (
        <motion.section
          key="summary"
          id={SUMMARY_ID}
          aria-labelledby={`${SUMMARY_ID}-title`}
          className="fixed inset-x-0 bottom-0 z-[45] border-t-2 border-trace bg-surface-ink shadow-hard-ink"
          initial={reduce ? false : { y: '100%' }}
          animate={{ y: 0 }}
          exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { y: '100%' }}
          transition={{ duration: duration.eject, ease: easing.out }}
        >
          <div
            className={cn(
              container,
              'grid gap-5 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-10 md:py-8',
            )}
          >
            <div className="min-w-0">
              <p className="mono text-brass-text-on-bg">
                {bayLabel(title.bay)} · {areaOf(title).name} · {summary.pages}
              </p>
              <h2
                ref={heading}
                id={`${SUMMARY_ID}-title`}
                tabIndex={-1}
                className="mt-2 slab text-h3 focus-visible:outline-offset-2"
              >
                {title.title}
              </h2>
              <p className="mt-2 max-w-[44rem] text-body-m text-text-soft-on-bg">{title.summary}</p>
              <p role="status" className="mt-2 note text-brass-text-on-bg empty:hidden">
                {inCart ? summary.added : ''}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <p className="mr-2 slab text-price-s tabular-nums">{usd(PRICE_PER_TITLE)}</p>
              <Button onClick={() => cart.toggle(title.slug)} className="flex-1 md:flex-none">
                {inCart ? summary.remove : summary.add}
              </Button>
              <ButtonLink href={`/catalog/${title.slug}`} variant="quiet">
                {summary.more}
              </ButtonLink>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={summary.close}
            className="absolute top-2 right-2 inline-flex size-11 items-center justify-center md:top-3 md:right-4"
          >
            <svg aria-hidden viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor">
              <path d="m4.5 4.5 11 11m0-11-11 11" strokeWidth="2" />
            </svg>
          </button>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
