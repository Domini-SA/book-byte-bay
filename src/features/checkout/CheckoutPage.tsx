import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState } from 'react';

import { useCart } from '@/shared/cart';
import { bayLabel, getTitle, quote, usd, type Title } from '@/shared/catalog';
import { BRAND, checkout } from '@/shared/content';
import { Button, ButtonLink, cn } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';
import { Link, useLocation } from '@/shared/router';

import { newOrderRef, saveOrder, startCheckout } from './api';

type State = 'idle' | 'processing' | 'network' | 'declined';

/*
 * Checkout 2thx (06). À esquerda, o resumo sobre a placa verde (logo, "Five-pack US$29.00", baias, total). À direita,
 * "Pay with card": o cartão é digitado na página hospedada da 2thx, então aqui ficam o botão e os estados que dependem
 * do site: inicial · processando (sem clique duplo) · erro de rede · recusado (volta em /checkout?payment=declined).
 * A validação de campo (nº incompleto, validade) acontece na página da 2thx. Abaixo de 768 o resumo vira uma faixa.
 */
export function CheckoutPage() {
  const { search } = useLocation();
  const items = useCart();
  const declined = ['declined', 'failed', 'canceled'].includes(search.get('payment') ?? '');
  const [state, setState] = useState<State>(declined ? 'declined' : 'idle');
  const [open, setOpen] = useState(false);
  const ref = useMemo(() => newOrderRef(), []);
  const busy = state === 'processing';
  const list = items.map(getTitle).filter((t): t is Title => Boolean(t));
  const q = quote(list.length);
  const total = usd(q.total, true);

  const pay = async () => {
    if (busy || !list.length) return;
    setState('processing');
    saveOrder({ id: ref, items, total: q.total });
    try {
      window.location.assign(await startCheckout(ref, items));
    } catch {
      setState('network');
    }
  };

  if (!list.length) {
    return (
      <main id="content" className="mx-auto flex min-h-svh max-w-[36rem] flex-col justify-center px-5 py-16">
        <Link href="/" className="slab text-logo">
          {BRAND}
        </Link>
        <h1 className="mt-10 slab text-h2">{checkout.empty.title}</h1>
        <p className="mt-4 text-body-l text-text-soft-on-bg">{checkout.empty.body}</p>
        <ButtonLink href="/#board" className="mt-8 self-start">
          {checkout.empty.cta}
        </ButtonLink>
      </main>
    );
  }

  const alert = state === 'network' ? checkout.network : state === 'declined' ? checkout.declined : null;

  return (
    <main id="content" className="grid min-h-svh md:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]">
      {/* Resumo do pedido, sobre a placa */}
      <div className="bg-bg px-5 pt-6 pb-6 md:px-10 md:pt-12 lg:pr-16 lg:pl-[max(4rem,calc(50vw-41rem))]">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="inline-flex min-h-11 items-center slab text-logo">
            {BRAND}
          </Link>
          <Link
            href="/cart"
            className="inline-flex min-h-11 items-center text-body-s underline-offset-4 hover:underline"
          >
            {checkout.back}
          </Link>
        </div>

        <p className="mt-6 text-body-m md:mt-12">{checkout.label(q.packs, q.singles)}</p>
        <p className="mt-1 slab text-price-l tabular-nums">{total}</p>

        <button
          type="button"
          className="mt-4 flex min-h-12 w-full items-center justify-between border-y border-line-on-bg/40 text-body-m font-medium md:hidden"
          aria-expanded={open}
          aria-controls="order-summary"
          onClick={() => setOpen((o) => !o)}
        >
          <span>{checkout.showOrder(total)}</span>
          <span aria-hidden className={cn('transition-transform', open && 'rotate-180')}>
            ▾
          </span>
        </button>

        <div id="order-summary" className={cn('mt-6 max-w-[26rem] md:mt-10 md:block', !open && 'hidden')}>
          <ul className="flex flex-col gap-3">
            {list.map((t) => (
              <li key={t.slug} className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-baseline gap-3">
                <span className="mono text-brass-text-on-bg">{bayLabel(t.bay)}</span>
                <span className="text-body-m">{t.title}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-baseline justify-between gap-4 border-t border-line-on-bg/40 pt-4 font-medium">
            <span>{checkout.total}</span>
            <span className="tabular-nums">{total}</span>
          </p>
          <p className="mt-2 text-body-s text-text-soft-on-bg">{checkout.foot}</p>
        </div>
      </div>

      {/* Pagamento */}
      <div className="on-light bg-surface px-5 pt-8 pb-16 text-ink md:px-10 md:pt-24 lg:pr-[max(4rem,calc(50vw-41rem))] lg:pl-16">
        <div className="max-w-[26rem]">
          <h1 className="slab text-h3">{checkout.title}</h1>

          <AnimatePresence initial={false}>
            {alert && (
              <motion.div
                role="alert"
                className="overflow-hidden"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: duration.eject, ease: easing.standard }}
              >
                <p className="mt-6 border-2 border-error px-4 py-3 text-body-s text-error">{alert}</p>
              </motion.div>
            )}
          </AnimatePresence>

          <p className="mt-6 text-body-m text-text-soft">{checkout.body}</p>

          <Button variant="secondary" onClick={pay} loading={busy} className="mt-8 w-full">
            <span role={busy ? 'status' : undefined}>
              {busy ? checkout.processing : state === 'idle' ? checkout.pay(total) : checkout.retry(total)}
            </span>
          </Button>

          <p className="mt-5 mono text-[0.875rem] leading-snug text-text-soft">{checkout.secure}</p>
          <p className="mt-4 text-body-s text-text-soft">
            {checkout.terms[0]}
            <Link href="/terms" className="underline underline-offset-4 hover:text-ink">
              {checkout.terms[1]}
            </Link>
            {checkout.terms[2]}
            <Link href="/refund" className="underline underline-offset-4 hover:text-ink">
              {checkout.terms[3]}
            </Link>
            {checkout.terms[4]}
          </p>
        </div>
      </div>
    </main>
  );
}
