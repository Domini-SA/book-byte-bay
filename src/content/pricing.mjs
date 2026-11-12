// Regra de preço, uma só para o site e para o servidor de checkout (server/checkout.mjs).
// Cada grupo completo de `packSize` títulos sai pelo preço do pacote; o resto paga o preço por título.
// FICTÍCIO: US$9 por título e US$29 por cinco (01/09: preço em aberto com o cliente).

/**
 * @param {number} count
 * @param {{ pricePerTitle: number, packSize: number, packPrice: number }} rules
 */
export function quote(count, rules) {
  const n = Math.max(0, Math.floor(count));
  const packs = Math.floor(n / rules.packSize);
  const singles = n % rules.packSize;
  return { count: n, packs, singles, total: packs * rules.packPrice + singles * rules.pricePerTitle };
}
