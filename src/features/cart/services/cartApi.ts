import { apiClient } from '../../../services/apiClient';
import { API_ENDPOINTS } from '../../../services/endpoints';
import type { CheckoutPayload, CheckoutResponse } from '../types';

export interface PromoValidationResponse {
  code: string;
  discountPercent: number;
}

export async function validatePromoCode(
  code: string,
): Promise<PromoValidationResponse> {
  const { data } = await apiClient.post<PromoValidationResponse>(
    API_ENDPOINTS.PROMO_VALIDATE,
    { code },
  );
  return data;
}

export async function submitCheckout(
  payload: CheckoutPayload,
): Promise<CheckoutResponse> {
  const { data } = await apiClient.post<CheckoutResponse>(
    API_ENDPOINTS.CHECKOUT,
    payload,
  );
  return data;
}
