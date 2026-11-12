import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import { clearSession, libraryTitles, readSession } from '@/features/access/session';
import { bayLabel, getTitle, type Title } from '@/shared/catalog';
import { library } from '@/shared/content';
import { Bay, Button, ButtonLink, Check, cn, container, Eyebrow, TraceLine } from '@/shared/design-system';
import { cascade, cascadeItem, duration, easing } from '@/shared/motion/tokens';
import { navigate, useLocation } from '@/shared/router';

type Status = 'idle' | 'starting' | 'done' | 'failed';

/*
 * /library (06, Biblioteca): os guias comprados como baias com LED aceso e "PDF · EPUB". Tocar numa baia ejeta o
 * cartucho e mostra os dois downloads. Estados por URL: ?files=preparing (arquivos sendo preparados; a página se
 * atualiza sozinha) · ?download=fail (falha no arquivo) · ?library=empty (biblioteca vazia). Sem sessão → /access.
 */
export function LibraryPage() {
  const { search } = useLocation();
  const session = readSession();
  const [preparing, setPreparing] = useState(search.get('files') === 'preparing');
  const [open, setOpen] = useState<string | null>(null);
  const fail = search.get('download') === 'fail';
  const empty = search.get('library') === 'empty';

  useEffect(() => {
    if (!session) navigate('/access', { replace: true });
  }, [session]);

  // "Arquivos sendo preparados": ficam prontos sozinhos depois de alguns segundos (demonstração).
  useEffect(() => {
    if (!preparing) return;
    const t = window.setTimeout(() => setPreparing(false), 6_000);
    return () => window.clearTimeout(t);
  }, [preparing]);

  if (!session) return null;
  const slugs = empty ? [] : libraryTitles();
  const list = slugs.map(getTitle).filter((t): t is Title => Boolean(t));
  // Na demonstração, os dois últimos ainda estão sendo preparados (06: "Preparing 2 of 5 files").
  const pendingFrom = preparing ? Math.max(0, list.length - 2) : list.length;
  const current = open ? getTitle(open) : undefined;

  return (
    <main id="content" className={cn(container, 'relative pt-10 pb-20 md:pt-14 md:pb-28')}>
      <motion.div
        variants={cascade}
        initial="hidden"
        animate="shown"
        className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start"
      >
        <div>
          <motion.div variants={cascadeItem}>
            <Eyebrow>{library.eyebrow(session.email, list.length)}</Eyebrow>
          </motion.div>
          <motion.h1 variants={cascadeItem} className="mt-3 slab text-h2">
            {library.title}
          </motion.h1>
          <motion.p variants={cascadeItem} className="mt-4 max-w-[36rem] text-body-l text-text-soft-on-bg">
            {library.body}
          </motion.p>
        </div>
        <AnimatePresence initial={false}>
          {preparing && list.length > 0 && (
            <motion.p
              role="status"
              className="max-w-[24rem] rounded-sm border-2 border-trace bg-surface-ink px-4 py-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: duration.eject, ease: easing.standard }}
            >
              <span className="block mono text-brass-text">
                {library.preparing(list.length - pendingFrom, list.length)}
              </span>
              <span className="mt-1 block text-body-s">{library.preparingBody}</span>
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>

      <div className="relative mt-10 pr-0 pb-10 md:pr-8">
        <TraceLine dir="y" className="top-0 right-0 bottom-0 hidden md:block" />
        <TraceLine dir="x" className="right-0 bottom-0 left-0 hidden md:block" delay={0.3} />
        {list.length ? (
          <ul className="flex flex-col items-center gap-4 pt-12 md:flex-row md:flex-wrap md:items-start md:gap-x-5 md:gap-y-2">
            {list.map((t, i) => {
              const ready = i < pendingFrom;
              return (
                <li key={t.slug} className={cn(i % 2 === 1 && 'md:mt-8')}>
                  <Bay
                    label={bayLabel(t.bay)}
                    title={t.title}
                    on={ready}
                    ejected={open === t.slug}
                    status={ready ? library.ready : library.preparingBay}
                    icon={ready ? 'check' : 'eject'}
                    a11y={`${bayLabel(t.bay)}: ${t.title}. ${ready ? library.ready : library.preparingBay}`}
                    controls={ready ? 'download-panel' : undefined}
                    onClick={ready ? () => setOpen(open === t.slug ? null : t.slug) : undefined}
                  />
                </li>
              );
            })}
          </ul>
        ) : (
          <EmptyBoard />
        )}
      </div>

      <AnimatePresence>
        {current && <DownloadPanel key={current.slug} title={current} fail={fail} onClose={() => setOpen(null)} />}
      </AnimatePresence>

      <div className="mt-10 flex flex-wrap items-center gap-4">
        <ButtonLink href="/catalog" variant="quiet" className="-ml-3">
          {library.add}
        </ButtonLink>
        <Button
          variant="quiet"
          onClick={() => {
            clearSession();
            navigate('/access');
          }}
        >
          {library.signOut}
        </Button>
      </div>
    </main>
  );
}

/** Biblioteca vazia: a placa com baias apagadas e o caminho para a Home (06). */
function EmptyBoard() {
  return (
    <div className="pt-6">
      <ul aria-hidden className="flex gap-4 overflow-hidden opacity-60">
        {[0, 1, 2, 3, 4].map((i) => (
          <li key={i} className="h-[9.75rem] w-[13.25rem] shrink-0 border-2 border-dashed border-line-on-bg/50" />
        ))}
      </ul>
      <h2 className="mt-8 slab text-h3">{library.empty.title}</h2>
      <p className="mt-2 text-body-m text-text-soft-on-bg">{library.empty.body}</p>
      <ButtonLink href="/" className="mt-6">
        {library.empty.cta}
      </ButtonLink>
    </div>
  );
}

function DownloadPanel({ title, fail, onClose }: { title: Title; fail: boolean; onClose: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus();
  }, []);
  return (
    <motion.section
      id="download-panel"
      aria-labelledby="download-title"
      className="mt-6 border-t-2 border-trace bg-surface-ink p-5 md:p-6"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: duration.eject, ease: easing.out }}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="mono text-brass-text">{bayLabel(title.bay)}</p>
          <h2 ref={heading} tabIndex={-1} id="download-title" className="mt-1 slab text-h3">
            {title.title}
          </h2>
        </div>
        <Button variant="quiet" size="sm" onClick={onClose}>
          {library.close}
        </Button>
      </div>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <Download fmt={library.pdf} title={title.title} fail={fail} />
        <Download fmt={library.epub} title={title.title} fail={fail} />
      </div>
    </motion.section>
  );
}

/** Download simulado: na versão real o link é assinado e baixa direto, sem nova página (08). */
function Download({ fmt, title, fail }: { fmt: string; title: string; fail: boolean }) {
  const [status, setStatus] = useState<Status>('idle');
  const text = { idle: fmt, starting: library.starting, done: library.done, failed: library.failed }[status];
  const run = () => {
    if (status === 'starting') return;
    setStatus('starting');
    window.setTimeout(() => setStatus(fail ? 'failed' : 'done'), 1000);
  };
  return (
    <div className="sm:min-w-[12rem]">
      <Button
        onClick={run}
        aria-label={library.download(fmt, title)}
        loading={status === 'starting'}
        className={cn('w-full', status === 'failed' && 'bg-error-on-bg')}
      >
        {status === 'done' && <Check />}
        <span aria-hidden>{text}</span>
      </Button>
      <span className="sr-only" aria-live="polite">
        {status === 'idle' ? '' : text}
      </span>
      {status === 'failed' && (
        <p role="alert" className="mt-2 max-w-[22rem] text-body-s text-error-on-bg">
          {library.failNote}
        </p>
      )}
    </div>
  );
}
