import { describe, expect, it } from 'vitest';

import { CART_TTL_MS, parseCart } from './cart';

const now = 1_800_000_000_000;
const raw = (items: unknown, savedAt = now) => JSON.stringify({ items, savedAt });

describe('carrinho', () => {
  it('lê os slugs salvos e ignora títulos que saíram do catálogo', () => {
    expect(parseCart(raw(['spot-the-scam', 'nao-existe', 'back-up-your-photos']), now)).toEqual([
      'spot-the-scam',
      'back-up-your-photos',
    ]);
  });

  it('quantidade sempre 1: remove duplicados', () => {
    expect(parseCart(raw(['spot-the-scam', 'spot-the-scam']), now)).toEqual(['spot-the-scam']);
  });

  it('expira depois de 30 dias', () => {
    expect(parseCart(raw(['spot-the-scam'], now - CART_TTL_MS + 1000), now)).toEqual(['spot-the-scam']);
    expect(parseCart(raw(['spot-the-scam'], now - CART_TTL_MS - 1000), now)).toEqual([]);
  });

  it('dado corrompido vira carrinho vazio', () => {
    expect(parseCart('{oops', now)).toEqual([]);
    expect(parseCart(raw('spot-the-scam'), now)).toEqual([]);
    expect(parseCart(null, now)).toEqual([]);
  });
});
