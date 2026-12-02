export function calculatePagination(totalItems: number, currentPage = 1, pageSize = 12) {
  const safeTotal = Math.max(0, totalItems);
  const safePageSize = Math.max(1, pageSize);
  const totalPages = Math.ceil(safeTotal / safePageSize) || 1;
  const safePage = Math.max(1, Math.min(currentPage, totalPages));
  const skip = (safePage - 1) * safePageSize;
  return { currentPage: safePage, totalPages, pageSize: safePageSize, skip, hasNext: safePage < totalPages, hasPrev: safePage > 1 };
}