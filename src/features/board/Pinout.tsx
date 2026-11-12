import { motion, useReducedMotion } from 'motion/react';
import { useLayoutEffect, useRef, useState } from 'react';

import { bayLabel, CHECKLIST_PAGE, PAGES, type Title } from '@/shared/catalog';
import { home, titlePage } from '@/shared/content';
import { Cartridge, cn } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';

/*
 * Pinagem (06, "One cartridge, six chapters"): o cartucho com ombro e 11 contatos; seis capítulos ligados por trilhas
 * de latão aos contatos 1, 3, 5, 7, 9 e 11.
 *  - ≥1024: capítulos 1–2 à esquerda, 5–6 à direita, 3–4 lado a lado embaixo do cartucho;
 *  - <1024: cartucho Medium e capítulos empilhados, alternando esquerda e direita.
 * As trilhas são medidas no DOM (ResizeObserver) e desenhadas em SVG em pixels reais: acompanham qualquer largura
 * sem esticar. Cada trilha desenha em 600 ms ao entrar na tela; com "reduzir movimento", já aparece inteira.
 */
const PINS = 11;
const PIN_FOR = [0, 2, 4, 6, 8, 10];
// Posição de cada capítulo na grade ≥1024 (coluna/linha).
const SLOT = [
  'lg:col-start-1 lg:row-start-2',
  'lg:col-start-1 lg:row-start-3',
  'lg:col-start-1 lg:row-start-4 lg:col-span-3 lg:justify-self-center lg:mr-[calc(18.125rem+1rem)]',
  'lg:col-start-1 lg:row-start-4 lg:col-span-3 lg:justify-self-center lg:ml-[calc(18.125rem+1rem)]',
  'lg:col-start-3 lg:row-start-3',
  'lg:col-start-3 lg:row-start-2',
];

type Box = { left: number; right: number; top: number; height: number };
const rel = (el: Element, base: DOMRect): Box => {
  const r = el.getBoundingClientRect();
  return { left: r.left - base.left, right: r.right - base.left, top: r.top - base.top, height: r.height };
};

function tracePath(pinX: number, pinY: number, row: Box) {
  const attach = row.top + Math.min(24, row.height / 2);
  if (pinX >= row.left + 12 && pinX <= row.right - 12) return `M${pinX} ${pinY}V${row.top}`;
  if (row.right < pinX) return `M${pinX} ${pinY}V${attach}H${row.right}`;
  return `M${pinX} ${pinY}V${attach}H${row.left}`;
}

export function Pinout({ title, intro }: { title: Title; intro?: React.ReactNode }) {
  const canvas = useRef<HTMLDivElement>(null);
  const pins = useRef<(HTMLSpanElement | null)[]>([]);
  const rows = useRef<(HTMLLIElement | null)[]>([]);
  const [paths, setPaths] = useState<string[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const reduce = useReducedMotion();

  useLayoutEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const measure = () => {
      const base = el.getBoundingClientRect();
      setSize({ w: base.width, h: base.height });
      setPaths(
        PIN_FOR.map((p, i) => {
          const pin = pins.current[p];
          const row = rows.current[i];
          if (!pin || !row) return '';
          const b = rel(pin, base);
          return tracePath(Math.round((b.left + b.right) / 2), Math.round(b.top + b.height), rel(row, base));
        }),
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    void document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [title.slug]);

  return (
    <div ref={canvas} className="relative">
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-visible"
        width={size.w}
        height={size.h}
        viewBox={`0 0 ${size.w || 1} ${size.h || 1}`}
      >
        {paths.map((d, i) =>
          d ? (
            <motion.path
              key={`${d}-${i}`}
              d={d}
              fill="none"
              stroke="var(--color-trace)"
              strokeWidth={2}
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: duration.trace, ease: easing.linear, delay: 0.1 * i }}
            />
          ) : null,
        )}
      </svg>

      <div className="grid gap-y-5 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-x-14 lg:gap-y-0">
        {intro && <div className="lg:col-start-1 lg:row-start-1 lg:pr-4">{intro}</div>}

        {/* Cartucho com ombro e contatos. */}
        <div
          className="relative mx-auto pt-6 pb-10 lg:col-start-2 lg:row-start-1 lg:pt-0 lg:pb-24"
          role="img"
          aria-label={`${title.title}: ${PAGES} pages, six chapters`}
        >
          <div aria-hidden className="hidden lg:block">
            <Cartridge size="l" label={bayLabel(title.bay)} title={title.title} foot={home.hero.cartridge.foot} />
          </div>
          <div aria-hidden className="lg:hidden">
            <Cartridge size="m" label={bayLabel(title.bay)} title={title.title} />
          </div>
          <div aria-hidden className="mx-[5%] -mt-px h-12 rounded-b-sm bg-cartridge shadow-hard-ink lg:h-[4.5rem]" />
          <div aria-hidden className="mx-[11%] mt-2.5 flex h-5 justify-between">
            {Array.from({ length: PINS }, (_, k) => (
              <span
                key={k}
                ref={(el) => {
                  pins.current[k] = el;
                }}
                className="block h-full w-[7px] bg-trace lg:w-3"
              />
            ))}
          </div>
        </div>

        <ol className="contents">
          {title.chapters.map((c, i) => (
            <li
              key={c.n}
              ref={(el) => {
                rows.current[i] = el;
              }}
              className={cn(
                'relative z-10 flex w-[86%] items-start gap-3 bg-surface px-4 py-3 text-ink lg:w-[18.125rem] lg:self-start',
                i % 2 === 0 ? 'justify-self-start' : 'justify-self-end',
                SLOT[i],
                i === 0 && 'lg:mt-14',
                i === 1 && 'lg:mt-10 lg:justify-self-start',
                i === 4 && 'lg:mt-10',
                i === 5 && 'lg:mt-14',
                i >= 4 && 'lg:justify-self-end',
                (i === 2 || i === 3) && 'lg:mt-12',
              )}
            >
              <span aria-hidden className="mt-2 size-2.5 shrink-0 rounded-full bg-trace" />
              <span className="flex-1 text-body-m">
                <span className="sr-only">{titlePage.chapter(c.n)}: </span>
                {c.title}
              </span>
              <span className="mt-0.5 shrink-0 font-mono text-mono">{home.inside.page(c.page)}</span>
            </li>
          ))}
        </ol>
      </div>
      <p className="sr-only">
        {titlePage.checklist}, {home.inside.page(CHECKLIST_PAGE)}
      </p>
    </div>
  );
}
