import { useSyncExternalStore } from 'react';

import { getTitle } from './catalog';

/*
 * Carrinho no localStorage por 30 dias. Um carrinho só para avulsos e pacote: a cada cinco títulos o preço vira o do
 * pacote (catalog.quote). O /five-pack é a mesma lista vista como cinco baias. Quantidade sempre 1 (arquivo digital).
 * Guarda só os slugs; o servidor recalcula o total.
 */
export const CART_KEY = 'bookbytebay:cart';
export const CART_TTL_MS = 30 * 24 * 60 * 60 * 1000;

type Stored = { items: string[]; savedAt: number };

/** Lê o carrinho salvo: descarta se expirou, se está corrompido ou se o título saiu do catálogo. */
export function parseCart(raw: string | null, now = Date.now()): string[] {
  if (!raw) return [];
  try {
    const data = JSON.parse(raw) as Partial<Stored>;
    if (!Array.isArray(data.items) || typeof data.savedAt !== 'number') return [];
    if (now - data.savedAt > CART_TTL_MS) return [];
    return [...new Set(data.items.filter((s): s is string => typeof s === 'string' && Boolean(getTitle(s))))];
  } catch {
    return [];
  }
}

const listeners = new Set<() => void>();
let memory: string[] = [];
let snapshot: string[] | null = null;

function read(): string[] {
  if (snapshot) return snapshot;
  try {
    snapshot = parseCart(window.localStorage.getItem(CART_KEY));
  } catch {
    snapshot = memory; // storage bloqueado: o carrinho vive só nesta aba
  }
  return snapshot;
}

function write(items: string[]) {
  memory = items;
  snapshot = items;
  try {
    window.localStorage.setItem(CART_KEY, JSON.stringify({ items, savedAt: Date.now() } satisfies Stored));
  } catch {
    // sem storage: segue em memória
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  // Outra aba mexeu no carrinho: relê.
  const onStorage = (e: StorageEvent) => {
    if (e.key !== CART_KEY) return;
    snapshot = null;
    cb();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener('storage', onStorage);
  };
}

export const cart = {
  items: read,
  has: (slug: string) => read().includes(slug),
  add: (slug: string) => {
    if (!getTitle(slug) || read().includes(slug)) return;
    write([...read(), slug]);
  },
  remove: (slug: string) => write(read().filter((s) => s !== slug)),
  toggle: (slug: string) => (read().includes(slug) ? cart.remove(slug) : cart.add(slug)),
  clear: () => write([]),
};

export function useCart() {
  return useSyncExternalStore(subscribe, read, () => []);
}
