export interface PaginationParams {
  page?: number;
  pageSize?: number;
}

export interface PaginatedResponse<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  hasMore: boolean;
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating-desc';

export type AsyncStatus = 'idle' | 'loading' | 'succeeded' | 'failed';
