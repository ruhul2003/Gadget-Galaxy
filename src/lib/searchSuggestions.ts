export const TRENDING_GADGET_SEARCHES = [
  'iPhone 16 Pro Max',
  'Samsung Galaxy S25 Ultra',
  'Sony WH-1000XM5',
  'MacBook Air M3',
  'PlayStation 5 Pro',
  'iPad Pro M4',
  'Apple Watch Ultra 2',
  'ROG Zephyrus G16',
] as const;

export function filterSuggestions(query: string, maxResults = 5): string[] {
  if (!query.trim()) return [];
  const q = query.toLowerCase();
  return TRENDING_GADGET_SEARCHES.filter((item) => item.toLowerCase().includes(q)).slice(0, maxResults);
}