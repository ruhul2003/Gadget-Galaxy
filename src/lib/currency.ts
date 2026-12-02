export function formatGadgetPrice(amount: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function calculateDiscountPrice(originalPrice: number, discountPercentage: number): number {
  if (originalPrice <= 0) return 0;
  if (discountPercentage <= 0) return originalPrice;
  const cappedDiscount = Math.min(100, discountPercentage);
  const discounted = originalPrice * (1 - cappedDiscount / 100);
  return Math.round(discounted * 100) / 100;
}