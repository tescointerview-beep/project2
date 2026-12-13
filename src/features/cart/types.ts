import type { Product } from '../catalog/types';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  discountAmount: number;
  deliveryFee: number;
  taxAmount: number;
  total: number;
  freeDeliveryRemaining: number;
}

export interface CheckoutPayload {
  items: { productId: string; quantity: number }[];
  promoCode?: string;
  addressId: string;
}

export interface CheckoutResponse {
  orderId: string;
  estimatedDelivery: string;
  totalCharged: number;
  createdAt: string;
}
