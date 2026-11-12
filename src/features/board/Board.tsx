import { useCallback, useRef, useState } from 'react';

import { useCart } from '@/shared/cart';
import { bayLabel, getTitle, titlesIn, type Area } from '@/shared/catalog';
import { bay as bayCopy, home } from '@/shared/content';
import { Bay, cn, Reveal, TraceDot, TraceLine } from '@/shared/design-system';

import { Summary, SUMMARY_ID } from './Summary';

/*
 * Placa do catálogo (06/07): as baias agrupadas por área, em caixas tracejadas ligadas por trilhas de latão.
 *  - 390: cada área vira uma fileira que rola na horizontal (a 3ª baia aparece cortada para mostrar que há mais);
 *  - 768: áreas empilhadas, baias em 3 por fileira;
 *  - ≥1024: áreas em 2 × 2, baias desencontradas, trilhas em cruz (e uma trilha na borda direita que vem do herói).
 * Clicar numa baia ejeta o cartucho e abre o resumo; só uma baia ejetada por vez.
 */
export function Board({ areas, traces = true }: { areas: Area[]; traces?: boolean }) {
  const items = useCart();
  const [ejected, setEjected] = useState<string | null>(null);
  const buttons = useRef(new Map<string, HTMLButtonElement>());
  const grid = traces && areas.length === 4;

  const close = useCallback(() => {
    setEjected((slug) => {
      if (slug) window.setTimeout(() => buttons.current.get(slug)?.focus(), 0);
      return null;
    });
  }, []);

  const renderArea = (area: Area, i: number) => {
    const list = titlesIn(area.slug);
    // Desencontro do 06: áreas pares começam com duas baias; ímpares com uma.
    const singleFirst = i % 2 === 1;
    return (
      <div key={area.slug} className="relative min-w-0">
        {grid && i === 1 && (
          <>
            {/* Trilha da borda direita: desce desde o herói (cortada no topo da seção) até a cruz. */}
            <TraceLine dir="y" className="-top-[100vh] right-0 -bottom-6 hidden lg:block" />
          </>
        )}
        <h3 className="mono text-brass-text-on-bg lg:ml-3.5">{area.name}</h3>
        <ul
          className={cn(
            '-mx-5 mt-2 no-scrollbar flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pt-12 pb-4 md:mx-0 md:flex-wrap md:gap-4 md:overflow-visible md:border md:border-dashed md:border-line-on-bg/50 md:px-6 md:pb-8',
            grid && 'lg:grid lg:grid-cols-2 lg:justify-items-center lg:gap-x-4 lg:gap-y-2',
          )}
        >
          {list.map((t, j) => {
            const on = items.includes(t.slug);
            const isSingle = singleFirst ? j === 0 : j === list.length - 1;
            return (
              <li
                key={t.slug}
                className={cn(
                  'shrink-0 snap-start',
                  grid && isSingle && 'lg:col-span-2',
                  grid &&
                    isSingle &&
                    (singleFirst ? 'lg:justify-self-end lg:pr-[12%]' : 'lg:justify-self-start lg:pl-[18%]'),
                  grid && !isSingle && j % 2 === 1 && 'lg:mt-8',
                )}
              >
                <Bay
                  ref={(el) => {
                    if (el) buttons.current.set(t.slug, el);
                    else buttons.current.delete(t.slug);
                  }}
                  label={bayLabel(t.bay)}
                  title={t.title}
                  on={on}
                  ejected={ejected === t.slug}
                  status={on ? bayCopy.inCart : bayCopy.eject}
                  icon={on ? 'check' : 'eject'}
                  a11y={bayCopy.a11y(t.title, bayLabel(t.bay), on)}
                  controls={SUMMARY_ID}
                  onClick={() => (ejected === t.slug ? close() : setEjected(t.slug))}
                />
              </li>
            );
          })}
        </ul>
      </div>
    );
  };

  return (
    <>
      <p className="mt-6 note text-brass-text-on-bg md:hidden">{home.board.swipe}</p>
      {grid ? (
        <div className="relative mt-6 md:mt-10">
          <div className="grid gap-8 md:gap-10 lg:grid-cols-2 lg:gap-x-12 lg:gap-y-12">{areas.map(renderArea)}</div>
          {/* Trilhas em cruz entre as quatro áreas (só ≥1024). */}
          <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
            <TraceLine dir="y" className="top-6 bottom-0 left-[calc(50%-1px)]" />
            <TraceLine dir="x" className="top-[calc(50%+0.75rem)] right-0 left-0" delay={0.2} />
            <TraceDot className="top-5 left-[calc(50%-5px)]" />
            <TraceDot className="-bottom-1 left-[calc(50%-5px)]" />
            <TraceDot className="top-[calc(50%+0.75rem-4px)] -left-1" />
            <TraceDot className="top-[calc(50%+0.75rem-6px)] left-[calc(50%-7px)] size-3.5" />
          </div>
        </div>
      ) : (
        <div className="mt-6 grid gap-8 md:mt-10">{areas.map(renderArea)}</div>
      )}
      <Summary title={ejected ? (getTitle(ejected) ?? null) : null} onClose={close} />
    </>
  );
}

/** Cabeçalho da placa na home: "Twelve guides. Four bays on the board." + legenda do LED. */
export function BoardIntro() {
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-start lg:gap-12">
      <Reveal as="h2" className="slab text-h2" id="board-title">
        <span className="block">{home.board.titleA}</span>
        <span className="block">{home.board.titleB}</span>
      </Reveal>
      <Reveal i={1} className="max-w-[30rem] lg:pt-3">
        <p className="text-body-l text-text-soft-on-bg">{home.board.body}</p>
        <p className="mt-4 hidden note text-brass-text-on-bg md:block">{home.board.legend}</p>
      </Reveal>
    </div>
  );
}
