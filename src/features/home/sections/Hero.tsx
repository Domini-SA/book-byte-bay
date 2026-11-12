import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

import { bayLabel, getTitle } from '@/shared/catalog';
import { home } from '@/shared/content';
import { ButtonLink, Cartridge, cn, container, Led, Socket, TraceDot, TraceLine } from '@/shared/design-system';
import { useMediaQuery } from '@/shared/motion/useMediaQuery';
import { duration, easing } from '@/shared/motion/tokens';

const DESCEND = duration.descend + duration.fast; // descida + clique

/*
 * Herói (06 Home + "Hero motion"): "Slot it in. Get it." à esquerda; à direita o cartucho que desce, entra na baia
 * com um clique seco, acende o LED e solta as trilhas de latão. A descida acontece uma vez, ao carregar (ver README:
 * presa à rolagem, o primeiro quadro mostraria a baia vazia). O texto é HTML desde o início (LCP).
 * Com "reduzir movimento": cartucho já encaixado, LED aceso, trilhas desenhadas.
 */
export function Hero() {
  const reduce = useReducedMotion();
  const wide = useMediaQuery('(min-width: 64rem)');
  const [seated, setSeated] = useState(Boolean(reduce));
  const cart = getTitle(home.hero.cartridge.slug)!;
  const lit = seated || Boolean(reduce);

  // LED e trilhas entram quando a descida termina (timer, para não depender do rAF de uma aba em segundo plano).
  useEffect(() => {
    if (reduce) return;
    const t = window.setTimeout(() => setSeated(true), DESCEND * 1000);
    return () => window.clearTimeout(t);
  }, [reduce]);

  const drop = (distance: number) => ({
    initial: reduce ? false : { y: -distance, opacity: 0 },
    animate: { y: [-distance, 0, 3, 0], opacity: [0, 1, 1, 1] },
    transition: {
      duration: DESCEND,
      times: [0, duration.descend / DESCEND, (duration.descend + 0.05) / DESCEND, 1],
      ease: easing.standard,
    },
  });

  return (
    <section id="hero" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div
        className={cn(
          container,
          'grid gap-10 pt-8 pb-16 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-8 md:pt-12 md:pb-20 lg:items-start lg:pt-14 lg:pb-32',
        )}
      >
        <div className="lg:pt-10">
          <h1 id="hero-title" className="slab text-hero">
            <span className="block">{home.hero.titleA}</span>
            <span className="block text-trace">{home.hero.titleB}</span>
          </h1>
          <p className="mt-6 max-w-[34rem] text-body-l md:mt-8">{home.hero.body}</p>
          <div className="mt-6 flex flex-col items-start gap-x-7 gap-y-4 sm:flex-row sm:items-center md:mt-8">
            <ButtonLink href="#board">{home.hero.cta}</ButtonLink>
            <p className="font-medium">{home.hero.price}</p>
          </div>
          <p className="mt-6 hidden note text-text-soft-on-bg sm:block">{home.hero.note}</p>
        </div>

        {/* Cartucho na baia: Medium até 1023 px, Large a partir de 1024. */}
        <div
          role="img"
          aria-label={`${cart.title}, ${bayLabel(cart.bay)}, seated in its bay`}
          className="relative mx-auto w-[16.5rem] md:mx-0 lg:h-[30rem] lg:w-[30rem]"
        >
          {wide ? (
            <div aria-hidden className="absolute inset-0">
              <motion.div key="l" className="absolute top-10 left-[4.25rem]" {...drop(300)}>
                <Cartridge size="l" label={bayLabel(cart.bay)} title={cart.title} foot={home.hero.cartridge.foot} />
              </motion.div>
              <Socket className="absolute top-[19.75rem] left-10 h-[6.875rem] w-[25rem]">
                <Led dark on={lit} className="size-3.5" />
              </Socket>
              {lit && (
                <>
                  <TraceDot className="-top-1 -left-[2.7rem]" />
                  <TraceLine dir="y" animate="mount" className="top-0 -left-[2.4rem] h-[23.2rem]" />
                  <TraceLine dir="x" animate="mount" className="top-[23.1rem] -left-[2.4rem] w-[4.9rem]" delay={0.3} />
                  <TraceLine dir="y" animate="mount" className="top-[27.4rem] left-[5.75rem] h-[2.6rem]" />
                  <TraceLine dir="x" animate="mount" className="top-[30rem] right-0 left-[5.75rem]" delay={0.15} />
                  <TraceLine dir="y" animate="mount" className="top-[30rem] right-0 h-[100vh]" delay={0.45} />
                </>
              )}
            </div>
          ) : (
            <div aria-hidden className="relative h-[16.25rem] pt-2">
              <motion.div key="m" className="relative mx-auto w-fit" {...drop(180)}>
                <Cartridge size="m" label={bayLabel(cart.bay)} title={cart.title} />
              </motion.div>
              <Socket className="absolute inset-x-0 top-[11.25rem] h-[4.75rem]">
                <Led dark on={lit} className="size-3" />
              </Socket>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
