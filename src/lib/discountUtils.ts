export interface PromoCoupon {
  code: string;
  discountPercent: number;
  maxDiscount?: number;
}

const ACTIVE_PROMOS: PromoCoupon[] = [
  { code: 'GALAXY10', discountPercent: 10, maxDiscount: 50 },
  { code: 'TECH20', discountPercent: 20, maxDiscount: 100 },
  { code: 'FIRSTBUY', discountPercent: 15, maxDiscount: 75 },
];

export function applyPromoCode(code: string, subtotal: number): { valid: boolean; discountAmount: number } {
  if (subtotal <= 0 || !code.trim()) return { valid: false, discountAmount: 0 };
  const promo = ACTIVE_PROMOS.find((p) => p.code.toUpperCase() === code.trim().toUpperCase());
  if (!promo) return { valid: false, discountAmount: 0 };
  let discount = subtotal * (promo.discountPercent / 100);
  if (promo.maxDiscount && discount > promo.maxDiscount) {
    discount = promo.maxDiscount;
  }
  return { valid: true, discountAmount: Math.round(discount * 100) / 100 };
}