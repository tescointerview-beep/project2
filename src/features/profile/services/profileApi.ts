import { apiClient } from '../../../services/apiClient';
import { API_ENDPOINTS } from '../../../services/endpoints';
import type { UpdateProfilePayload, UserProfile } from '../types';

export async function fetchUserProfile(): Promise<UserProfile> {
  const { data } = await apiClient.get<UserProfile>(API_ENDPOINTS.PROFILE);
  return data;
}

export async function updateUserProfile(
  payload: UpdateProfilePayload,
): Promise<UserProfile> {
  const { data } = await apiClient.patch<UserProfile>(
    API_ENDPOINTS.PROFILE,
    payload,
  );
  return data;
}
