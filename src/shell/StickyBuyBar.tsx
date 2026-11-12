import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

import { useCart } from '@/shared/cart';
import { stickyBar } from '@/shared/content';
import { ButtonLink } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';

/*
 * Sticky buy bar (07, "Home mobile, rolando"): só no celular e no tablet retrato. Sobe da base em 240 ms quando o
 * herói sai de vista; some quando o rodapé entra (nunca cobre o rodapé) e quando o teclado abre. Tinta com trilha de
 * latão no topo: "Any five, US$29 · 3 of 5 bays filled · Checkout". Carrinho vazio: o botão leva à placa.
 */
export function StickyBuyBar({ watch }: { watch: string[] }) {
  const items = useCart();
  const [show, setShow] = useState(false);
  const [typing, setTyping] = useState(false);
  const reduce = useReducedMotion();
  const key = watch.join(',');

  useEffect(() => {
    const visible = new Map<Element, boolean>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => visible.set(e.target, e.isIntersecting));
      setShow(![...visible.values()].some(Boolean));
    });
    [...key.split(','), 'footer'].forEach((sel) =>
      document.querySelectorAll(sel).forEach((el) => {
        visible.set(el, true);
        io.observe(el);
      }),
    );
    return () => io.disconnect();
  }, [key]);

  // Teclado aberto (campo com foco): a barra sai do caminho.
  useEffect(() => {
    const on = (e: FocusEvent) => setTyping(e.target instanceof HTMLInputElement);
    const off = () => setTyping(false);
    window.addEventListener('focusin', on);
    window.addEventListener('focusout', off);
    return () => {
      window.removeEventListener('focusin', on);
      window.removeEventListener('focusout', off);
    };
  }, []);

  const n = items.length;
  return (
    <AnimatePresence>
      {show && !typing && (
        <motion.div
          className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-trace bg-surface-ink md:hidden"
          initial={reduce ? false : { y: '100%' }}
          animate={{ y: 0 }}
          exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { y: '100%' }}
          transition={{ duration: duration.bar, ease: easing.out }}
        >
          <div className="flex min-h-[4.5rem] items-center justify-between gap-4 px-5 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
            <p className="min-w-0">
              <span className="block text-body-m font-medium">{stickyBar.label}</span>
              <span className="block note text-brass-text-on-bg tabular-nums">{stickyBar.count(n)}</span>
            </p>
            <ButtonLink href={n ? '/checkout' : '/#board'} size="sm" className="min-h-12 px-6">
              {n ? stickyBar.cta : stickyBar.choose}
            </ButtonLink>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
