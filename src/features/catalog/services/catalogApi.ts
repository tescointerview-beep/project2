import { apiClient } from '../../../services/apiClient';
import { API_ENDPOINTS } from '../../../services/endpoints';
import type { PaginatedResponse } from '../../../types/common';
import type { Category, Product, ProductQueryParams } from '../types';

export interface ProductDetailResponse {
  product: Product;
  related: Product[];
}

export async function fetchCategories(): Promise<Category[]> {
  const { data } = await apiClient.get<Category[]>(API_ENDPOINTS.CATEGORIES);
  return data;
}

export async function fetchFeaturedProducts(): Promise<Product[]> {
  const { data } = await apiClient.get<Product[]>(
    API_ENDPOINTS.FEATURED_PRODUCTS,
  );
  return data;
}

export async function fetchProducts(
  params: ProductQueryParams = {},
): Promise<PaginatedResponse<Product>> {
  const { data } = await apiClient.get<PaginatedResponse<Product>>(
    API_ENDPOINTS.PRODUCTS,
    { params },
  );
  return data;
}

export async function fetchProductById(
  id: string,
): Promise<ProductDetailResponse> {
  const { data } = await apiClient.get<ProductDetailResponse>(
    API_ENDPOINTS.PRODUCT_DETAIL(id),
  );
  return data;
}
