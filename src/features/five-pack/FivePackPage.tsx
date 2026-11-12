import { cart, useCart } from '@/shared/cart';
import { areas, bayLabel, PACK_SIZE, quote, titlesIn, usd } from '@/shared/catalog';
import { fivePackPage } from '@/shared/content';
import { Bay, ButtonLink, cn, container, Eyebrow } from '@/shared/design-system';
import { Link } from '@/shared/router';
import { StickyBuyBar } from '@/shell/StickyBuyBar';

import { FivePackPanel } from './FivePackPanel';

/*
 * /five-pack (04): escolher cinco títulos com contador e preço fechado. Cada baia liga/desliga (aria-pressed) e o
 * painel de cinco vagas acompanha. Estados: vazio · incompleto ("Pick 2 more") · completo · além de cinco.
 */
export function FivePackPage() {
  const items = useCart();
  const n = items.length;
  const q = quote(n);
  const status =
    n === 0
      ? fivePackPage.status.empty
      : n < PACK_SIZE
        ? fivePackPage.status.some(PACK_SIZE - n)
        : n === PACK_SIZE
          ? fivePackPage.status.full
          : fivePackPage.status.over(n - PACK_SIZE);

  return (
    <>
      <main id="content" className="pb-20 md:pb-28">
        <div
          className={cn(container, 'grid gap-10 pt-10 md:pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14')}
        >
          <div>
            <Eyebrow>{fivePackPage.eyebrow}</Eyebrow>
            <h1 className="mt-3 slab text-h2">{fivePackPage.title}</h1>
            <p className="mt-4 max-w-[34rem] text-body-l text-text-soft-on-bg">{fivePackPage.body}</p>
          </div>
          <div>
            <FivePackPanel />
            <p role="status" className="mt-4 text-body-m font-medium">
              {status}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              {n >= PACK_SIZE ? (
                <ButtonLink href="/checkout">
                  {fivePackPage.cta} · {usd(q.total)}
                </ButtonLink>
              ) : (
                n > 0 && (
                  <p className="text-body-s text-text-soft-on-bg">
                    {fivePackPage.incomplete}{' '}
                    <Link href="/cart" className="font-medium text-text-on-bg underline underline-offset-4">
                      {fivePackPage.cartLink} ({usd(q.total)})
                    </Link>
                    .
                  </p>
                )
              )}
            </div>
          </div>
        </div>

        <div className={cn(container, 'mt-14 grid gap-10 md:mt-16 lg:grid-cols-2 lg:gap-x-12')}>
          {areas.map((a) => (
            <section key={a.slug} aria-labelledby={`fp-${a.slug}`} className="min-w-0">
              <h2 id={`fp-${a.slug}`} className="mono text-brass-text-on-bg">
                {a.name}
              </h2>
              <ul className="-mx-5 mt-2 no-scrollbar flex scroll-px-5 gap-3 overflow-x-auto px-5 pt-12 pb-4 md:mx-0 md:flex-wrap md:overflow-visible md:border md:border-dashed md:border-line-on-bg/50 md:px-6 md:pb-6">
                {titlesIn(a.slug).map((t) => {
                  const on = items.includes(t.slug);
                  return (
                    <li key={t.slug} className="shrink-0">
                      <Bay
                        label={bayLabel(t.bay)}
                        title={t.title}
                        on={on}
                        pressed={on}
                        status={on ? fivePackPage.slotted : fivePackPage.slotIn}
                        icon={on ? 'check' : 'none'}
                        a11y={fivePackPage.toggleA11y(t.title, on)}
                        onClick={() => cart.toggle(t.slug)}
                      />
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <StickyBuyBar watch={['h1']} />
    </>
  );
}
