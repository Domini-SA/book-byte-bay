import { CONTACT, faqPage, faqs, moreFaqs } from '@/shared/content';
import { Eyebrow, FaqList, ShortPage } from '@/shared/design-system';

/** /faq (04): as perguntas da home e mais algumas. */
export function FaqPage() {
  const [a, , c] = faqPage.body;
  return (
    <ShortPage>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <ShortPage.Item>
            <Eyebrow>{faqPage.eyebrow}</Eyebrow>
          </ShortPage.Item>
          <ShortPage.Item as="h1" className="mt-3 slab text-h2">
            {faqPage.title}
          </ShortPage.Item>
          <ShortPage.Item as="p" className="mt-6 max-w-[26rem] text-body-m text-text-soft-on-bg">
            {a}
            <a href={`mailto:${CONTACT}`} className="text-text-on-bg underline underline-offset-4">
              {CONTACT}
            </a>
            {c}
          </ShortPage.Item>
        </div>
        <ShortPage.Item className="lg:mt-10">
          <FaqList items={[...faqs, ...moreFaqs]} />
        </ShortPage.Item>
      </div>
    </ShortPage>
  );
}
