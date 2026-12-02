import { Board, BoardIntro } from '@/features/board/Board';
import { Pinout } from '@/features/board/Pinout';
import { FivePackPanel } from '@/features/five-pack/FivePackPanel';
import keyboardImg from '@/assets/photos/hands-keyboard-mouse.jpg';
import handsLaptopImg from '@/assets/photos/older-hands-laptop.jpg';
import readingImg from '@/assets/photos/reading-e-reader.jpg';
import { areas, getTitle, samplePdf } from '@/shared/catalog';
import { CONTACT, faqs, home, photoAlt } from '@/shared/content';
import {
  ButtonLink,
  cn,
  container,
  Eyebrow,
  FaqList,
  PriceTag,
  Reveal,
  TraceDot,
  TraceLine,
} from '@/shared/design-system';
import { Link } from '@/shared/router';

/** Placa com as 12 baias em 4 áreas (06: "Twelve guides. Four bays on the board."). */
export function BoardSection() {
  return (
    <section
      id="board"
      aria-labelledby="board-title"
      className="relative overflow-hidden pt-16 pb-20 md:pt-20 lg:pt-24 lg:pb-28"
    >
      <div className={container}>
        <BoardIntro />
        <Board areas={areas} />
      </div>
    </section>
  );
}

/** "One cartridge, six chapters." — a pinagem de Spot the Scam sobre verde-pálido. */
export function Inside() {
  const t = getTitle(home.inside.slug)!;
  return (
    <section aria-labelledby="inside-title" className="on-light bg-surface-soft py-16 text-ink md:py-24">
      <div className={container}>
        <Pinout
          title={t}
          intro={
            <Reveal>
              <Eyebrow className="text-ink">{home.inside.eyebrow}</Eyebrow>
              <h2 id="inside-title" className="mt-3 slab text-h2">
                {home.inside.title}
              </h2>
              <p className="mt-5 max-w-[30rem] text-body-l text-text-soft">{home.inside.body}</p>
              <ul className="mt-8 hidden lg:mt-16 lg:block">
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
  );
}

/** Amostra: duas páginas de Spot the Scam sobre tinta + link do PDF (06: "Read a few pages before you buy."). */
export function Sample() {
  const s = home.sample;
  return (
    <section aria-labelledby="sample-title" className="bg-surface-ink py-16 md:py-24">
      <div className={cn(container, 'grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16')}>
        <Reveal>
          <Eyebrow className="text-brass-text">{s.eyebrow}</Eyebrow>
          <h2 id="sample-title" className="mt-4 slab text-h2">
            {s.title}
          </h2>
          <p className="mt-5 max-w-[32rem] text-body-l text-text-soft-on-bg">{s.body}</p>
          <ButtonLink href={samplePdf(s.slug)} target="_blank" rel="noopener" className="mt-10">
            {s.cta}
          </ButtonLink>
          <p className="mt-4 note text-text-soft-on-bg">{s.meta}</p>
          <img
            src={readingImg}
            alt={photoAlt.sample}
            width={1024}
            height={683}
            loading="lazy"
            decoding="async"
            className="mt-10 aspect-[3/2] w-full max-w-[32rem] rounded-sm object-cover object-[60%_50%]"
          />
        </Reveal>

        <Reveal i={1} className="relative pb-6">
          <div role="group" aria-label={s.a11y} className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            <article className="flex min-h-[28rem] flex-col rounded-sm bg-surface p-6 text-ink">
              <p className="mono text-text-soft">{s.pageA.kicker}</p>
              <h3 className="mt-3 slab text-h3">{s.pageA.heading}</h3>
              {s.pageA.body.map((p) => (
                <p key={p} className="mt-4 text-body-s">
                  {p}
                </p>
              ))}
              <p className="mt-auto pt-6 font-mono text-mono text-text-soft">{s.pageA.page}</p>
            </article>
            <article className="flex min-h-[28rem] flex-col rounded-sm bg-surface p-6 text-ink">
              <p className="mono text-text-soft">{s.pageB.kicker}</p>
              <p className="mt-3 text-body-s">{s.pageB.intro}</p>
              <ul className="mt-4 text-body-s">
                {s.pageB.questions.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
              <p className="mt-4 text-body-s">{s.pageB.outro}</p>
              <p className="mt-5 max-w-[15rem] rounded-lg bg-cartridge px-4 py-2.5 text-body-s text-ink">
                {s.pageB.bubble}
              </p>
              <p className="mt-auto pt-6 font-mono text-mono text-text-soft">{s.pageB.page}</p>
            </article>
          </div>
          <TraceLine dir="x" className="right-0 bottom-0 -left-2.5" />
          <TraceDot className="-right-1 -bottom-1" />
        </Reveal>
      </div>
    </section>
  );
}

/** Para quem é (06): LED aceso = é para você; LED apagado = não é. */
export function ForWho() {
  const f = home.forWho;
  return (
    <section aria-labelledby="forwho-title" className="relative overflow-hidden py-16 md:py-24">
      <div className={container}>
        <Eyebrow>
          <span id="forwho-title">{f.eyebrow}</span>
        </Eyebrow>
        <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-center lg:gap-16">
          <div className="relative max-w-[62rem] pl-10 md:pl-14">
            <TraceLine dir="y" className="top-3 left-[0.6875rem] h-[calc(100%-2.75rem)]" />
            <Reveal className="relative">
              <span aria-hidden className="absolute top-2 -left-10 size-6 rounded-full bg-led-on md:-left-14" />
              <p className="slab text-h3">
                <span className="sr-only">{f.yesA11y}: </span>
                {f.yes}
              </p>
            </Reveal>
            <Reveal i={1} className="relative mt-14 md:mt-20">
              <span
                aria-hidden
                className="absolute top-1 -left-10 size-6 rounded-full border-2 border-led-on bg-bg md:-left-14"
              />
              <p className="max-w-[48rem] text-body-l text-text-soft-on-bg">
                <span className="sr-only">{f.noA11y}: </span>
                {f.no}
              </p>
            </Reveal>
          </div>
          <Reveal i={2}>
            <img
              src={handsLaptopImg}
              alt={photoAlt.forWho}
              width={1024}
              height={683}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full max-w-[32rem] rounded-sm object-cover object-[45%_50%] lg:max-w-none"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Preço (06): duas etiquetas, o painel do pacote de cinco (ligado ao carrinho) e a régua dos 14 dias. */
export function Price() {
  const p = home.price;
  return (
    <section id="price" aria-labelledby="price-title" className="bg-bg-deep py-16 md:py-24">
      <div className={cn(container, 'grid gap-12 lg:grid-cols-2 lg:gap-14')}>
        <Reveal>
          <Eyebrow>{p.eyebrow}</Eyebrow>
          <h2 id="price-title" className="mt-4 slab text-h2">
            <span className="block">{p.titleA}</span>
            <span className="block">{p.titleB}</span>
          </h2>
          <p className="mt-5 max-w-[30rem] text-body-l text-text-soft-on-bg">{p.body}</p>
          <div className="mt-10 grid max-w-[33rem] grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
            <PriceTag label={p.one.label} price={p.one.price} sub={p.one.sub} />
            <PriceTag label={p.five.label} price={p.five.price} sub={p.five.sub} />
          </div>
        </Reveal>
        <Reveal i={1} className="lg:pt-24">
          <FivePackPanel />
          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
            <ButtonLink href="/five-pack">{p.cta}</ButtonLink>
            <ButtonLink href="#board" variant="quiet">
              {p.alt}
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-2">
          <Eyebrow className="lg:mt-4">{p.refund.eyebrow}</Eyebrow>
          <p className="mt-3 max-w-[46rem] text-body-l">{p.refund.body}</p>
          <RefundRuler />
        </Reveal>
      </div>
    </section>
  );
}

/** Régua de 14 dias: um traço de latão com 14 marcas, a última mais alta. */
function RefundRuler() {
  return (
    <div className="mt-10" aria-hidden>
      <div className="relative h-5">
        <TraceLine dir="x" className="top-[calc(50%-1px)] right-0 left-0" />
        <div className="absolute inset-0 flex items-center justify-between">
          {Array.from({ length: 14 }, (_, i) => (
            <span key={i} className={cn('block w-2 bg-trace', i === 13 ? 'h-6' : 'h-4')} />
          ))}
        </div>
      </div>
      <div className="mt-3 flex justify-between mono text-text-on-bg">
        <span>{home.price.refund.from}</span>
        <span>{home.price.refund.to}</span>
      </div>
    </div>
  );
}

/** Perguntas (06: "Plain answers"). */
export function Faq() {
  const [a, , c] = home.faq.body;
  return (
    <section id="faq" aria-labelledby="faq-title" className="on-light bg-surface-soft py-16 text-ink md:py-24">
      <div className={cn(container, 'grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)] lg:gap-16')}>
        <Reveal>
          <h2 id="faq-title" className="slab text-h2">
            {home.faq.title}
          </h2>
          <p className="mt-6 max-w-[26rem] text-body-m text-text-soft">
            {a}
            <a href={`mailto:${CONTACT}`} className="underline underline-offset-4 hover:text-ink">
              {CONTACT}
            </a>
            {c}
          </p>
          <Link href="/faq" className="mt-4 inline-flex min-h-11 items-center font-medium underline underline-offset-4">
            {home.faq.all}
          </Link>
          <img
            src={keyboardImg}
            alt={photoAlt.faq}
            width={1024}
            height={683}
            loading="lazy"
            decoding="async"
            className="mt-10 hidden aspect-[4/3] w-full max-w-[26rem] rounded-sm object-cover md:block"
          />
        </Reveal>
        <Reveal i={1}>
          <FaqList items={faqs} />
        </Reveal>
      </div>
    </section>
  );
}
