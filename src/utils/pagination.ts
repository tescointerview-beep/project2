import type { PaginatedResponse } from '../types/common';

export const DEFAULT_PAGE_SIZE = 20;

export function paginateItems<T>(
  items: readonly T[],
  requestedPage = 1,
  requestedPageSize = DEFAULT_PAGE_SIZE,
): PaginatedResponse<T> {
  const pageSize = Math.max(1, Math.floor(requestedPageSize));
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(Math.max(1, Math.floor(requestedPage)), totalPages);
  const startIndex = (page - 1) * pageSize;
  const pagedItems = items.slice(startIndex, startIndex + pageSize);

  return {
    items: pagedItems,
    page,
    pageSize,
    total,
    totalPages,
    hasMore: page < totalPages,
  };
}
