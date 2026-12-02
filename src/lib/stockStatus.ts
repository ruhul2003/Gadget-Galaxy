export type StockLevel = 'IN_STOCK' | 'LOW_STOCK' | 'OUT_OF_STOCK';

export function getStockStatus(quantity: number, lowStockThreshold = 5): {
  level: StockLevel;
  label: string;
  badgeColor: string;
} {
  if (quantity <= 0) {
    return { level: 'OUT_OF_STOCK', label: 'Out of Stock', badgeColor: 'bg-red-500/10 text-red-500' };
  }
  if (quantity <= lowStockThreshold) {
    return { level: 'LOW_STOCK', label: `Only ${quantity} left in stock`, badgeColor: 'bg-amber-500/10 text-amber-500' };
  }
  return { level: 'IN_STOCK', label: 'In Stock', badgeColor: 'bg-emerald-500/10 text-emerald-500' };
}
