export interface GadgetFilterState {
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: 'price-asc' | 'price-desc' | 'rating' | 'newest';
}

export function matchesPriceRange(price: number, min?: number, max?: number): boolean {
  if (min !== undefined && price < min) return false;
  if (max !== undefined && price > max) return false;
  return true;
}