import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

import { readSession, rememberOwned, writeSession } from '@/features/access/session';
import { readOrder } from '@/features/checkout/api';
import { cart } from '@/shared/cart';
import { bayLabel, getTitle, quote, usd, type Title } from '@/shared/catalog';
import { bay as bayCopy, thanks } from '@/shared/content';
import { Bay, ButtonLink, cn, container, Eyebrow, Led, ShortPage, TraceLine } from '@/shared/design-system';
import { cascade, cascadeItem, LED_STAGGER } from '@/shared/motion/tokens';
import { useLocation } from '@/shared/router';

/*
 * /thanks (06): nº do pedido e valor, "Your guides are in the bay.", aviso do e-mail, "Open my library" e as baias
 * compradas, com os LEDs acendendo um a um a cada 120 ms (com "reduzir movimento" já aparecem acesos).
 * Só afirma pagamento quando o provedor devolve a referência (?ref=); a liberação real vem do webhook.
 * Sem ref: "No order found." Demonstração: /thanks?ref=BBB-DEMO (usa o pacote do 06).
 */
const DEMO = [
  'wi-fi-without-the-mystery',
  'spot-the-scam',
  'free-up-your-storage',
  'cancel-what-you-forgot',
  'banking-on-your-phone',
];

export function ThanksPage() {
  const { search } = useLocation();
  const reduce = useReducedMotion();
  const ref = search.get('ref');
  const saved = readOrder();
  const order = saved && (!ref || saved.id === ref) ? saved : null;
  const demo = ref === 'BBB-DEMO' && !order;
  const slugs = order?.items ?? (demo ? DEMO : []);
  const list = slugs
    .map(getTitle)
    .filter((t): t is Title => Boolean(t))
    .sort((a, b) => a.bay - b.bay);
  const total = order ? usd(order.total, true) : demo ? usd(quote(DEMO.length).total, true) : undefined;
  const [lit, setLit] = useState(0);

  // Pedido pago: o carrinho esvazia, os títulos vão para a biblioteca deste navegador e a biblioteca abre (simulação).
  const paid = ref && list.length ? list.map((t) => t.slug).join(',') : '';
  useEffect(() => {
    if (!paid) return;
    if (order) cart.clear();
    rememberOwned(paid.split(','));
    if (!readSession()) writeSession('');
  }, [paid, order]);

  // LEDs acendem um a um (com "reduzir movimento", todos de uma vez).
  const count = list.length;
  useEffect(() => {
    if (!count || reduce) return;
    const timers = Array.from({ length: count }, (_, i) =>
      window.setTimeout(() => setLit(i + 1), 500 + i * LED_STAGGER * 1000),
    );
    return () => timers.forEach(window.clearTimeout);
  }, [count, reduce]);
  const shown = reduce ? count : lit;

  if (!ref || !list.length) {
    return (
      <ShortPage>
        <div className="max-w-[40rem]">
          <ShortPage.Item>
            <Eyebrow>{thanks.none.eyebrow}</Eyebrow>
          </ShortPage.Item>
          <ShortPage.Item as="h1" className="mt-3 slab text-h2">
            {thanks.none.title}
          </ShortPage.Item>
          <ShortPage.Item as="p" className="mt-5 text-body-l text-text-soft-on-bg">
            <span role="status">{thanks.none.body}</span>
          </ShortPage.Item>
          <ShortPage.Item className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href="/access">{thanks.cta}</ButtonLink>
            <ButtonLink href="/" variant="quiet">
              {thanks.none.cta}
            </ButtonLink>
          </ShortPage.Item>
        </div>
      </ShortPage>
    );
  }

  return (
    <main id="content" className={cn(container, 'pt-10 pb-20 md:pt-14 md:pb-28')}>
      <motion.div variants={cascade} initial="hidden" animate="shown" className="relative md:pr-10">
        <TraceLine dir="y" animate="mount" className="top-0 right-0 bottom-0 hidden md:block" />
        <motion.div variants={cascadeItem}>
          <Eyebrow>{thanks.eyebrow(ref, total)}</Eyebrow>
        </motion.div>
        <motion.h1 variants={cascadeItem} className="mt-3 slab text-h2">
          {thanks.title}
        </motion.h1>
        <motion.p variants={cascadeItem} className="mt-4 max-w-[38rem] text-body-l text-text-soft-on-bg">
          <span role="status">{thanks.body}</span>
        </motion.p>
        <motion.div variants={cascadeItem} className="mt-8 flex flex-wrap items-center gap-4">
          <ButtonLink href="/library">{thanks.cta}</ButtonLink>
          <ButtonLink href="/" variant="quiet">
            {thanks.back}
          </ButtonLink>
        </motion.div>

        {/* Desktop: as baias compradas; mobile: linhas com LED (06). */}
        <motion.ul
          variants={cascadeItem}
          aria-label={thanks.baysA11y}
          className="relative mt-12 hidden gap-x-4 pt-10 pb-12 md:flex md:flex-wrap"
        >
          {list.map((t, i) => (
            <li key={t.slug} className={cn(i % 2 === 1 && 'mt-8')}>
              <Bay
                label={bayLabel(t.bay)}
                title={t.title}
                on={i < shown}
                status={bayCopy.ready}
                icon="check"
                a11y={`${bayLabel(t.bay)}: ${t.title}. ${bayCopy.ready}`}
              />
            </li>
          ))}
          <TraceLine dir="x" animate="mount" className="right-0 bottom-0 left-0" delay={0.4} />
        </motion.ul>
        <motion.ul variants={cascadeItem} aria-label={thanks.baysA11y} className="mt-10 flex flex-col gap-4 md:hidden">
          {list.map((t, i) => (
            <li key={t.slug} className="flex items-center gap-3">
              <Led on={i < shown} />
              <span className="mono text-brass-text-on-bg">{bayLabel(t.bay)}</span>
              <span className="font-medium">{t.title}</span>
            </li>
          ))}
        </motion.ul>
      </motion.div>
    </main>
  );
}
