import type { InternalAxiosRequestConfig } from 'axios';

export interface ApiError {
  status: number;
  message: string;
  code?: string;
}

export interface MockRouteResponse<T = unknown> {
  status: number;
  data: T;
}

export type MockRouteHandler = (
  config: InternalAxiosRequestConfig,
  params: Record<string, string>,
  query: URLSearchParams,
) => MockRouteResponse;
