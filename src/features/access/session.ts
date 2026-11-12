// Sessão simulada no navegador. Na versão real, o link do e-mail traz um token assinado e o servidor libera a
// biblioteca com os pedidos pagos daquele e-mail (o webhook da 2thx grava os pedidos).
import { getTitle } from '@/shared/catalog';

const KEY = 'bookbytebay:access';
const OWNED = 'bookbytebay:owned';

export type Session = { email: string; since: string };

/** FICTÍCIO: biblioteca de demonstração, os cinco títulos do pacote do 06 (baias 02, 05, 09, 11 e 12). */
export const DEMO_OWNED = [
  'wi-fi-without-the-mystery',
  'spot-the-scam',
  'free-up-your-storage',
  'cancel-what-you-forgot',
  'banking-on-your-phone',
];

export function readSession(): Session | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    const s = raw ? (JSON.parse(raw) as Session) : null;
    return s && typeof s.email === 'string' ? s : null;
  } catch {
    return null;
  }
}

export function writeSession(email: string) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ email, since: new Date().toISOString() }));
  } catch {
    // Navegação privada sem storage: a biblioteca abre só nesta visita.
  }
}

export function clearSession() {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // ignora
  }
}

/** Guarda os títulos de um pedido pago neste navegador (simulação do que o servidor faria). */
export function rememberOwned(items: string[]) {
  try {
    const all = new Set([...readOwned(), ...items]);
    window.localStorage.setItem(OWNED, JSON.stringify([...all]));
  } catch {
    // sem storage
  }
}

export function readOwned(): string[] {
  try {
    const list = JSON.parse(window.localStorage.getItem(OWNED) ?? '[]') as unknown;
    return Array.isArray(list) ? list.filter((s): s is string => typeof s === 'string' && Boolean(getTitle(s))) : [];
  } catch {
    return [];
  }
}

/** Títulos da biblioteca, na ordem das baias. Sem compras neste navegador: a biblioteca de demonstração. */
export const libraryTitles = () => {
  const owned = readOwned();
  return (owned.length ? owned : DEMO_OWNED)
    .filter((s) => Boolean(getTitle(s)))
    .sort((a, b) => getTitle(a)!.bay - getTitle(b)!.bay);
};

/** Validação do e-mail com as mensagens do 07 (Field/Error). */
export function emailError(raw: string): 'empty' | 'at' | 'format' | null {
  const email = raw.trim();
  if (!email) return 'empty';
  const at = email.indexOf('@');
  if (at < 1) return 'format';
  const domain = email.slice(at + 1);
  if (!domain || !/\.[^.\s]{2,}$/.test(domain)) return 'at';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return 'format';
  return null;
}
