/*
 * Catálogo: 12 mini-ebooks em 4 áreas, um por baia. Os dados ficam em src/content/catalog.json (08: arquivos de
 * conteúdo, sem CMS). O site lê daqui; server/checkout.mjs lê o mesmo arquivo para cobrar; scripts/make-samples.py
 * gera as amostras em PDF.
 * FICTÍCIO: títulos, sumários, capítulos e trechos de amostra (01/09: lista de títulos em aberto com o cliente).
 */
import data from '@/content/catalog.json';
import { quote as quoteWith } from '@/content/pricing.mjs';

export type Area = { slug: string; name: string; blurb: string };
export type Chapter = { n: number; title: string; page: number };
export type Title = {
  slug: string;
  bay: number;
  area: string;
  title: string;
  /** Nome curto para a etiqueta pequena do pacote ("Wi-Fi", "Scams"). */
  short: string;
  summary: string;
  chapters: Chapter[];
  sample: { chapter: number; heading: string; body: string[] };
};

type RawTitle = Omit<Title, 'chapters'> & { chapters: [string, number][] };

export const PRICE_PER_TITLE = data.pricePerTitle;
export const PACK_SIZE = data.packSize;
export const PACK_PRICE = data.packPrice;
export const PAGES = data.pages;
export const CHECKLIST_PAGE = data.checklistPage;

export const areas: Area[] = data.areas;

export const titles: Title[] = (data.titles as RawTitle[])
  .map((t) => ({ ...t, chapters: t.chapters.map(([title, page], i) => ({ n: i + 1, title, page })) }))
  .sort((a, b) => a.bay - b.bay);

const bySlug = new Map(titles.map((t) => [t.slug, t]));
const areaBySlug = new Map(areas.map((a) => [a.slug, a]));

export const getTitle = (slug: string) => bySlug.get(slug);
export const getArea = (slug: string) => areaBySlug.get(slug);
export const areaOf = (t: Title) => areaBySlug.get(t.area) as Area;
export const titlesIn = (area: string) => titles.filter((t) => t.area === area);

/** "BAY 07": sempre dois dígitos. */
export const bayLabel = (bay: number) => `Bay ${String(bay).padStart(2, '0')}`;

/** Preço de n títulos: pacotes de cinco a US$29 + avulsos a US$9 (mesma regra do servidor). */
export const quote = (count: number) =>
  quoteWith(count, { pricePerTitle: PRICE_PER_TITLE, packSize: PACK_SIZE, packPrice: PACK_PRICE });

/** "US$9" para inteiros (vitrine) e "US$29.00" com centavos (checkout, como no 06). */
export const usd = (n: number, cents = false) => `US$${cents ? n.toFixed(2) : n}`;

export const samplePdf = (slug: string) => `/samples/${slug}.pdf`;
