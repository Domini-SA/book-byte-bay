// O browser só manda os títulos e a referência do pedido: preço e credenciais ficam no servidor (server/checkout.mjs).
export const ORDER_KEY = 'bookbytebay:order';

export type CheckoutResponse = { status?: string; checkout_url?: string; message?: string };
export type SavedOrder = { id: string; items: string[]; total: number };

/** Referência do pedido no formato do 06 ("BBB-…"). */
export const newOrderRef = (now = Date.now(), rand = Math.random()) =>
  `BBB-${now.toString(36).toUpperCase()}-${Math.floor(100 + rand * 900)}`;

export async function startCheckout(ref: string, items: string[], fetcher: typeof fetch = fetch): Promise<string> {
  const res = await fetcher('/api/checkout', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ items, ref }),
  });
  const data = (await res.json().catch(() => ({}))) as CheckoutResponse;
  if (!res.ok || !data.checkout_url) throw new Error(data.message ?? 'checkout_unavailable');
  return data.checkout_url;
}

export function saveOrder(order: SavedOrder) {
  try {
    window.sessionStorage.setItem(ORDER_KEY, JSON.stringify(order));
  } catch {
    // navegação privada sem storage: a referência volta na URL de retorno (?ref=)
  }
}

export function readOrder(): SavedOrder | null {
  try {
    const o = JSON.parse(window.sessionStorage.getItem(ORDER_KEY) ?? 'null') as SavedOrder | null;
    return o && typeof o.id === 'string' && Array.isArray(o.items) ? o : null;
  } catch {
    return null;
  }
}
