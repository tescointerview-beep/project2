import {
  AxiosError,
  AxiosHeaders,
  type AxiosAdapter,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios';
import { CATEGORIES } from '../features/catalog/data/categories';
import { PRODUCTS } from '../features/catalog/data/products';
import type { Product } from '../features/catalog/types';
import type { CheckoutPayload, CheckoutResponse } from '../features/cart/types';
import { INITIAL_USER_PROFILE } from '../features/profile/data/mockUser';
import type { UpdateProfilePayload, UserProfile } from '../features/profile/types';
import type { SortOption } from '../types/common';
import { roundCurrency } from '../utils/currency';
import { DEFAULT_PAGE_SIZE, paginateItems } from '../utils/pagination';

const PROMO_CODES: Record<string, number> = {
  FRESH10: 10,
  SAVE15: 15,
  QUICK20: 20,
};

let mockDelayMs = 120;
let profileState: UserProfile = structuredClone(INITIAL_USER_PROFILE);

export function setMockApiDelay(delayMs: number): void {
  mockDelayMs = Math.max(0, delayMs);
}

export function resetMockServerState(): void {
  profileState = structuredClone(INITIAL_USER_PROFILE);
}

function wait(ms: number): Promise<void> {
  if (ms <= 0) {
    return Promise.resolve();
  }
  return new Promise(resolve => setTimeout(resolve, ms));
}

function buildResponse<T>(
  config: InternalAxiosRequestConfig,
  status: number,
  data: T,
): AxiosResponse<T> {
  return {
    data,
    status,
    statusText: status >= 200 && status < 300 ? 'OK' : 'Error',
    headers: new AxiosHeaders(),
    config,
  };
}

function throwApiError(
  config: InternalAxiosRequestConfig,
  status: number,
  message: string,
): never {
  const response = buildResponse(config, status, { message });
  throw new AxiosError(message, String(status), config, undefined, response);
}

function parseBody<T>(data: unknown): T {
  if (typeof data === 'string') {
    return JSON.parse(data) as T;
  }
  return data as T;
}

function extractPathAndQuery(config: InternalAxiosRequestConfig): {
  path: string;
  query: URLSearchParams;
} {
  const rawUrl = config.url ?? '/';
  const [rawPath, rawQuery = ''] = rawUrl.split('?');
  const normalizedPath = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  const query = new URLSearchParams(rawQuery);

  if (config.params && typeof config.params === 'object') {
    for (const [key, value] of Object.entries(
      config.params as Record<string, unknown>,
    )) {
      if (value !== undefined && value !== null && value !== '') {
        query.set(key, String(value));
      }
    }
  }

  return { path: normalizedPath, query };
}

function sortProducts(items: Product[], sortBy: SortOption): Product[] {
  const sorted = [...items];
  switch (sortBy) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price);
    case 'rating-desc':
      return sorted.sort((a, b) => b.rating - a.rating);
    case 'featured':
    default:
      return sorted.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
  }
}

function handleGetProducts(
  config: InternalAxiosRequestConfig,
  query: URLSearchParams,
): AxiosResponse {
  const categoryId = query.get('categoryId');
  const search = query.get('search')?.trim().toLowerCase() ?? '';
  const sortBy = (query.get('sortBy') as SortOption | null) ?? 'featured';
  const featuredOnly = query.get('featuredOnly') === 'true';
  const organicOnly = query.get('organicOnly') === 'true';
  const page = Number(query.get('page') ?? 1);
  const pageSize = Number(query.get('pageSize') ?? DEFAULT_PAGE_SIZE);

  let filtered = [...PRODUCTS];

  if (categoryId && categoryId !== 'all') {
    filtered = filtered.filter(product => product.categoryId === categoryId);
  }
  if (featuredOnly) {
    filtered = filtered.filter(product => product.isFeatured);
  }
  if (organicOnly) {
    filtered = filtered.filter(product => product.isOrganic);
  }
  if (search.length > 0) {
    filtered = filtered.filter(
      product =>
        product.name.toLowerCase().includes(search) ||
        product.brand.toLowerCase().includes(search) ||
        product.tags.some(tag => tag.toLowerCase().includes(search)),
    );
  }

  const ordered = sortProducts(filtered, sortBy);
  const paginated = paginateItems(ordered, page, pageSize);

  return buildResponse(config, 200, paginated);
}

export const quickMartMockAdapter: AxiosAdapter = async config => {
  await wait(mockDelayMs);

  const method = (config.method ?? 'get').toUpperCase();
  const { path, query } = extractPathAndQuery(config);

  if (method === 'GET' && path === '/categories') {
    return buildResponse(config, 200, CATEGORIES);
  }

  if (method === 'GET' && path === '/products/featured') {
    const featured = PRODUCTS.filter(product => product.isFeatured).slice(0, 12);
    return buildResponse(config, 200, featured);
  }

  if (method === 'GET' && path === '/products') {
    return handleGetProducts(config, query);
  }

  if (method === 'GET' && path.startsWith('/products/')) {
    const productId = path.replace('/products/', '');
    const product = PRODUCTS.find(item => item.id === productId);
    if (!product) {
      throwApiError(config, 404, `Product ${productId} not found`);
    }
    const related = PRODUCTS.filter(
      item => item.categoryId === product.categoryId && item.id !== product.id,
    ).slice(0, 6);

    return buildResponse(config, 200, { product, related });
  }

  if (method === 'POST' && path === '/cart/promo') {
    const body = parseBody<{ code?: string }>(config.data);
    const normalized = body?.code?.trim().toUpperCase() ?? '';
    const discountPercent = PROMO_CODES[normalized];
    if (!discountPercent) {
      throwApiError(
        config,
        400,
        'Invalid promo code. Try FRESH10, SAVE15, or QUICK20.',
      );
    }
    return buildResponse(config, 200, {
      code: normalized,
      discountPercent,
    });
  }

  if (method === 'POST' && path === '/cart/checkout') {
    const body = parseBody<CheckoutPayload>(config.data);
    if (!body?.items?.length) {
      throwApiError(config, 400, 'Cannot checkout with an empty cart.');
    }

    const subtotal = body.items.reduce((sum, entry) => {
      const product = PRODUCTS.find(item => item.id === entry.productId);
      return product ? sum + product.price * entry.quantity : sum;
    }, 0);

    const discountPercent = body.promoCode
      ? PROMO_CODES[body.promoCode.toUpperCase()] ?? 0
      : 0;
    const discount = roundCurrency(subtotal * (discountPercent / 100));
    const discountedSubtotal = Math.max(0, subtotal - discount);
    const deliveryFee = discountedSubtotal >= 35 ? 0 : 4.99;
    const tax = roundCurrency(discountedSubtotal * 0.08);
    const totalCharged = roundCurrency(discountedSubtotal + deliveryFee + tax);

    const result: CheckoutResponse = {
      orderId: `QM-${Math.floor(10000 + Math.random() * 90000)}`,
      estimatedDelivery: 'Today, 45–60 mins',
      totalCharged,
      createdAt: new Date().toISOString(),
    };

    return buildResponse(config, 201, result);
  }

  if (method === 'GET' && path === '/profile') {
    return buildResponse(config, 200, profileState);
  }

  if (method === 'PATCH' && path === '/profile') {
    const body = parseBody<UpdateProfilePayload>(config.data);
    profileState = {
      ...profileState,
      name: body.name.trim(),
      email: body.email.trim(),
      phone: body.phone.trim(),
    };
    return buildResponse(config, 200, profileState);
  }

  throwApiError(config, 404, `Unhandled mock route: ${method} ${path}`);
};
