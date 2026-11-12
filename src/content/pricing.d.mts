export type Rules = { pricePerTitle: number; packSize: number; packPrice: number };
export type Quote = { count: number; packs: number; singles: number; total: number };
export function quote(count: number, rules: Rules): Quote;
