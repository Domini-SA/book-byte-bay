import { notFound } from '@/shared/content';
import { ButtonLink, Eyebrow, Led, ShortPage, Socket } from '@/shared/design-system';

/** 404 (06): a baia vazia, com o contorno tracejado do cartucho que falta. `noindex` é marcado no App. */
export function NotFoundPage() {
  return (
    <ShortPage>
      <div className="grid items-center gap-12 md:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <ShortPage.Item>
            <Eyebrow>{notFound.eyebrow}</Eyebrow>
          </ShortPage.Item>
          <ShortPage.Item as="h1" className="mt-3 slab text-h2">
            {notFound.title}
          </ShortPage.Item>
          <ShortPage.Item as="p" className="mt-4 max-w-[30rem] text-body-l text-text-soft-on-bg">
            {notFound.body}
          </ShortPage.Item>
          <ShortPage.Item className="mt-8 flex flex-wrap items-center gap-4">
            <ButtonLink href="/">{notFound.cta}</ButtonLink>
            <ButtonLink href="/access" variant="quiet">
              {notFound.alt}
            </ButtonLink>
          </ShortPage.Item>
        </div>
        <ShortPage.Item className="relative mx-auto h-[16.25rem] w-[16.5rem] md:h-[20rem] md:w-[20rem]">
          <div
            aria-hidden
            className="absolute inset-x-[8%] top-0 h-[11.5rem] rounded-t-cartridge border-2 border-dashed border-line-on-bg md:h-[14rem]"
          />
          <Socket className="absolute inset-x-0 top-[11rem] h-[4.75rem] md:top-[13.5rem] md:h-[5.5rem]">
            <Led dark on className="size-3" />
          </Socket>
        </ShortPage.Item>
      </div>
    </ShortPage>
  );
}
