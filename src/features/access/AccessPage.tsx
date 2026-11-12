import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';

import { access, DEMO_EMAIL } from '@/shared/content';
import { Button, ButtonLink, Cartridge, Field, Led, Socket } from '@/shared/design-system';
import { cascade, cascadeItem, duration } from '@/shared/motion/tokens';
import { navigate, useLocation } from '@/shared/router';

import { emailError, readSession, writeSession } from './session';

type View = 'signIn' | 'sent' | 'expired';

/**
 * /access (06): voltar aos guias sem conta e sem senha. O e-mail recebe um link que abre a biblioteca por 24 h.
 * Resposta igual para e-mail com e sem compra (não revela quem comprou). Demonstração por URL:
 * ?token=demo (link válido → /library) · ?token=expired (link vencido).
 */
export function AccessPage() {
  const { search } = useLocation();
  const [sentTo, setSentTo] = useState<string | null>(null);
  const token = search.get('token');

  // Link válido: abre a sessão e tira o token da URL (não fica no histórico).
  useEffect(() => {
    if (token !== 'demo') return;
    writeSession(sentTo ?? readSession()?.email ?? DEMO_EMAIL);
    navigate('/library', { replace: true });
  }, [token, sentTo]);

  const view: View = token === 'expired' ? 'expired' : sentTo ? 'sent' : 'signIn';

  return (
    <main id="content" className="grid md:min-h-[calc(100svh-4.5rem)] md:grid-cols-[minmax(0,0.65fr)_minmax(0,1fr)]">
      {/* Cartucho "Your library" encaixado (no celular, pequeno e acima do título). */}
      <div aria-hidden className="flex items-center justify-center bg-bg px-5 pt-6 pb-2 md:px-10 md:py-16">
        <div className="relative h-[7.5rem] w-[9rem] md:h-[16.25rem] md:w-[16.5rem]">
          <div className="relative mx-auto w-fit origin-top scale-[0.55] md:scale-100">
            <Cartridge size="m" label={access.cartridge.label} title={access.cartridge.title} />
          </div>
          <Socket className="absolute inset-x-0 top-[6.25rem] h-10 md:top-[11.25rem] md:h-[4.75rem]" posts={false}>
            <Led dark on className="size-2.5 md:size-3" />
          </Socket>
        </div>
      </div>

      <div className="on-light bg-surface-soft px-5 py-10 text-ink md:px-12 md:py-16 lg:px-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            className="max-w-[30rem] md:mt-10"
            variants={cascade}
            initial="hidden"
            animate="shown"
            exit={{ opacity: 0, transition: { duration: duration.fast } }}
          >
            <motion.p variants={cascadeItem} className="mono text-text-soft">
              {access.eyebrow}
            </motion.p>
            {view === 'signIn' && <SignIn onSent={setSentTo} />}
            {view === 'sent' && sentTo && (
              <Panel title={access.sent.title} body={access.sent.body(sentTo)}>
                <ButtonLink href="/access?token=demo" variant="secondary">
                  {access.sent.demo}
                </ButtonLink>
                <Button variant="quiet" className="text-ink" onClick={() => setSentTo(null)}>
                  {access.sent.other}
                </Button>
              </Panel>
            )}
            {view === 'expired' && (
              <>
                <Panel title={access.expired.title} body={access.expired.body} />
                <SignIn
                  bare
                  onSent={(e) => {
                    setSentTo(e);
                    navigate('/access', { replace: true });
                  }}
                />
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}

function Panel({ title, body, children }: { title: string; body: string; children?: ReactNode }) {
  return (
    <>
      <motion.h1 variants={cascadeItem} className="mt-3 slab text-h2">
        {title}
      </motion.h1>
      <motion.p variants={cascadeItem} role="status" className="mt-4 text-body-l text-text-soft">
        {body}
      </motion.p>
      {children && (
        <motion.div variants={cascadeItem} className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          {children}
        </motion.div>
      )}
    </>
  );
}

function SignIn({ onSent, bare = false }: { onSent: (email: string) => void; bare?: boolean }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const messages = { empty: access.signIn.errorEmpty, at: access.signIn.errorAt, format: access.signIn.errorFormat };

  function submit(e: FormEvent) {
    e.preventDefault();
    if (sending) return;
    const problem = emailError(email);
    if (problem) {
      setError(messages[problem]);
      input.current?.focus();
      return;
    }
    setSending(true);
    // Resposta neutra, igual para e-mail com ou sem compra (06): não revela quem comprou.
    window.setTimeout(() => onSent(email.trim()), 900);
  }

  return (
    <>
      {!bare && (
        <>
          <motion.h1 variants={cascadeItem} className="mt-3 slab text-h2">
            {access.signIn.title}
          </motion.h1>
          <motion.p variants={cascadeItem} className="mt-4 text-body-l text-text-soft">
            {access.signIn.body}
          </motion.p>
        </>
      )}
      <motion.form variants={cascadeItem} noValidate onSubmit={submit} className="mt-8">
        <Field
          inputRef={input}
          label={access.signIn.label}
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder={access.signIn.placeholder}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError('');
          }}
          readOnly={sending}
          hint={access.signIn.hint}
          error={error}
        />
        <Button type="submit" variant="secondary" loading={sending} className="mt-4 w-full sm:w-auto">
          {sending ? access.signIn.sending : access.signIn.submit}
        </Button>
        <p className="mt-6 mono text-text-soft">{access.signIn.note}</p>
      </motion.form>
    </>
  );
}
