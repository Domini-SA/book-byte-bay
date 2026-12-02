import { Board } from '@/features/board/Board';
import { areas, getArea, titlesIn } from '@/shared/catalog';
import { catalogPage } from '@/shared/content';
import { ButtonLink, cn, container, Eyebrow } from '@/shared/design-system';
import { areaPhoto } from '@/shared/photos';
import { Link, useLocation } from '@/shared/router';
import { StickyBuyBar } from '@/shell/StickyBuyBar';

/*
 * /catalog (04): a placa inteira com filtro por área (?area=safety). Filtro ativo marca o chip (aria-current) e mostra
 * só aquela área; área sem títulos mostra a baia vazia com o caminho de volta.
 */
export function CatalogPage() {
  const { search } = useLocation();
  const slug = search.get('area');
  const active = slug ? getArea(slug) : undefined;
  const shown = active ? [active] : areas;
  const count = shown.reduce((n, a) => n + titlesIn(a.slug).length, 0);
  const photo = active ? areaPhoto(active.slug) : undefined;
  const chip =
    'inline-flex min-h-11 items-center border border-line-on-bg/60 px-4 text-body-s font-medium transition-colors duration-(--motion-duration-fast) hover:border-text-on-bg aria-[current=true]:border-primary aria-[current=true]:bg-primary aria-[current=true]:text-on-primary';

  return (
    <>
      <main id="content" className="relative overflow-hidden pb-20 md:pb-28">
        <div className={cn(container, 'pt-10 md:pt-14')}>
          <Eyebrow>{catalogPage.eyebrow}</Eyebrow>
          <h1 className="mt-3 slab text-h2">{catalogPage.title}</h1>
          <p className="mt-4 max-w-[40rem] text-body-l text-text-soft-on-bg">{catalogPage.body}</p>

          <nav aria-label={catalogPage.filterLabel} className="mt-8">
            <ul className="flex flex-wrap gap-2">
              <li>
                <Link href="/catalog" className={chip} aria-current={!active}>
                  {catalogPage.all}
                </Link>
              </li>
              {areas.map((a) => (
                <li key={a.slug}>
                  <Link href={`/catalog?area=${a.slug}`} className={chip} aria-current={active?.slug === a.slug}>
                    {a.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p role="status" className="mt-4 note text-brass-text-on-bg">
            {catalogPage.showing(count)}
          </p>

          {active && (
            <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,40rem)_16rem] md:items-center md:gap-10">
              <p className="max-w-[40rem] text-body-m">{active.blurb}</p>
              {photo && (
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                  className={cn('aspect-[3/2] w-full max-w-[20rem] rounded-sm object-cover', photo.position)}
                />
              )}
            </div>
          )}

          {count ? (
            <Board key={active?.slug ?? 'all'} areas={shown} traces={!active} />
          ) : (
            <div className="mt-10 border border-dashed border-line-on-bg/60 p-8">
              <p className="slab text-h3">{catalogPage.empty}</p>
              <ButtonLink href="/catalog" className="mt-6">
                {catalogPage.emptyCta}
              </ButtonLink>
            </div>
          )}
        </div>
      </main>
      <StickyBuyBar watch={['h1']} />
    </>
  );
}
