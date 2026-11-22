export const GADGET_COLOR_MAP: Record<string, string> = {
  'Space Black': '#1c1c1e',
  'Natural Titanium': '#9f9a94',
  'Desert Titanium': '#c5b59e',
  'Midnight': '#191f28',
  'Starlight': '#f0ece1',
  'Titanium Gray': '#545350',
  'Phantom Black': '#0b0b0b',
  'Silver': '#e3e4e5',
};

export function getColorHex(colorName: string): string {
  return GADGET_COLOR_MAP[colorName] || '#64748b';
}