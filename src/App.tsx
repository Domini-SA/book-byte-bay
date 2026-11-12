import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useEffect } from 'react';

import { AccessPage } from '@/features/access/AccessPage';
import { CartPage } from '@/features/cart/CartPage';
import { CatalogPage } from '@/features/catalog/CatalogPage';
import { TitlePage } from '@/features/catalog/TitlePage';
import { CheckoutPage } from '@/features/checkout/CheckoutPage';
import { FaqPage } from '@/features/faq/FaqPage';
import { FivePackPage } from '@/features/five-pack/FivePackPage';
import { HomePage } from '@/features/home/HomePage';
import { LegalPage } from '@/features/legal/LegalPage';
import { LibraryPage } from '@/features/library/LibraryPage';
import { NotFoundPage } from '@/features/not-found/NotFoundPage';
import { ThanksPage } from '@/features/thanks/ThanksPage';
import { getTitle, PAGES, PRICE_PER_TITLE } from '@/shared/catalog';
import { BRAND, DOMAIN, legal, nav } from '@/shared/content';
import { pageVariants } from '@/shared/motion/tokens';
import { useLocation } from '@/shared/router';
import { Footer } from '@/shell/Footer';
import { Nav } from '@/shell/Nav';

const TITLES: Record<string, string> = {
  '/': `${BRAND} · Tech for beginners, one small book at a time`,
  '/catalog': `Catalog · ${BRAND}`,
  '/five-pack': `Five-pack · ${BRAND}`,
  '/cart': `Your cart · ${BRAND}`,
  '/checkout': `Checkout · ${BRAND}`,
  '/thanks': `Thank you · ${BRAND}`,
  '/access': `My library · ${BRAND}`,
  '/library': `Your library · ${BRAND}`,
  '/faq': `FAQ · ${BRAND}`,
};

const titleSlug = (path: string) => /^\/catalog\/([a-z0-9-]+)$/.exec(path)?.[1];

/** Título da aba; undefined = rota desconhecida (404). */
function titleFor(path: string): string | undefined {
  if (TITLES[path]) return TITLES[path];
  if (legal[path]) return `${legal[path].eyebrow} · ${BRAND}`;
  const t = getTitle(titleSlug(path) ?? '');
  if (t) return `${t.title} · ${BRAND}`;
  return undefined;
}

function pageFor(path: string, href: string) {
  if (path === '/') return <HomePage />;
  if (path === '/catalog') return <CatalogPage key={href} />;
  if (path === '/five-pack') return <FivePackPage />;
  if (path === '/cart') return <CartPage />;
  if (path === '/checkout') return <CheckoutPage />;
  if (path === '/thanks') return <ThanksPage />;
  if (path === '/access') return <AccessPage />;
  if (path === '/library') return <LibraryPage key={href} />;
  if (path === '/faq') return <FaqPage />;
  if (legal[path]) return <LegalPage path={path} />;
  const t = titleSlug(path);
  if (t && getTitle(t)) return <TitlePage slug={t} />;
  return <NotFoundPage />;
}

export function App() {
  const { path, href } = useLocation();
  // O checkout é uma tela de foco (06): sem nav nem rodapé; o logo e "Back to cart" ficam no resumo.
  const focus = path === '/checkout';

  useEffect(() => {
    const title = titleFor(path);
    document.title = title ?? `Page not found · ${BRAND}`;
    // O status HTTP 404 real fica no nginx; aqui só evita indexar a página.
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!title) {
      robots ??= Object.assign(document.createElement('meta'), { name: 'robots' });
      robots.content = 'noindex';
      document.head.append(robots);
    } else robots?.remove();
    // Dados estruturados por título (08): Book + Product, sem avaliações (não existem).
    document.getElementById('ld-title')?.remove();
    const t = getTitle(titleSlug(path) ?? '');
    if (t) {
      const ld = Object.assign(document.createElement('script'), { id: 'ld-title', type: 'application/ld+json' });
      ld.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': ['Book', 'Product'],
        name: t.title,
        description: t.summary,
        numberOfPages: PAGES,
        bookFormat: 'https://schema.org/EBook',
        inLanguage: 'en-US',
        brand: { '@type': 'Brand', name: BRAND },
        offers: {
          '@type': 'Offer',
          price: PRICE_PER_TITLE.toFixed(2),
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: `https://${DOMAIN}/catalog/${t.slug}`,
        },
      });
      document.head.append(ld);
    }
    // Âncora vinda de outra página (/#faq, /#board): rola até a seção depois que a home entra.
    if (path === '/' && window.location.hash) {
      const id = window.location.hash.slice(1);
      const timer = window.setTimeout(() => document.getElementById(id)?.scrollIntoView(), 320);
      return () => window.clearTimeout(timer);
    }
  }, [path]);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-primary focus:px-4 focus:py-3 focus:font-medium focus:text-on-primary"
      >
        {nav.skip}
      </a>
      {!focus && <Nav />}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={path} variants={pageVariants} initial="hidden" animate="shown" exit="exit">
          {pageFor(path, href)}
          {!focus && <Footer />}
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}
