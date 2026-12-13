export const API_ENDPOINTS = {
  CATEGORIES: '/categories',
  PRODUCTS: '/products',
  FEATURED_PRODUCTS: '/products/featured',
  PRODUCT_DETAIL: (id: string) => `/products/${id}`,
  PROMO_VALIDATE: '/cart/promo',
  CHECKOUT: '/cart/checkout',
  PROFILE: '/profile',
} as const;
