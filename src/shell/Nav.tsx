import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import { useCart } from '@/shared/cart';
import { nav } from '@/shared/content';
import { cn, container } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';
import { Link, useLocation } from '@/shared/router';

// Nav (07). Desktop: logotipo, Catalog, Five-pack, FAQ, Cart (n). Mobile: logotipo, Cart (n) e Menu; o menu abre
// em verde-escuro com os itens em Zilla Slab e uma nota mono à direita.
export function Nav() {
  const { path } = useLocation();
  const items = useCart();
  // O menu guarda a rota em que abriu: trocar de rota fecha sem efeito extra.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;
  const toggle = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  // Menu aberto: trava a rolagem, Esc fecha e o foco volta para o botão.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const btn = toggle.current;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenOn(null);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      btn?.focus();
    };
  }, [open]);

  const close = () => setOpenOn(null);
  const link =
    'inline-flex min-h-11 items-center text-nav font-medium underline-offset-[6px] decoration-2 hover:underline aria-[current=page]:underline';
  const faqHref = path === '/' ? '#faq' : '/faq';

  const mobileItems = [
    { href: '/catalog', label: nav.catalog, note: nav.notes.catalog },
    { href: '/five-pack', label: nav.fivePack, note: nav.notes.fivePack },
    { href: '/faq', label: nav.faq, note: nav.notes.faq },
    { href: '/access', label: nav.library, note: nav.notes.library },
    { href: '/cart', label: nav.cart(items.length), note: '' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-bg">
      <div className={cn(container, 'flex min-h-16 items-center justify-between gap-4 md:min-h-[4.5rem]')}>
        <Link href="/" aria-label={nav.home} className="inline-flex min-h-11 items-center slab text-logo">
          {nav.brand}
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-7">
            <li>
              <Link href="/catalog" className={link} aria-current={path.startsWith('/catalog') ? 'page' : undefined}>
                {nav.catalog}
              </Link>
            </li>
            <li>
              <Link href="/five-pack" className={link} aria-current={path === '/five-pack' ? 'page' : undefined}>
                {nav.fivePack}
              </Link>
            </li>
            <li>
              {path === '/' ? (
                <a href={faqHref} className={link}>
                  {nav.faq}
                </a>
              ) : (
                <Link href={faqHref} className={link} aria-current={path === '/faq' ? 'page' : undefined}>
                  {nav.faq}
                </Link>
              )}
            </li>
            <li>
              <Link
                href="/cart"
                className={cn(link, 'tabular-nums')}
                aria-label={nav.cartA11y(items.length)}
                aria-current={path === '/cart' ? 'page' : undefined}
              >
                {nav.cart(items.length)}
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <Link
            href="/cart"
            className={cn(link, 'tabular-nums')}
            aria-label={nav.cartA11y(items.length)}
            aria-current={path === '/cart' ? 'page' : undefined}
          >
            {nav.cart(items.length)}
          </Link>
          <button
            ref={toggle}
            type="button"
            className="-mr-2 inline-flex min-h-11 min-w-11 items-center gap-2 px-2 text-nav font-medium"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpenOn(open ? null : path)}
          >
            <span aria-hidden className="relative block h-3 w-[1.125rem]">
              <span
                className={cn(
                  'absolute inset-x-0 top-0 h-0.5 bg-text-on-bg transition-transform duration-(--motion-duration-eject)',
                  open && 'translate-y-[5px] rotate-45',
                )}
              />
              <span
                className={cn(
                  'absolute inset-x-0 top-[5px] h-0.5 bg-text-on-bg transition-opacity duration-(--motion-duration-fast)',
                  open && 'opacity-0',
                )}
              />
              <span
                className={cn(
                  'absolute inset-x-0 bottom-0 h-0.5 bg-text-on-bg transition-transform duration-(--motion-duration-eject)',
                  open && '-translate-y-[5px] -rotate-45',
                )}
              />
            </span>
            {open ? nav.close : nav.menu}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-bg-deep md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : duration.eject, ease: easing.standard }}
          >
            <ul className={cn(container, 'flex flex-col pt-2 pb-10')}>
              {mobileItems.map((it) => (
                <li key={it.href} className="border-b border-line-on-bg/40">
                  <Link
                    href={it.href}
                    onClick={close}
                    aria-current={path === it.href ? 'page' : undefined}
                    className="flex min-h-[3.75rem] items-center justify-between gap-4 slab text-[1.625rem] tabular-nums"
                  >
                    {it.label}
                    {it.note && <span className="note text-text-soft-on-bg">{it.note}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
