import { StickyBuyBar } from '@/shell/StickyBuyBar';

import { Hero } from './sections/Hero';
import { BoardSection, Faq, ForWho, Inside, Price, Sample } from './sections/Sections';

// Ordem do 06: herói → placa → pinagem → amostra → para quem é → preço/pacote/reembolso → perguntas → rodapé.
export function HomePage() {
  return (
    <>
      <main id="content">
        <Hero />
        <BoardSection />
        <Inside />
        <Sample />
        <ForWho />
        <Price />
        <Faq />
      </main>
      <StickyBuyBar watch={['#hero']} />
    </>
  );
}
