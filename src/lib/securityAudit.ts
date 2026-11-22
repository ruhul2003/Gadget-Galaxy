export function sanitizeInquiryText(text: string): string {
  return text
    .replace(/<[^>]*>/g, '')
    .trim()
    .slice(0, 1000);
}