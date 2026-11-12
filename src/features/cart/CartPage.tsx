import { AnimatePresence, motion } from 'motion/react';

import { cart, useCart } from '@/shared/cart';
import {
  areaOf,
  bayLabel,
  getTitle,
  PACK_PRICE,
  PACK_SIZE,
  PRICE_PER_TITLE,
  quote,
  usd,
  type Title,
} from '@/shared/catalog';
import { cartPage } from '@/shared/content';
import { Button, ButtonLink, Cartridge, cn, container, Eyebrow } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';
import { Link } from '@/shared/router';

/*
 * /cart: os títulos escolhidos e o total com a regra do pacote (cada cinco = US$29, o resto US$9).
 * Com três ou quatro avulsos, sugere completar o pacote (sai mais barato ou quase igual).
 */
export function CartPage() {
  const items = useCart();
  const list = items.map(getTitle).filter((t): t is Title => Boolean(t));
  const q = quote(list.length);
  const left = PACK_SIZE - q.singles;

  return (
    <main id="content" className={cn(container, 'min-h-[calc(100svh-5rem)] pt-10 pb-20 md:pt-14 md:pb-28')}>
      <Eyebrow>{cartPage.eyebrow}</Eyebrow>
      <h1 className="mt-3 slab text-h2">{cartPage.title}</h1>

      {!list.length ? (
        <div className="mt-8 max-w-[36rem]">
          <p className="slab text-h3">{cartPage.empty}</p>
          <p className="mt-3 text-body-l text-text-soft-on-bg">{cartPage.emptyBody}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href="/#board">{cartPage.emptyCta}</ButtonLink>
            <ButtonLink href="/five-pack" variant="quiet">
              {cartPage.nudgeCta}
            </ButtonLink>
          </div>
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-14">
          <ul className="border-t border-line-on-bg/30">
            <AnimatePresence initial={false}>
              {list.map((t) => (
                <motion.li
                  key={t.slug}
                  layout
                  exit={{ opacity: 0, transition: { duration: duration.fast, ease: easing.exit } }}
                  className="flex items-center gap-4 border-b border-line-on-bg/30 py-4"
                >
                  <div aria-hidden className="w-16 shrink-0 [&_p]:invisible">
                    <Cartridge size="s" title={t.short} className="w-16" bodyClassName="pb-2" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="mono text-brass-text-on-bg">
                      {bayLabel(t.bay)} · {areaOf(t).name}
                    </p>
                    <p className="mt-1 slab text-[1.375rem] leading-tight">{t.title}</p>
                  </div>
                  <p className="hidden tabular-nums sm:block">{usd(PRICE_PER_TITLE)}</p>
                  <Button
                    variant="quiet"
                    size="sm"
                    onClick={() => cart.remove(t.slug)}
                    aria-label={cartPage.remove(t.title)}
                  >
                    {cartPage.removeLabel}
                  </Button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          <aside aria-label={cartPage.total} className="self-start border-2 border-trace bg-surface-ink p-6">
            <dl className="flex flex-col gap-2 text-body-m">
              {q.packs > 0 && (
                <div className="flex justify-between gap-4">
                  <dt>{cartPage.pack(q.packs)}</dt>
                  <dd className="tabular-nums">{usd(q.packs * PACK_PRICE)}</dd>
                </div>
              )}
              {q.singles > 0 && (
                <div className="flex justify-between gap-4">
                  <dt>{cartPage.singles(q.singles)}</dt>
                  <dd className="tabular-nums">{usd(q.singles * PRICE_PER_TITLE)}</dd>
                </div>
              )}
              <div className="mt-3 flex items-baseline justify-between gap-4 border-t border-line-on-bg/30 pt-4">
                <dt className="font-medium">{cartPage.total}</dt>
                <dd className="slab text-price-s tabular-nums">{usd(q.total, true)}</dd>
              </div>
            </dl>
            {q.singles >= 3 && (
              <p className="mt-5 text-body-s text-brass-text-on-bg">
                {cartPage.nudge(left, usd(q.singles * PRICE_PER_TITLE))}{' '}
                <Link href="/five-pack" className="font-medium text-text-on-bg underline underline-offset-4">
                  {cartPage.nudgeCta}
                </Link>
              </p>
            )}
            <ButtonLink href="/checkout" className="mt-6 w-full">
              {cartPage.checkout}
            </ButtonLink>
            <p className="mt-3 text-body-s text-text-soft-on-bg">{cartPage.foot}</p>
            <ButtonLink href="/catalog" variant="quiet" className="mt-2 -ml-3">
              {cartPage.keep}
            </ButtonLink>
          </aside>
        </div>
      )}
    </main>
  );
}
