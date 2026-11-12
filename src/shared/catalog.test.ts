import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

import { areas, bayLabel, CHECKLIST_PAGE, getTitle, PAGES, quote, titles, titlesIn, usd } from './catalog';

describe('catálogo', () => {
  it('12 títulos em 4 áreas, 3 por área, baias 01–12 sem repetir', () => {
    expect(titles).toHaveLength(12);
    expect(areas).toHaveLength(4);
    for (const a of areas) expect(titlesIn(a.slug)).toHaveLength(3);
    expect(titles.map((t) => t.bay)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    expect(new Set(titles.map((t) => t.slug)).size).toBe(12);
  });

  it('todo guia segue o mesmo plano: seis capítulos dentro das 48 páginas, antes do checklist', () => {
    for (const t of titles) {
      expect(t.chapters).toHaveLength(6);
      const pages = t.chapters.map((c) => c.page);
      expect([...pages].sort((a, b) => a - b)).toEqual(pages);
      expect(pages.at(-1)!).toBeLessThan(CHECKLIST_PAGE);
      expect(CHECKLIST_PAGE).toBeLessThanOrEqual(PAGES);
    }
  });

  it('pinagem de Spot the Scam igual ao 06', () => {
    expect(getTitle('spot-the-scam')?.chapters.map((c) => c.page)).toEqual([4, 10, 18, 26, 34, 42]);
  });

  it('rótulo da baia com dois dígitos e preço em US$', () => {
    expect(bayLabel(7)).toBe('Bay 07');
    expect(usd(29)).toBe('US$29');
    expect(usd(29, true)).toBe('US$29.00');
  });
});

describe('preço: US$9 por guia, cada cinco por US$29', () => {
  it.each([
    [0, 0],
    [1, 9],
    [3, 27],
    [4, 36],
    [5, 29],
    [6, 38],
    [10, 58],
    [12, 76],
  ])('%i guias = US$%i', (n, total) => {
    expect(quote(n).total).toBe(total);
  });

  it('o servidor de checkout usa o mesmo catálogo e a mesma regra (nada de preço duplicado)', () => {
    const server = readFileSync(new URL('../../server/checkout.mjs', import.meta.url), 'utf8');
    expect(server).toContain("from '../src/content/pricing.mjs'");
    expect(server).toContain('../src/content/catalog.json');
  });
});
