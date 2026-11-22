export function calculatePagination(totalItems: number, currentPage = 1, pageSize = 12) {
  const totalPages = Math.ceil(totalItems / pageSize) || 1;
  const safePage = Math.max(1, Math.min(currentPage, totalPages));
  const skip = (safePage - 1) * pageSize;
  return { currentPage: safePage, totalPages, pageSize, skip, hasNext: safePage < totalPages, hasPrev: safePage > 1 };
}