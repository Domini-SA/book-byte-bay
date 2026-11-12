import { areas } from '@/shared/catalog';
import { footer, nav } from '@/shared/content';
import { cn, container } from '@/shared/design-system';
import { Link } from '@/shared/router';

// Rodapé (07): verde-escuro com trilha de latão no topo. Categorias, ajuda (FAQ, reembolso, biblioteca, legais, contato).
export function Footer() {
  const item = 'inline-flex min-h-9 items-center text-body-m underline-offset-4 hover:underline';
  return (
    <footer className="border-t-2 border-trace bg-bg-deep">
      <div
        className={cn(container, 'grid gap-10 pt-14 pb-16 md:grid-cols-[1fr_auto_auto] md:gap-16 md:pt-16 md:pb-20')}
      >
        <div>
          <Link href="/" className="inline-flex min-h-11 items-center slab text-logo" aria-label={nav.home}>
            {nav.brand}
          </Link>
          <p className="mt-2 text-body-m">{footer.tagline}</p>
          <p className="mt-3 note text-text-soft-on-bg">{footer.legal}</p>
        </div>
        <nav aria-labelledby="footer-guides">
          <h2 id="footer-guides" className="mono text-brass-text-on-bg">
            {footer.guides}
          </h2>
          <ul className="mt-3">
            {areas.map((a) => (
              <li key={a.slug}>
                <Link href={`/catalog?area=${a.slug}`} className={item}>
                  {a.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="footer-help">
          <h2 id="footer-help" className="mono text-brass-text-on-bg">
            {footer.help}
          </h2>
          <ul className="mt-3">
            {footer.links.map((l) => (
              <li key={l.href}>
                {l.href.startsWith('mailto:') ? (
                  <a href={l.href} className={item}>
                    {l.label}
                  </a>
                ) : (
                  <Link href={l.href} className={item}>
                    {l.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
