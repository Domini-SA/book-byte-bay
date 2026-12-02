import { motion } from 'motion/react';

import { Pinout } from '@/features/board/Pinout';
import { cart, useCart } from '@/shared/cart';
import { areaOf, bayLabel, getTitle, PRICE_PER_TITLE, samplePdf, titlesIn, usd } from '@/shared/catalog';
import { bay as bayCopy, home, titlePage } from '@/shared/content';
import {
  Bay,
  Button,
  ButtonLink,
  Cartridge,
  Check,
  cn,
  container,
  Eyebrow,
  Led,
  Reveal,
  Socket,
} from '@/shared/design-system';
import { cascade, cascadeItem } from '@/shared/motion/tokens';
import { areaPhoto } from '@/shared/photos';
import { Link, navigate } from '@/shared/router';
import { StickyBuyBar } from '@/shell/StickyBuyBar';

/*
 * /catalog/[slug] (04): resumo, sumário (a pinagem do título), uma página de amostra, formatos e preço.
 * Adicionar acende o LED do encaixe e troca o botão por "In your cart" + Remove.
 */
export function TitlePage({ slug }: { slug: string }) {
  const t = getTitle(slug)!;
  const items = useCart();
  const inCart = items.includes(t.slug);
  const area = areaOf(t);
  const others = titlesIn(t.area).filter((o) => o.slug !== t.slug);
  const photo = areaPhoto(t.area);

  return (
    <>
      <main id="content">
        <section aria-labelledby="title-name" className="relative overflow-hidden">
          <motion.div
            className={cn(
              container,
              'grid gap-10 pt-8 pb-16 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-12 md:pt-12 md:pb-24',
            )}
            variants={cascade}
            initial="hidden"
            animate="shown"
          >
            <div>
              <motion.p variants={cascadeItem} className="mono text-brass-text-on-bg">
                <Link href="/catalog" className="underline-offset-4 hover:underline">
                  {titlePage.back}
                </Link>
                {' / '}
                <Link href={`/catalog?area=${area.slug}`} className="underline-offset-4 hover:underline">
                  {area.name}
                </Link>
                {' / '}
                {bayLabel(t.bay)}
              </motion.p>
              <motion.h1 variants={cascadeItem} id="title-name" className="mt-4 slab text-h2">
                {t.title}
              </motion.h1>
              <motion.p variants={cascadeItem} className="mt-5 max-w-[36rem] text-body-l text-text-soft-on-bg">
                {t.summary}
              </motion.p>
              <motion.p variants={cascadeItem} className="mt-4 note text-text-soft-on-bg">
                {titlePage.pages}
              </motion.p>
              <motion.div variants={cascadeItem} className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                {inCart ? (
                  <>
                    <p
                      role="status"
                      className="inline-flex min-h-14 items-center gap-2.5 bg-surface-ink px-6 text-button font-medium"
                    >
                      <Check />
                      {titlePage.inCart}
                    </p>
                    <Button variant="quiet" onClick={() => cart.remove(t.slug)}>
                      {titlePage.remove}
                    </Button>
                  </>
                ) : (
                  <Button id="title-add" onClick={() => cart.add(t.slug)}>
                    {titlePage.add(usd(PRICE_PER_TITLE))}
                  </Button>
                )}
                <ButtonLink href={samplePdf(t.slug)} target="_blank" rel="noopener" variant="quiet">
                  {titlePage.sample}
                </ButtonLink>
              </motion.div>
              <motion.p variants={cascadeItem} className="mt-5">
                <Link
                  href="/five-pack"
                  onClick={() => cart.add(t.slug)}
                  className="inline-flex min-h-11 items-center font-medium underline underline-offset-4 hover:text-brass-text-on-bg"
                >
                  {titlePage.pack}
                </Link>
              </motion.p>
            </div>

            <motion.div variants={cascadeItem} className="relative mx-auto w-[16.5rem] md:mx-0" aria-hidden>
              <div className="relative h-[16.25rem] pt-2">
                <div className="relative mx-auto w-fit">
                  <Cartridge size="m" label={bayLabel(t.bay)} title={t.title} />
                </div>
                <Socket className="absolute inset-x-0 top-[11.25rem] h-[4.75rem]">
                  <Led dark on={inCart} className="size-3" />
                </Socket>
              </div>
            </motion.div>
          </motion.div>
        </section>

        <section aria-labelledby="contents-title" className="on-light bg-surface-soft py-16 text-ink md:py-24">
          <div className={container}>
            <Pinout
              title={t}
              intro={
                <Reveal>
                  <Eyebrow className="text-ink">{bayLabel(t.bay)}</Eyebrow>
                  <h2 id="contents-title" className="mt-3 slab text-h2">
                    {titlePage.contents}
                  </h2>
                  <ul className="mt-6">
                    {home.inside.specs.map((s) => (
                      <li key={s} className="mono">
                        {s}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              }
            />
          </div>
        </section>

        <section aria-labelledby="read-title" className="bg-surface-ink py-16 md:py-24">
          <div className={cn(container, 'grid gap-12 lg:grid-cols-2 lg:gap-16')}>
            <Reveal>
              <h2 id="read-title" className="slab text-h2">
                {titlePage.readTitle(t.sample.chapter)}
              </h2>
              <article className="mt-8 max-w-[34rem] rounded-sm bg-surface p-6 text-ink md:p-8">
                <p className="mono text-text-soft">{titlePage.chapter(t.sample.chapter)}</p>
                <h3 className="mt-3 slab text-h3">{t.sample.heading}</h3>
                {t.sample.body.map((p) => (
                  <p key={p} className="mt-4 text-body-m">
                    {p}
                  </p>
                ))}
              </article>
              <ButtonLink href={samplePdf(t.slug)} target="_blank" rel="noopener" className="mt-8">
                {titlePage.sample}
              </ButtonLink>
              <p className="mt-3 note text-text-soft-on-bg">{titlePage.sampleMeta}</p>
            </Reveal>
            <Reveal i={1}>
              <h2 className="slab text-h3">{titlePage.formats.title}</h2>
              <dl className="mt-6 border-t border-line-on-bg/30">
                {titlePage.formats.rows.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[9rem_minmax(0,1fr)] gap-4 border-b border-line-on-bg/30 py-4">
                    <dt className="pt-1 mono text-brass-text">{k}</dt>
                    <dd className="text-body-m">{v}</dd>
                  </div>
                ))}
              </dl>
              {photo && (
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                  className={cn('mt-10 aspect-[3/2] w-full rounded-sm object-cover', photo.position)}
                />
              )}
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="more-title" className="py-16 md:py-24">
          <div className={container}>
            <h2 id="more-title" className="slab text-h3">
              {titlePage.more(area.name)}
            </h2>
            <ul className="-mx-5 mt-4 no-scrollbar flex scroll-px-5 gap-4 overflow-x-auto px-5 pt-10 pb-4 md:mx-0 md:px-0">
              {others.map((o) => {
                const on = items.includes(o.slug);
                return (
                  <li key={o.slug} className="shrink-0">
                    <Bay
                      label={bayLabel(o.bay)}
                      title={o.title}
                      on={on}
                      status={on ? bayCopy.inCart : bayCopy.eject}
                      icon={on ? 'check' : 'eject'}
                      a11y={`${bayLabel(o.bay)}: ${o.title}. Open the guide`}
                      onClick={() => navigate(`/catalog/${o.slug}`)}
                    />
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </main>
      <StickyBuyBar watch={['#title-name']} />
    </>
  );
}
