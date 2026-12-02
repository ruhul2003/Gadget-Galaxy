export function generateProductSlug(title: string, id?: string): string {
  const base = title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return id ? `${base}-${id.slice(-6)}` : base;
}
